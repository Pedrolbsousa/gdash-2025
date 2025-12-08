import requests

class WeatherService:
    def __init__(self, lat, lng):
        self.lat = lat
        self.lng = lng

    def get_weather(self):
        url = (
            f"https://api.open-meteo.com/v1/forecast?"
            f"latitude={self.lat}&longitude={self.lng}"
            f"&current_weather=true"
        )

        response = requests.get(url)

        if response.status_code != 200:
            raise Exception("Erro ao consultar API de clima")

        data = response.json()

        weather = data.get("current_weather", {})

        return {
            "temperature": weather.get("temperature"),
            "wind_speed": weather.get("windspeed"),
            "wind_direction": weather.get("winddirection"),
            "time": weather.get("time"),
        }
