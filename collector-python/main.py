import schedule
import time
from app.collector import Collector
import os

LAT = os.getenv("LAT", "-23.55")
LNG = os.getenv("LNG", "-46.63")

collector = Collector(LAT, LNG)

def job():
    collector.run()

schedule.every(1).minutes.do(job)  # pode trocar pra 1 hora

print("⏳ Iniciando coletor de clima...")

while True:
    schedule.run_pending()
    time.sleep(1)
