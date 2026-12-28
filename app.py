import os
from flask import Flask, render_template, request, jsonify
app = Flask(__name__)
messages = []

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/contact", methods=["POST"])
def contact():
    data = request.get_json()
    messages.append({"name": data["name"], "message": data["message"]})
    return jsonify({"message": "Message sent successfully!"})

@app.route("/messages")
def get_messages():
    return jsonify(messages)

if __name__ == "__main__":
        app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 10000)))
