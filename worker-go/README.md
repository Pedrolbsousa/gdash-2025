# Worker (Go)

## Como rodar
1. Crie o arquivo `.env`:
2. Preencha as variáveis com configs da fila e banco.
3. Instale dependências:
4. Execute:

## Estrutura principal
- `main.go` — inicialização do worker
- `queue/` — integração com a fila (Rabbit, SQS, Redis, etc.)
- `handlers/` — processamento dos eventos
- `services/` — serviços externos

## Tecnologias
- Go 1.22+
- AMQP/SQS/Redis (dependendo da fila)
