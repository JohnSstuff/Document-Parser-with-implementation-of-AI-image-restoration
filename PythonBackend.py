from flask import Flask, render_template, request, jsonify
import bcrypt
import pytesseract
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from flask import Flask, render_template, request, send_file
import cv2
import numpy as np
import os
import tempfile
import DBManager

# To run the Flask application, use the following command in your terminal:
#python -m flask --app PythonBackend run
app = Flask(__name__)

#immporting CORS so the port from the database being requested doesn't get blocked by the browser
from flask_cors import CORS
#importing the Database Manager then calling the user login funtion
#from DBManager import loginDetails 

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
    #gets the input from the login boxes and matches the details with whats already in the database.
    try:
        data = request.get_json()
        email = data['email']
        password = data['password']
        if DBManager.loginDetails(email, password):
            return jsonify({"success": True})
        else:
            return jsonify({"success": False})
    #Helpful debugging if statement that helped me understand why previous login attempts didn't work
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

@app.route("/parse", methods = ["POST"])
def parse():

    f = request.files['file']
    f.save(f.filename)

    text = request.form["text"]
    img = cv2.imread(f.filename)

    #UPSCALING

    ##img = cv2.resize(
        #img,
        #None,
        #fx=4,
        #fy=4,
        #interpolation=cv2.INTER_CUBIC
    #)

    ## Commented out after initially trying to insert more pipeline for a better parsing for maxed blurred out projects.

    thresh = cv2.fastNlMeansDenoisingColored(img, None, 10, 10, 7, 21)
    sharpen_kernel = np.array([[-1, -1, -1], [-1, 9, -1], [-1, -1, -1]])
    sharpen = cv2.filter2D(thresh, -1, sharpen_kernel)

    tes = pytesseract.image_to_string(sharpen)

    #cv2.imshow('sharpen', sharpen)
    #cv2.waitKey()

    fileName = (text + ".pdf")
    documentTitle = "testOutputTitle"
    title = "Your Parsed Output"
    textLines = tes.splitlines()

    #desktop = os.path.join(os.path.expanduser("~"), "Desktop")
    #filePath = os.path.join(desktop, fileName)
    filePath = os.path.join(tempfile.gettempdir(), fileName)

    pdf = canvas.Canvas(filePath)
    pdf.setTitle(documentTitle)

    pdf.setFont("Helvetica-Bold", 16)
    pdf.drawCentredString(300, 770, title)

    #an actual line at the top of the page
    pdf.line(30, 710, 550, 710)

    text = pdf.beginText(5, 680)
    text.setFont("Courier", 12)
    text.setFillColor(colors.black)

    for line in textLines:
        text.textLine(line)

    pdf.drawText(text)

    pdf.save()

    #from flask import send_file

    os.remove(f.filename)
    
    return send_file(
    filePath,
    mimetype='application/pdf',
    as_attachment=True,
    download_name=fileName
)


if __name__ == "__main__":
    app.run(debug=True)
    app.run(port=5000)
