# ClinicaMedica

Sistema fullstack para gerenciamento de clínica médica, organizado com **Arquitetura Limpa**.

## Arquitetura

```text
backend/
  src/
    domain/          # Regras de negócio puras (entidades e contratos de repositório)
    application/     # Casos de uso (serviço da clínica)
    infrastructure/  # Implementações concretas (repositórios em memória)
    interface/       # Controllers e camada HTTP
frontend/            # Interface web (HTML, CSS e JS)
```

## Funcionalidades

- Cadastro de pacientes.
- Cadastro de médicos.
- Agendamento de consultas.
- Validação de conflito de agenda por médico e horário.
- Listagem em tempo real na interface web.

## Executar localmente

```bash
npm start
```

Abra: `http://localhost:3000`

## Endpoints

- `GET /api/patients`
- `POST /api/patients`
- `GET /api/doctors`
- `POST /api/doctors`
- `GET /api/appointments`
- `POST /api/appointments`
