package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	amqp "github.com/rabbitmq/amqp091-go"
)

type WeatherMsg struct {
	Timestamp   string  `json:"timestamp"`
	Lat         string  `json:"lat"`
	Lon         string  `json:"lon"`
	Temperature float64 `json:"temperature"`
	Humidity    float64 `json:"humidity"`
	Windspeed   float64 `json:"windspeed"`
	PrecipProb  float64 `json:"precip_prob"`
	Weathercode int     `json:"weathercode"`
}

func main() {
	rabbitURL := fmt.Sprintf("amqp://%s:%s@%s:5672/",
		os.Getenv("RABBITMQ_USER"),
		os.Getenv("RABBITMQ_PASS"),
		os.Getenv("RABBITMQ_HOST"))

	conn, err := amqp.Dial(rabbitURL)
	if err != nil {
		log.Fatalf("dial: %v", err)
	}
	defer conn.Close()
	ch, err := conn.Channel()
	if err != nil { log.Fatalf("channel: %v", err) }
	defer ch.Close()

	q, err := ch.QueueDeclare("weather_queue", true, false, false, false, nil)
	if err != nil { log.Fatalf("q declare: %v", err) }

	msgs, err := ch.Consume(q.Name, "", false, false, false, false, nil)
	if err != nil { log.Fatalf("consume: %v", err) }

	for d := range msgs {
		var w WeatherMsg
		if err := json.Unmarshal(d.Body, &w); err != nil {
			log.Printf("bad json: %v", err)
			d.Nack(false, false)
			continue
		}
		// send to backend
		go func(delivery amqp.Delivery, payload WeatherMsg) {
			b, _ := json.Marshal(payload)
			req, _ := http.NewRequest("POST", "http://backend-nest:3000/api/weather/logs", bytes.NewBuffer(b))
			req.Header.Set("Content-Type","application/json")
			client := &http.Client{ Timeout: 10 * time.Second }
			resp, err := client.Do(req)
			if err != nil {
				log.Printf("post error: %v", err)
				delivery.Nack(false, true) // requeue
				return
			}
			defer resp.Body.Close()
			if resp.StatusCode >= 200 && resp.StatusCode < 300 {
				delivery.Ack(false)
				log.Printf("acked message; posted OK")
			} else {
				log.Printf("backend error code: %d", resp.StatusCode)
				delivery.Nack(false, true)
			}
		}(d, w)
	}
}
