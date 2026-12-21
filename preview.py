"""Sirve la copia pública en la interfaz local para revisar el diseño."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

PUBLIC = Path(__file__).resolve().parent / "public_html"


class Preview(SimpleHTTPRequestHandler):
    def send_head(self):
        resource = Path(self.translate_path(self.path)).resolve()
        if urlsplit(self.path).path == "/api/contact.php":
            self.send_error(503, "La vista previa local no tiene servicio de correo")
            return
        if (not resource.is_relative_to(PUBLIC)
                or any(part.startswith(".") for part in resource.relative_to(PUBLIC).parts)
                or resource.suffix.lower() == ".php"):
            self.send_error(404)
            return
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)


if __name__ == "__main__":
    handler = partial(Preview, directory=str(PUBLIC))
    with ThreadingHTTPServer(("127.0.0.1", 8771), handler) as server:
        server.serve_forever()
