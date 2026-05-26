import pytesseract
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from flask import Flask, render_template, request, send_file
import cv2
import numpy as np
import os

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("main.html")

@app.route("/parse", methods = ["POST"])
def parse():

    text = request.form["text"]
    img = cv2.imread('blurred.png')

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
    title = "title"
    subTitle = "subtitle"
    textLines = tes.splitlines()

    #desktop = os.path.join(os.path.expanduser("~"), "Desktop")
    #filePath = os.path.join(desktop, fileName)
    filePath = fileName

    pdf = canvas.Canvas(filePath)
    pdf.setTitle(documentTitle)

    pdf.setFont("Helvetica-Bold", 16)
    pdf.drawCentredString(300, 770, title)

    pdf.setFillColorRGB(0, 0, 255)
    pdf.setFont("Courier-Bold", 14)
    pdf.drawCentredString(290, 720, subTitle)

    #an actual line at the top of the page
    pdf.line(30, 710, 550, 710)

    text = pdf.beginText(40, 680)
    text.setFont("Courier", 12)
    text.setFillColor(colors.black)

    for line in textLines:
        text.textLine(line)

    pdf.drawText(text)

    pdf.save()

    #from flask import send_file

    return send_file(
    filePath,
    mimetype='application/pdf',
    as_attachment=True,
    download_name=fileName
)

if __name__ == "__main__":
    app.run(debug=True)

