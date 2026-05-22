from flask import Flask, render_template, request
import DBManager as dbm #Importing this as a lot of the connection stuff seems to be happening with the other file when both things could be in the same file

# To run the Flask application, use the following command in your terminal:
#python -m flask --app PythonBackend run
app = Flask(__name__)

@app.route("/")
def home():
    return render_template("main.html")

@app.route("/accounts")
def accounts():
    return render_template("account.html")

@app.route("/savedDocumentsPage")
def savedDoc():
    return render_template("savedDocuementsPage.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/settings")
def settings():
    return render_template("settings.html")


# (Casey messed with this 12/05.2026) Changed the path from mainmenu to menu as mainmenu is bare as of writing with main being the fully functional main menu
@app.route("/mainmenu")
def mainmenu():
    return render_template("main.html")

if __name__ == "__main__":
    app.run(debug=True)