from pymongo import mongo_client
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI=os.getenv("MONGO_URI")

client = mongo_client(MONGO_URI)
db = client["dev01"]

