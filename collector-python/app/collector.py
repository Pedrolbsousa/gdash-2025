from app.weather_service import WeatherService
from app.queue_producer import QueueProducer

class Collector:
    def __init__(self, lat, lng):
        self.weather = WeatherService(lat, lng)
        self.queue = QueueProducer()

    def run(self):
        data = self.weather.get_weather()
        self.queue.send_message(data)
        print("✔ Coleta realizada e enviada")
