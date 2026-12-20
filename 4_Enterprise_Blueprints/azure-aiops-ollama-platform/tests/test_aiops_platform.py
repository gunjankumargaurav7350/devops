import json
import threading
import urllib.request
from http.server import HTTPServer
from src.ollama_client import OllamaTriageClient
from src.aiops_api import AIOpsRequestHandler


def test_quota_classification_requires_human_approval():
    client = OllamaTriageClient()
    res = client.generate_triage(
        alert_title="VM Provisioning Quota Exceeded",
        resource_id="vm-agent-prod",
        logs="OperationNotAllowed: exceeding approved standardDSv5Family Cores quota",
        allow_live_ollama=False,
    )
    assert res["category"] == "COMPUTE_QUOTA"
    assert res["requires_human_approval"] is True
    assert res["approved_for_execution"] is False


def test_state_lock_classification():
    client = OllamaTriageClient()
    res = client.generate_triage(
        alert_title="Pipeline Failed on TF Plan",
        resource_id="sttfstateprod",
        logs="Error acquiring the state lock: blob is already leased",
        allow_live_ollama=False,
    )
    assert res["category"] == "TERRAFORM_STATE_LOCK"
    assert res["risk_level"] == "HIGH"


def test_http_health_and_triage_endpoint():
    server = HTTPServer(("127.0.0.1", 0), AIOpsRequestHandler)
    port = server.server_address[1]
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/health") as r:
            assert r.status == 200
            data = json.loads(r.read().decode("utf-8"))
            assert data["status"] == "healthy"

        req = urllib.request.Request(
            f"http://127.0.0.1:{port}/api/v1/triage",
            data=json.dumps({
                "alert_title": "Build Agent Disk 90% Full",
                "resource_id": "agent-pool-01",
                "logs": "Disk space usage exceeded 90% threshold",
                "allow_live_ollama": False
            }).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req) as r:
            assert r.status == 200
            triage = json.loads(r.read().decode("utf-8"))
            assert triage["category"] == "AGENT_DISK_PRESSURE"
            assert triage["approved_for_execution"] is True
    finally:
        server.shutdown()
