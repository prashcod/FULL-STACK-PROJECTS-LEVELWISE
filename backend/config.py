# # THIS FILE IS FOR CONFIGURATION (SETTINGS ROOM): 

# #importing part 
from flask import Flask 
from flask_sqlalchemy import SQLAlchemy 
from flask_cors import CORS


app = Flask(__name__) #initializing the flask application 
CORS(app)

# initilizing the db 
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///mydatabase.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False 

db = SQLAlchemy(app)


