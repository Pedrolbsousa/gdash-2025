package main

import (
	"bytes"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"time"

	amqp "github.com/rabbitmq/amqp091-go"
)

type WeatherMsg struct {
	Temperature float64 `json:"temperature"`
	Humidity    float64 `json:"humidity"`
	Pressure    float64 `json:"pressure"`
	WindSpeed   float64 `json:"windSpeed"`
	Description string  `json:"description"`
}

func main() {

	// ===============================
	// ENV VARS
	// ===============================
	rabbitURL := os.Getenv("RABBIT_URL")
	if rabbitURL == "" {
		rabbitURL = "amqp://admin:admin@rabbitmq:5672/"
	}

	backendURL := os.Getenv("BACKEND_URL")
	if backendURL == "" {
		log.Fatal("❌ BACKEND_URL não definida")
	}

	log.Println("🔌 RabbitMQ:", rabbitURL)
	log.Println("🌐 Backend URL:", backendURL)

	// ===============================
	// RABBITMQ CONNECTION
	// ===============================
	conn, err := amqp.Dial(rabbitURL)
	if err != nil {
		log.Fatalf("Erro ao conectar no RabbitMQ: %v", err)
	}
	defer conn.Close()

	ch, err := conn.Channel()
	if err != nil {
		log.Fatalf("Erro ao abrir channel: %v", err)
	}
	defer ch.Close()

	q, err := ch.QueueDeclare(
		"weather_queue",
		true,
		false,
		false,
		false,
		nil,
	)
	if err != nil {
		log.Fatalf("Erro ao declarar fila: %v", err)
	}

	msgs, err := ch.Consume(
		q.Name,
		"",
		true,
		false,
		false,
		false,
		nil,
	)
	if err != nil {
		log.Fatalf("Erro ao consumir fila: %v", err)
	}

	log.Println("🚀 Worker Go iniciado. Aguardando mensagens...")

	// ===============================
	// MESSAGE LOOP
	// ===============================
	for d := range msgs {

		log.Printf("📥 Recebido da fila: %s", string(d.Body))

		raw := make(map[string]interface{})
		if err := json.Unmarshal(d.Body, &raw); err != nil {
			log.Println("❌ Erro ao decodificar JSON:", err)
			continue
		}

		w := WeatherMsg{
			Temperature: getFloat(raw["temperature"], raw["temp"]),
			Humidity:    getFloat(raw["humidity"], raw["hum"]),
			Pressure:    getFloat(raw["pressure"], raw["press"]),
			WindSpeed:   getFloat(raw["windSpeed"], raw["wind_speed"]),
			Description: getString(raw["description"]),
		}

		body, err := json.Marshal(w)
		if err != nil {
			log.Println("❌ Erro ao serializar payload:", err)
			continue
		}

		req, err := http.NewRequest(
			http.MethodPost,
			backendURL,
			bytes.NewBuffer(body),
		)
		if err != nil {
			log.Println("❌ Erro ao criar request:", err)
			continue
		}

		req.Header.Set("Content-Type", "application/json")

		client := &http.Client{Timeout: 10 * time.Second}
		resp, err := client.Do(req)
		if err != nil {
			log.Println("❌ Erro ao enviar ao backend:", err)
			continue
		}

		if resp.StatusCode >= 200 && resp.StatusCode < 300 {
			log.Println("✔ Dados enviados com sucesso para o backend!")
		} else {
			log.Printf(
				"❌ Backend retornou erro %d — URL: %s — payload: %s",
				resp.StatusCode,
				backendURL,
				string(body),
			)
		}

		resp.Body.Close()
	}
}

// ===============================
// HELPERS
// ===============================
func getFloat(a interface{}, b interface{}) float64 {
	if val, ok := a.(float64); ok {
		return val
	}
	if val, ok := b.(float64); ok {
		return val
	}
	return 0
}

func getString(a interface{}) string {
	if val, ok := a.(string); ok {
		return val
	}
	return ""
}
