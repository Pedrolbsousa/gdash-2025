# 🧩 **Visão Geral do Projeto**

Este repositório concentra toda a arquitetura da plataforma, organizada
em múltiplos serviços independentes --- cada um em uma linguagem
diferente --- e orquestrados via Docker.\
A ideia é manter tudo modular, escalável e fácil de desenvolver sem
dependências cruzadas chatas.

A stack é composta por:

-   **Backend (NestJS)**
-   **Frontend (React)**
-   **Worker (Go)**
-   **Collector (Python)**
-   **Infraestrutura (MongoDB + RabbitMQ)**

Todos os serviços se comunicam via rede interna Docker (`app_net`) e
utilizam variáveis de ambiente padronizadas.

------------------------------------------------------------------------

# 🗂️ **Estrutura Geral de Pastas**

    /
    ├── backend-nest/        # API principal em NestJS
    ├── frontend-react/      # Interface web em React
    ├── collector-python/    # Serviço Python coletor de dados
    ├── worker-go/           # Worker de processamento em Go
    ├── infra/               # Docker Compose + arquivos de ambiente
    │   ├── docker-compose.yml
    │   └── .env.example
    └── README.md

------------------------------------------------------------------------

# ⚙️ **Infraestrutura**

O `docker-compose.yml` define os serviços base:

### 🗄️ Banco de Dados --- MongoDB

-   Porta: `27017`
-   Contêiner: `infra_mongodb`

### 📨 Mensageria --- RabbitMQ

-   Porta AMQP: `5672`
-   Painel web: `15672`
-   Contêiner: `infra_rabbitmq`

### 🔩 Serviços da aplicação

-   `backend-nest`
-   `frontend-react`
-   `collector-python`
-   `worker-go`

Todos eles rodam dentro da rede interna `app_net`.

------------------------------------------------------------------------

# 🔑 **Variáveis de Ambiente**

Cada serviço possui seu próprio:

    .env.example

Copie para:

    .env

Exemplo:

    cp infra/.env.example infra/.env

Preencha com suas credenciais antes de iniciar os containers.

------------------------------------------------------------------------

# 🐳 **Comandos Básicos**

### **Subir tudo**

    cd infra
    docker compose up -d

### **Ver logs de um serviço**

    docker compose logs -f backend-nest

### **Rebuild geral**

    docker compose up -d --build

### **Derrubar tudo**

    docker compose down

### **Listar containers rodando**

    docker ps

------------------------------------------------------------------------

# 🏗️ **Como Funciona o Fluxo Entre Serviços**

1.  **Backend** lê/escreve no **MongoDB**.\
2.  **Backend** publica eventos no **RabbitMQ**.\
3.  **Worker-Go** consome mensagens e processa.\
4.  **Collector-Python** também lê/produz informações pela fila.\
5.  **Frontend** se comunica apenas com o **Backend**.

Tudo isolado, limpinho e escalável.

------------------------------------------------------------------------

# 📌 **Status Atual**

-   Estrutura criada\
-   Docker funcionando\
-   Serviços placeholders configurados\
-   Ambiente pronto pra desenvolvimento real
