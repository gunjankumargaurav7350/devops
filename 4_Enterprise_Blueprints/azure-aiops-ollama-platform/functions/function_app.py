import json
import logging
import sys
from pathlib import Path

ROOT = str(Path(__file__).resolve().parent.parent)
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from src.ollama_client import OllamaTriageClient


def handle_azure_monitor_webhook(payload: dict) -> dict:
    """Processes Azure Monitor Common Alert Schema and invokes local Ollama triage."""
    essentials = payload.get("data", {}).get("essentials", {})
    alert_title = essentials.get("alertRule", payload.get("alert_title", "Azure Monitor Alert"))
    targets = essentials.get("alertTargetIDs", ["unknown-resource"])
    description = essentials.get("description", payload.get("logs", "No diagnostic log attached"))

    logging.info("Received Azure Monitor alert: %s", alert_title)
    client = OllamaTriageClient()
    return client.generate_triage(
        alert_title=alert_title,
        resource_id=targets[0],
        logs=description,
        allow_live_ollama=False,
    )


if __name__ == "__main__":
    sample = {"data": {"essentials": {"alertRule": "Disk > 90%", "alertTargetIDs": ["vm-agent-01"], "description": "Disk usage 93%"}}}
    print(json.dumps(handle_azure_monitor_webhook(sample), indent=2))
