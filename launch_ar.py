import os
import http.server
import socketserver
import webbrowser

# --- CONFIGURATION ---
PROJECT_NAME = "magic-mirror-ar"
PORT = 8000

def start_server():
    # Check karna ki folder hai ya nahi
    if not os.path.exists(PROJECT_NAME):
        print(f"[!] Error: {PROJECT_NAME} folder nahi mila!")
        return

    # Folder ke andar jaana
    os.chdir(PROJECT_NAME)
    
    # Server start karna
    Handler = http.server.SimpleHTTPRequestHandler
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            print(f"\n[🚀] SERVER LIVE: http://localhost:{PORT}")
            print(f"[🛡️] PROTECTION ACTIVE: No files will be deleted or changed.")
            webbrowser.open(f"http://localhost:{PORT}")
            httpd.serve_forever()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    start_server()