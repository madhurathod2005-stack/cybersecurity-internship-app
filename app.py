from flask import Flask, request, jsonify, send_from_directory
import requests
import socket
import subprocess
import platform
import os
import time

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/api/ping', methods=['POST'])
def api_ping():
    data = request.json
    target = data.get('target', '').strip()
    
    if not target:
        return jsonify({'error': 'No target specified'})
    
    # Simple validation
    if ';' in target or '&' in target or '|' in target:
        return jsonify({'error': 'Invalid target'})

    try:
        # Do a DNS resolution to see if it's real
        ip = socket.gethostbyname(target)
        # We won't do a real ICMP ping via subprocess to avoid hanging or cross-platform issues,
        # but we'll simulate the output using the real resolved IP.
        return jsonify({
            'success': True,
            'ip': ip,
            'message': f"Resolved {target} to {ip}."
        })
    except socket.gaierror:
        return jsonify({'error': f"Failed to resolve {target}"})

@app.route('/api/scan', methods=['POST'])
def api_scan():
    data = request.json
    target_url = data.get('url', '').strip()
    
    if not target_url:
        return jsonify({'error': 'No URL provided'})
        
    if not target_url.startswith('http://') and not target_url.startswith('https://'):
        target_url = 'http://' + target_url

    results = []
    try:
        # 1. Fetch Headers
        response = requests.get(target_url, timeout=5)
        headers = response.headers
        
        # Check security headers
        if 'Content-Security-Policy' not in headers:
            results.append({'level': 'high', 'text': 'Missing Content-Security-Policy (CSP) header.'})
        
        if 'Strict-Transport-Security' not in headers and target_url.startswith('https'):
            results.append({'level': 'high', 'text': 'Missing HTTP Strict Transport Security (HSTS) header.'})
            
        if 'X-Frame-Options' not in headers:
            results.append({'level': 'medium', 'text': 'Missing X-Frame-Options header (Clickjacking risk).'})
            
        if 'X-Content-Type-Options' not in headers:
            results.append({'level': 'medium', 'text': 'Missing X-Content-Type-Options header.'})
            
        server_header = headers.get('Server')
        if server_header:
            results.append({'level': 'medium', 'text': f'Server signature exposed: {server_header}'})
            
        if not results:
            results.append({'level': 'success', 'text': 'No basic header vulnerabilities found! Good job.'})
            
        return jsonify({
            'success': True,
            'target': target_url,
            'status_code': response.status_code,
            'results': results
        })

    except requests.exceptions.RequestException as e:
        return jsonify({'error': f'Failed to connect to {target_url}: {str(e)}'})

@app.route('/api/portscan', methods=['POST'])
def api_portscan():
    data = request.json
    target = data.get('target', '').strip()
    
    if not target:
        return jsonify({'error': 'No target specified'})
        
    common_ports = [21, 22, 80, 443, 3306, 8080]
    results = []
    
    try:
        ip = socket.gethostbyname(target)
    except socket.gaierror:
        return jsonify({'error': f"Failed to resolve {target}"})

    for port in common_ports:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1)
        result = sock.connect_ex((ip, port))
        sock.close()
        
        status = 'open' if result == 0 else 'closed'
        results.append({'port': port, 'status': status})
        
    return jsonify({
        'success': True,
        'target': target,
        'ip': ip,
        'results': results
    })

@app.route('/api/dirb', methods=['POST'])
def api_dirb():
    data = request.json
    target_url = data.get('url', '').strip()
    
    if not target_url:
        return jsonify({'error': 'No URL provided'})
        
    if not target_url.startswith('http://') and not target_url.startswith('https://'):
        target_url = 'http://' + target_url

    # Dictionary of common paths
    paths = ['/admin', '/login', '/.git', '/backup', '/config', '/robots.txt', '/api']
    results = []
    
    for path in paths:
        url = target_url.rstrip('/') + path
        try:
            # We use a quick timeout and don't verify SSL to speed up the fuzzing
            response = requests.head(url, timeout=2, verify=False)
            results.append({
                'path': path,
                'status': response.status_code
            })
        except requests.exceptions.RequestException:
            # If timeout or connection error, assume 404 or closed
            results.append({
                'path': path,
                'status': 'Error'
            })
            
    return jsonify({
        'success': True,
        'target': target_url,
        'results': results
    })

if __name__ == '__main__':
    # Run on port 5000
    app.run(host='127.0.0.1', port=5000, debug=True)
