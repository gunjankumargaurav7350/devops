import json
import urllib.error
import urllib.request
from typing import Any, Dict


class OllamaTriageClient:
    """Client for local Ollama LLM inference with deterministic offline fallback."""

    def __init__(self, base_url: str = "http://localhost:11434", model: str = "llama3.2:1b", timeout: int = 30):
        self.base_url = base_url.rstrip("/")
        self.model = model
        self.timeout = timeout

    def build_prompt(self, alert_title: str, resource_id: str, logs: str) -> str:
        return (
            "You are an Azure AIOps SRE engineer. Analyze this Azure incident and return concise root cause "
            "and safe remediation steps.\n"
            f"Alert: {alert_title}\n"
            f"Resource: {resource_id}\n"
            f"Logs: {logs[:1200]}"
        )

    def classify_severity_and_action(self, alert_title: str, logs: str) -> Dict[str, Any]:
        text = f"{alert_title} {logs}".lower()
        if "quota" in text or "standarddsv5family" in text:
            return {
                "category": "COMPUTE_QUOTA",
                "recommended_runbook": "Invoke-AIOpsRemediation.ps1 -Action SwitchSkuFallback",
                "requires_human_approval": True,
                "risk_level": "MEDIUM",
            }
        if "lease" in text or "state lock" in text:
            return {
                "category": "TERRAFORM_STATE_LOCK",
                "recommended_runbook": "Invoke-AIOpsRemediation.ps1 -Action VerifyAndBreakStaleLease",
                "requires_human_approval": True,
                "risk_level": "HIGH",
            }
        if "disk" in text or "90%" in text or "space" in text:
            return {
                "category": "AGENT_DISK_PRESSURE",
                "recommended_runbook": "Invoke-AIOpsRemediation.ps1 -Action PruneBuildCaches",
                "requires_human_approval": False,
                "risk_level": "LOW",
            }
        return {
            "category": "GENERAL_DIAGNOSTIC",
            "recommended_runbook": "Invoke-AIOpsRemediation.ps1 -Action CollectDiagnosticSnapshot",
            "requires_human_approval": True,
            "risk_level": "MEDIUM",
        }

    def generate_triage(self, alert_title: str, resource_id: str, logs: str, allow_live_ollama: bool = True) -> Dict[str, Any]:
        prompt = self.build_prompt(alert_title, resource_id, logs)
        policy = self.classify_severity_and_action(alert_title, logs)
        payload = {"model": self.model, "prompt": prompt, "stream": False}

        llm_response = None
        source = "deterministic-fallback"

        if allow_live_ollama:
            req = urllib.request.Request(
                f"{self.base_url}/api/generate",
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                    parsed = json.loads(resp.read().decode("utf-8"))
                    llm_response = parsed.get("response")
                    source = f"ollama:{self.model}"
            except (urllib.error.URLError, TimeoutError, ValueError):
                llm_response = None

        if not llm_response:
            llm_response = (
                f"[{policy['category']}] Automated offline RCA for {resource_id}: "
                f"Detected '{alert_title}'. Recommended runbook: {policy['recommended_runbook']}."
            )

        return {
            "alert_title": alert_title,
            "resource_id": resource_id,
            "inference_source": source,
            "analysis": llm_response,
            "category": policy["category"],
            "risk_level": policy["risk_level"],
            "recommended_runbook": policy["recommended_runbook"],
            "requires_human_approval": policy["requires_human_approval"],
            "approved_for_execution": not policy["requires_human_approval"],
        }
