from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

GREETING_NAME = os.getenv('GREETING_NAME', 'World')

@app.route('/api/greet', methods=['GET'])
def greet():
    # optional query param ?name=...
    name = request.args.get('name') or GREETING_NAME
    return jsonify({
        'message': f'Hello, {name}! (from Flask)'
    })

@app.route('/api/echo', methods=['POST'])
def echo():
    data = request.get_json() or {}
    return jsonify({
        'you_sent': data
    })

if __name__ == '__main__':
    host = os.getenv('FLASK_HOST', '127.0.0.1')
    port = int(os.getenv('FLASK_PORT', 5000))
    app.run(host=host, port=port)
