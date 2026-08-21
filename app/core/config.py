import os
from dotenv import load_dotenv

load_dotenv()

APP_NAME = os.getenv("APP_NAME")
APP_VERSION = os.getenv("APP_VERSION")

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
MODEL_NAME = os.getenv("MODEL_NAME")
print("================================")
print("APP_NAME =", APP_NAME)
print("MODEL_NAME =", MODEL_NAME)
print("API KEY FOUND =", OPENROUTER_API_KEY is not None)
print("================================")