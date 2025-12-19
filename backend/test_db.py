
import os
from sqlalchemy import create_engine, text
from dotenv import load_dotenv

# Cargar .env explicitamente
load_dotenv('backend/.env')

uri = os.getenv('SQLALCHEMY_DATABASE_URI')
print(f"Probando conexión a: {uri}")

try:
    engine = create_engine(uri)
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1"))
        print("¡Conexión Exitosa!")
except Exception as e:
    print(f"Error de conexión: {e}")
