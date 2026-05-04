
#importing pandas so we can manage information
import pandas as pd
from pandas import DataFrame
import mysql.connector as conct

#using flask as an API to try and connect the database to the front end by joining the tables using python
from flask import Flask, render_template, request

# Taken from PythonBackend.py written by ls860
# To run the Flask application, use the following command in your terminal:
# python -m flask --app PythonBackend run
app = Flask(__name__)

#Database setup connection
#This connection is mine(js2377) for the time being we're running this locally off of my machine
#Basic setup so the Manager can connect and grab info from the database
conn = conct.connect(
    database = "b'docuparse'",
    host = "127.0.0.1",
    user = "root",
    password = "1234",
    port = "3306"
)

#basics for query management and table merging
#Test prompt to see if it will print anything from this table (this is how we will know it was connected)
sql = "SELECT * FROM user_details" 


#creating a datafile frm this so we can see what the tables look like.
df = pd.read_sql(sql, conn)

print(df)

#Insert code to check the database for existing passwords and account detail checks. Will do this later