import json
import pika
import os

class QueueProducer:
    def __init__(self):
        rabbit_url = os.getenv("RABBIT_URL")
        if rabbit_url:
            # Usando a URL completa (amqp://user:pass@host:port)
            self.connection = pika.BlockingConnection(
                pika.URLParameters(rabbit_url)
            )
        else:
            # Fallback: variáveis separadas
            rabbit_host = os.getenv("RABBIT_HOST", "rabbitmq")
            rabbit_port = int(os.getenv("RABBIT_PORT", 5672))
            rabbit_user = os.getenv("RABBITMQ_USER", "admin")
            rabbit_pass = os.getenv("RABBITMQ_PASS", "admin")
            credentials = pika.PlainCredentials(rabbit_user, rabbit_pass)
            self.connection = pika.BlockingConnection(
                pika.ConnectionParameters(
                    host=rabbit_host,
                    port=rabbit_port,
                    credentials=credentials
                )
            )
        self.channel = self.connection.channel()
        self.channel.queue_declare(queue="weather_queue", durable=True)

    def send_message(self, data):
        body = json.dumps(data)
        self.channel.basic_publish(
            exchange="",
            routing_key="weather_queue",
            body=body,
            properties=pika.BasicProperties(delivery_mode=2)
        )
        print("Mensagem enviada para a fila:", body)
