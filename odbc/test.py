# import pyodbc
# import flask
# from flask import Flask,render_template,request,jsonify
# from flask_cors import CORS

# conn_str = ("DRIVER=MySQL ODBC 9.5 ANSI Driver;"
#             "SERVER=localhost;"
#             "PORT=3307;"
#             "DATABASE=test;"
#             "USER=root;"
#             "PWD=;")
# def get_db_connection():
#     conn  = pyodbc.connect(conn_str)
#     cursor = conn.cursor()
#     return conn,cursor


# @app.route("/")
# def home():
#     return render_template("/index.html")


# # fetchs the data from table
# @app.route("/load",methods=["GET"])
# def get_data():
#     conn, cursor = get_db_connection()
#     cursor.execute("SELECT * FROM test_db;")
    
#     rows = cursor.fetchall()
#     columns = [col[0] for col  in cursor.description]
#     data = [dict(zip(columns,row))for row in rows]
    
#     cursor.close()
#     return data


# # add the datato table
# @app.route("/add",methods=["POST"])
# def add_data():
#     name = request.form["name"]
#     conn, cursor =get_db_connection()
#     cursor.execute("INSERT INTO test_db (name) VALUES (?);", (name))
#     cursor.commit()


# # update in the table
# @app.route("/update",methods=["GET","POST"])
# def update():
#     id = request.form["id"]
#     name = request.form["name"]
#     conn, cursor = get_db_connection()
#     cursor.execute("UPDATE test_db SET name = ? WHERE id = ?;", (name, id))
#     cursor.commit()

# # delete from table
# @app.route("/delete",methods=["GET","POST"])
# def delete():
#     id = request.form["id"]
#     conn, cursor = get_db_connection()
#     cursor.execute("DELETE FROM test_db WHERE id = ?;", (id))
#     cursor.commit()


# app = Flask(__name__)
# CORS(app)

# if __name__ == "__main__":
#     app.run(debug=True)