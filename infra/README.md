# Infraestrutura

## Objetivo
Centralizar todos os arquivos de deploy, Docker, Terraform, Ansible, pipelines e serviços de suporte.

## Estrutura principal
- `docker-compose.yml` — ambiente local
- `terraform/` — infraestrutura na nuvem
- `ansible/` — provisionamento (opcional)
- `scripts/` — automações
- `.env.example` — variáveis usadas pela stack

## Como usar
1. Copie o arquivo `.env.example`:
2. Preencha as variáveis de ambiente.
3. Se estiver usando Docker:

## Tecnologias
- Docker
- Terraform
- AWS / GCP / Azure (conforme seu setup)
