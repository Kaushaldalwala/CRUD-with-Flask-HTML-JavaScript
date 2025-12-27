import pyodbc
from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import os

# --- PATH CONFIGURATION ---
current_dir = os.path.abspath(os.path.dirname(__file__))
static_dir = os.path.join(current_dir, '..', 'static')
template_dir = os.path.join(current_dir, '..', 'templates')

app = Flask(__name__, template_folder=template_dir, static_folder=static_dir)
CORS(app)

# --- DATABASE CONFIGURATION ---
conn_str = (
    "DRIVER={MySQL ODBC 9.5 ANSI Driver};"
    "SERVER=localhost;"
    "PORT=3307;"
    "DATABASE=test;"
    "USER=root;"
    "PWD=;"
)

def get_db_connection():
    try:
        conn = pyodbc.connect(conn_str)
        cursor = conn.cursor()
        return conn, cursor
    except Exception as e:
        print(f"Database Error: {e}")
        return None, None

# --- PAGE RENDERING ROUTES ---
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/add_page")
def add_page():
    return render_template("add.html")

@app.route("/load_page")
def load_page():
    return render_template("load.html")

@app.route("/update_page")
def update_page():
    return render_template("update.html")

@app.route("/delete_page")
def delete_page():
    return render_template("delete.html")

# --- API DATA ROUTES ---
@app.route("/load", methods=["GET"])
def get_data():
    conn, cursor = get_db_connection()
    if not conn: return jsonify({"error": "DB Connection Failed"}), 500
    cursor.execute("SELECT * FROM test_db;")
    columns = [col[0] for col in cursor.description]
    data = [dict(zip(columns, row)) for row in cursor.fetchall()]
    conn.close()
    return jsonify(data)

@app.route("/add", methods=["POST"])
def add_data():
    name = request.form.get("name")
    conn, cursor = get_db_connection()
    cursor.execute("INSERT INTO test_db (name) VALUES (?);", (name,))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

@app.route("/update", methods=["POST"])
def update_data():
    id, name = request.form.get("id"), request.form.get("name")
    conn, cursor = get_db_connection()
    cursor.execute("UPDATE test_db SET name = ? WHERE id = ?;", (name, id))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

@app.route("/delete", methods=["POST"])
def delete_data():
    id = request.form.get("id")
    conn, cursor = get_db_connection()
    cursor.execute("DELETE FROM test_db WHERE id = ?;", (id))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

if __name__ == "__main__":
    app.run(debug=True)