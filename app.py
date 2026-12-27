from flask import Flask, render_template, request, jsonify
import sqlite3, os

app = Flask(__name__)

def init_db():
    con = sqlite3.connect("portfolio.db")
    con.execute("""CREATE TABLE IF NOT EXISTS messages
    (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, message TEXT)""")
    con.commit(); con.close()

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/contact", methods=["POST"])
def contact():
    d = request.get_json()
    con = sqlite3.connect("portfolio.db")
    con.execute("INSERT INTO messages(name,email,message) VALUES(?,?,?)",
                (d["name"], d["email"], d["message"]))
    con.commit(); con.close()
    return jsonify({"status": "Message saved successfully!"})

@app.route("/messages")
def messages():
    con = sqlite3.connect("portfolio.db")
    rows = con.execute("SELECT * FROM messages").fetchall()
    con.close()
    return jsonify(rows)

init_db()
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
