import json
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from .ollama_client import OllamaTriageClient


class AIOpsRequestHandler(BaseHTTPRequestHandler):
    client = OllamaTriageClient()

    def _send_json(self, code: int, body: dict) -> None:
        raw = json.dumps(body, indent=2).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self) -> None:
        if self.path == "/health":
            self._send_json(200, {"status": "healthy", "service": "azure-aiops-ollama-platform", "model": self.client.model})
            return
        self._send_json(404, {"error": "Not found"})

    def do_POST(self) -> None:
        if self.path != "/api/v1/triage":
            self._send_json(404, {"error": "Not found"})
            return
        length = int(self.headers.get("Content-Length", "0"))
        body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
        result = self.client.generate_triage(
            alert_title=body.get("alert_title", "Unspecified Alert"),
            resource_id=body.get("resource_id", "unknown-resource"),
            logs=body.get("logs", ""),
            allow_live_ollama=bool(body.get("allow_live_ollama", True)),
        )
        self._send_json(200, result)

    def log_message(self, format: str, *args) -> None:
        return


def main() -> None:
    if len(sys.argv) > 1 and sys.argv[1] == "--smoke":
        c = OllamaTriageClient()
        sample = c.generate_triage(
            alert_title="Terraform Blob State Lock Timeout",
            resource_id="/subscriptions/demo/resourceGroups/rg-aiops/providers/Microsoft.Storage/storageAccounts/sttfstate",
            logs="Error acquiring the state lock: blob is already leased",
            allow_live_ollama=False,
        )
        print(json.dumps(sample, indent=2))
        return

    server = HTTPServer(("127.0.0.1", 8085), AIOpsRequestHandler)
    print("AIOps Ollama API listening on http://127.0.0.1:8085")
    server.serve_forever()


if __name__ == "__main__":
    main()
