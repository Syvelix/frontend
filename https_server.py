import http.server
import ssl

server = http.server.HTTPServer(
    ('0.0.0.0', 8080),
    http.server.SimpleHTTPRequestHandler
)

context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
context.load_cert_chain(
    '/etc/letsencrypt/live/178.237.176.32/fullchain.pem',
    '/etc/letsencrypt/live/178.237.176.32/privkey.pem'
)

server.socket = context.wrap_socket(server.socket, server_side=True)

print('Running on 8080')

server.serve_forever()
