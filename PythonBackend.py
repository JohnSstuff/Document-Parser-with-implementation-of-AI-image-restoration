from flask import Flask, render_template, request, jsonify

# To run the Flask application, use the following command in your terminal:
#python -m flask --app PythonBackend run
app = Flask(__name__)

#immporting CORS so the port from the database being requested doesn't get blocked by the browser
from flask_cors import CORS
#importing the Database Manager then calling the user login funtion
from DBManager import loginDetails 

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return render_template("login.html")

@app.route("/sid")
def sid():
    return render_template("sid_html.html")

@app.route("/accounts")
def accounts():
    return render_template("account.html")

@app.route("/savedDocumentsPage")
def savedDoc():
    return render_template("savedDocumentsPage.html")

#added the POST call here because the return statement originally in this part of the code was unreachable
@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()
        username = data['email']
        password = data['password']

        if loginDetails(username, password):
            return jsonify({"success": True})
        else:
            return jsonify({"success": False})
    except Exception as e:
        app.logger.exception("Login failed")
        return jsonify({'error': str(e)}), 500


@app.route("/settings")
def settings():
    return render_template("settings.html")

@app.route("/upload")
def upload():
    return render_template("UploadPage.html")

@app.route("/reviews")
def reviews():
    return render_template("reviews.html")

# (Casey messed with this 12/05.2026) Changed the path from mainmenu to menu as mainmenu is bare as of writing with main being the fully functional main menu
@app.route("/mainmenu")
def mainmenu():
    return render_template("main.html")

if __name__ == "__main__":
    app.run(debug=True)
    app.run(port=3306)
