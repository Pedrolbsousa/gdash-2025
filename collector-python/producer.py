import os, json, time
from datetime import datetime
import httpx
import pika
from dotenv import load_dotenv

load_dotenv()

RABBIT_URL = f"amqp://{os.getenv('RABBITMQ_USER')}:{os.getenv('RABBITMQ_PASS')}@{os.getenv('RABBIT_URL', 'rabbitmq')}:5672/"
LAT = os.getenv('LATITUDE')
LON = os.getenv('LONGITUDE')
INTERVAL_MIN = int(os.getenv('OPENMETEO_INTERVAL_MIN', '60'))

def fetch_weather():
    url = f"https://api.open-meteo.com/v1/forecast?latitude={LAT}&longitude={LON}&hourly=temperature_2m,relativehumidity_2m,windspeed_10m,precipitation_probability,weathercode&timezone=UTC"
    r = httpx.get(url, timeout=10)
    r.raise_for_status()
    data = r.json()
    # take current hour index 0
    now = datetime.utcnow().replace(minute=0, second=0, microsecond=0).isoformat()
    # Simplify: take the latest available index (last)
    idx = -1
    sample = {
        "timestamp": datetime.utcnow().isoformat(),
        "lat": LAT,
        "lon": LON,
        "temperature": data["hourly"]["temperature_2m"][idx],
        "humidity": data["hourly"]["relativehumidity_2m"][idx],
        "windspeed": data["hourly"]["windspeed_10m"][idx],
        "precip_prob": data["hourly"]["precipitation_probability"][idx],
        "weathercode": data["hourly"]["weathercode"][idx]
    }
    return sample

def publish(msg):
    params = pika.URLParameters(RABBIT_URL)
    connection = pika.BlockingConnection(params)
    ch = connection.channel()
    ch.queue_declare(queue='weather_queue', durable=True)
    ch.basic_publish(
        exchange='',
        routing_key='weather_queue',
        body=json.dumps(msg),
        properties=pika.BasicProperties(delivery_mode=2)
    )
    connection.close()

if __name__ == "__main__":
    while True:
        try:
            s = fetch_weather()
            publish(s)
            print("Published:", s)
        except Exception as e:
            print("Producer error:", e)
        time.sleep(INTERVAL_MIN * 60)
