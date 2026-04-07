#!/usr/bin/env python3
import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

# Change to dist directory
dist_path = Path(__file__).parent / "dist"
os.chdir(dist_path)

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

print(f"🚀 Starting Gear Shift Racing website...")
print(f"📂 Serving from: {dist_path}")
print(f"🌐 Open your browser to: http://localhost:{PORT}")
print(f"⏹️  Press Ctrl+C to stop the server\n")

with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
    # Open browser automatically
    webbrowser.open(f'http://localhost:{PORT}')
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n✅ Server stopped.")
