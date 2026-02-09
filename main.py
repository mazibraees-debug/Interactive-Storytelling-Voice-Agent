from flask import Flask, send_from_directory, jsonify
import json

app = Flask(__name__, static_folder="static")

# Load stories
with open("story_branches.json", "r", encoding="utf-8") as f:
    all_stories = json.load(f)


# Serve frontend
@app.route("/")
def index():
    return send_from_directory("static", "index.html")


# Send stories to frontend
@app.route("/stories")
def stories():
    return jsonify(all_stories)


if __name__ == "__main__":
    app.run(debug=True)
