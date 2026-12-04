import os
import mysql.connector
from dotenv import load_dotenv

# Load variables from .env
load_dotenv()

# Gets connection to MySQL database
def get_db_connection():
    host = os.getenv("DB_HOST", "localhost")
    port = int(os.getenv("DB_PORT", 3306))
    ssl_ca = os.getenv("DB_SSL_CA")

    connect_kwargs = {
        "host": host,
        "user": os.getenv("DB_USER", "root"),
        "password": os.getenv("DB_PASSWORD", ""),
        "database": os.getenv("DB_NAME"),
        "port": port,
    }

    if host != "localhost" and host != "127.0.0.1":
        if ssl_ca:
            connect_kwargs["ssl_ca"] = ssl_ca
            connect_kwargs["ssl_verify_cert"] = True
            connect_kwargs["ssl_verify_identity"] = True
        else:
            connect_kwargs["ssl_disabled"] = False
    
    return mysql.connector.connect(**connect_kwargs)