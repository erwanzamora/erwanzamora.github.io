#!/usr/bin/env python3
"""Serve the built site like GitHub Pages does (gzip, 404.html) and log the bytes sent.

Usage: python3 scripts/serve-dist.py [DIR] [PORT] [LOGFILE]
Each request is logged as: path status bytes_on_wire content_type
Kept compatible with Python 3.5 so it also runs inside old test systems.
"""
import gzip
import mimetypes
import os
import socketserver
import sys
from http.server import BaseHTTPRequestHandler

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'dist')
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 4321
LOG = open(sys.argv[3], 'a') if len(sys.argv) > 3 else sys.stderr
COMPRESS = ('text/', 'application/javascript', 'application/json', 'image/svg+xml')
TYPES = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
         '.js': 'application/javascript; charset=utf-8', '.bib': 'text/plain; charset=utf-8',
         '.ico': 'image/x-icon'}


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        local = os.path.normpath(os.path.join(ROOT, path.lstrip('/')))
        status = 200
        if not local.startswith(ROOT):
            local = None
        elif os.path.isdir(local):
            if not path.endswith('/'):
                return self.send(301, b'', 'text/plain', {'Location': path + '/'})
            local = os.path.join(local, 'index.html')
        if not local or not os.path.isfile(local):
            status, local = 404, os.path.join(ROOT, '404.html')
        with open(local, 'rb') as f:
            body = f.read()
        ext = os.path.splitext(local)[1]
        ctype = TYPES.get(ext) or mimetypes.guess_type(local)[0] or 'application/octet-stream'
        self.send(status, body, ctype, {'Cache-Control': 'max-age=600'})

    def send(self, status, body, ctype, extra):
        headers = {'Content-Type': ctype}
        headers.update(extra)
        if body and ctype.startswith(COMPRESS) and 'gzip' in self.headers.get('Accept-Encoding', ''):
            body = gzip.compress(body)
            headers['Content-Encoding'] = 'gzip'
            headers['Vary'] = 'Accept-Encoding'
        headers['Content-Length'] = str(len(body))
        head = 'HTTP/1.1 %d %s\r\n' % (status, self.responses.get(status, ('',))[0])
        head += ''.join('%s: %s\r\n' % kv for kv in headers.items()) + 'Connection: close\r\n\r\n'
        raw = head.encode('latin-1') + body
        self.wfile.write(raw)
        self.close_connection = True
        LOG.write('%s %d %d %s\n' % (self.path, status, len(raw), ctype.split(';')[0]))
        LOG.flush()

    def log_message(self, *args):
        pass


class Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == '__main__':
    print('Serving %s on http://127.0.0.1:%d/' % (ROOT, PORT))
    Server(('127.0.0.1', PORT), Handler).serve_forever()
