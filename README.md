# MedClaro API

Plataforma de informações sobre medicamentos baseada em dados públicos oficiais brasileiros, utilizando Retrieval-Augmented Generation (RAG).

**Status do projeto:** Em desenvolvimento — Semana 1: Fundação da infraestrutura concluída e preparação para modelagem do domínio e ingestão de dados.

## Sobre o projeto

O MedClaro tem como objetivo facilitar o acesso às informações oficiais sobre medicamentos no Brasil, consolidando dados públicos da ANVISA, CMED e RENAME em uma única plataforma.

O projeto combina busca estruturada com inteligência artificial generativa utilizando RAG, permitindo consultar informações sobre medicamentos, registros regulatórios, preços máximos ao consumidor e presença na Relação Nacional de Medicamentos Essenciais.

As respostas serão fundamentadas em fontes oficiais, com citações rastreáveis e mecanismos de recusa quando não houver informações suficientes.

> **Aviso:** O MedClaro possui caráter exclusivamente informativo e não substitui a orientação de médicos ou farmacêuticos. A plataforma não realiza diagnósticos, prescrições ou recomendações de tratamento.

## O problema

Atualmente, as informações oficiais sobre medicamentos no Brasil estão distribuídas entre diferentes fontes:

- **ANVISA:** Registro de medicamentos, princípios ativos e informações regulatórias.
- **CMED:** Preços máximos regulamentados de medicamentos.
- **RENAME:** Relação Nacional de Medicamentos Essenciais.

Consultar e cruzar essas informações manualmente pode ser um processo demorado.

Além disso, assistentes de inteligência artificial convencionais podem apresentar informações incorretas ou desatualizadas, sem indicar suas fontes.

O MedClaro busca solucionar esse problema centralizando os dados e preservando sua procedência, integridade e rastreabilidade.

## Objetivos

- Construir um pipeline de ingestão de dados assíncrono, idempotente e versionado.
- Disponibilizar busca estruturada de medicamentos.
- Implementar busca híbrida utilizando similaridade vetorial e busca textual.
- Gerar respostas fundamentadas em fontes oficiais.
- Garantir citações rastreáveis nas respostas.
- Implementar mecanismos de recusa para perguntas sem fundamentação ou que solicitem orientação médica.
- Avaliar a qualidade da recuperação de informações e das respostas geradas por meio de métricas e testes automatizados.

## Tecnologias

| Camada                   | Tecnologia             | Status       |
| ------------------------ | ---------------------- | ------------ |
| Backend                  | NestJS, TypeScript     | Implementado |
| Banco de dados           | PostgreSQL             | Implementado |
| Extensão vetorial        | pgvector               | Implementado |
| ORM                      | Prisma                 | Implementado |
| Validação de ambiente    | Zod                    | Implementado |
| Processamento assíncrono | BullMQ                 | Planejado    |
| Infraestrutura de filas  | Redis                  | Configurado  |
| Inteligência artificial  | Google Gemini          | Planejado    |
| Documentação da API      | Swagger / OpenAPI      | Planejado    |
| Testes                   | Jest, Supertest        | Implementado |
| Testes com containers    | Testcontainers         | Planejado    |
| Infraestrutura           | Docker, Docker Compose | Implementado |
| CI/CD                    | GitHub Actions         | Planejado    |
| Gerenciador de pacotes   | pnpm                   | Implementado |

## Arquitetura

O backend seguirá uma arquitetura modular em camadas, com separação entre regras de domínio, casos de uso e infraestrutura.

A arquitetura prioriza:

- Separação de responsabilidades.
- Baixo acoplamento.
- Testabilidade.
- Rastreabilidade dos dados.
- Resiliência a falhas externas.
- Independência de provedores de inteligência artificial.

### Fluxo de processamento

1. Download dos conjuntos de dados públicos oficiais.
2. Processamento assíncrono das ingestões por meio de filas.
3. Validação e normalização dos dados.
4. Persistência dos registros e snapshots versionados.
5. Fragmentação de documentos em chunks.
6. Geração de embeddings.
7. Recuperação de informações por busca híbrida.
8. Geração de respostas fundamentadas no contexto recuperado.
9. Retorno das respostas com citações rastreáveis.

## Fontes de dados

| Fonte  | Descrição                                           | Formato |
| ------ | --------------------------------------------------- | ------- |
| ANVISA | Medicamentos registrados e informações regulatórias | CSV     |
| CMED   | Preços regulamentados de medicamentos               | XLSX    |
| RENAME | Relação Nacional de Medicamentos Essenciais         | PDF     |

### Fontes oficiais

- [ANVISA — Dados Abertos](https://www.gov.br/anvisa/pt-br/acessoainformacao/dadosabertos)
- [CMED — Preços de Medicamentos](https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/cmed/precos)
- [RENAME — Ministério da Saúde](https://www.gov.br/saude/pt-br/composicao/sectics/rename)

Cada ingestão manterá metadados relacionados à origem dos dados, incluindo:

- URL da fonte.
- Hash do arquivo.
- Data de referência.
- Data de importação.
- Quantidade de registros lidos.
- Quantidade de registros importados.
- Status do processamento.

Essas informações permitirão identificar a origem dos registros, evitar duplicações e preservar o histórico das importações.

## Roadmap de desenvolvimento

### Semana 1 — Infraestrutura e ingestão de dados

- [x] Inicialização do projeto NestJS.
- [x] Configuração do Docker Compose.
- [x] Configuração do PostgreSQL e pgvector.
- [x] Configuração da infraestrutura Redis.
- [x] Configuração e validação das variáveis de ambiente com Zod.
- [x] Configuração do Prisma e migrations.
- [x] Integração do PrismaService com NestJS.
- [x] Implementação do endpoint de health check do PostgreSQL.
- [x] Configuração do ambiente isolado de testes.
- [x] Testes unitários e de integração da infraestrutura.
- [ ] Configuração do BullMQ.
- [ ] Modelagem inicial do domínio.
- [ ] Implementação da ingestão ANVISA.
- [ ] Implementação da ingestão CMED.
- [ ] Implementação de snapshots versionados.
- [ ] Implementação da busca estruturada básica.
- [ ] Configuração da integração contínua.

### Semana 2 — Recuperação de informações e embeddings

- [ ] Implementação completa da busca estruturada.
- [ ] Implementação da ingestão RENAME.
- [ ] Fragmentação de documentos (chunking).
- [ ] Geração assíncrona de embeddings.
- [ ] Implementação da busca vetorial com pgvector.
- [ ] Implementação da busca textual com PostgreSQL.
- [ ] Implementação da busca híbrida.
- [ ] Criação do conjunto inicial de avaliação (golden set).
- [ ] Mensuração da qualidade da recuperação.

### Semana 3 — RAG e mecanismos de segurança

- [ ] Integração com o provedor de inteligência artificial.
- [ ] Geração de respostas fundamentadas nas fontes.
- [ ] Validação de citações.
- [ ] Implementação de guardrails.
- [ ] Recusa de perguntas sem fundamentação.
- [ ] Streaming com Server-Sent Events (SSE).
- [ ] Implementação de mecanismos de fallback.
- [ ] Controle de consumo de tokens.
- [ ] Avaliação da qualidade das respostas.

### Semana 4 — Frontend e publicação

- [ ] Desenvolvimento do frontend com Next.js.
- [ ] Interface de busca de medicamentos.
- [ ] Interface de detalhes dos medicamentos.
- [ ] Interface de chat RAG.
- [ ] Painel administrativo de ingestões.
- [ ] Testes end-to-end.
- [ ] Deploy da aplicação.
- [ ] Publicação das métricas de avaliação.
- [ ] Documentação final.

## Princípios de engenharia

O desenvolvimento do MedClaro será orientado pelos seguintes princípios:

- Arquitetura modular e separação de responsabilidades.
- Ingestão idempotente e versionada.
- Integridade e rastreabilidade dos dados.
- Processamento assíncrono com retentativas.
- Testes automatizados utilizando infraestrutura real.
- Independência de provedores de inteligência artificial.
- Gerenciamento seguro de configurações e credenciais.
- Avaliação quantitativa da qualidade das respostas.

## Avaliação do RAG

O pipeline RAG será avaliado utilizando um conjunto de pelo menos 30 perguntas com resultados esperados, incluindo cenários em que o sistema deverá recusar uma resposta.

### Métricas previstas

| Métrica                | Objetivo                                                      |
| ---------------------- | ------------------------------------------------------------- |
| Hit Rate@K             | Medir a eficácia da recuperação de informações                |
| Validade das citações  | Verificar se as citações correspondem às fontes recuperadas   |
| Taxa de recusa correta | Avaliar recusas de perguntas inadequadas ou sem fundamentação |
| Latência P95           | Avaliar o desempenho das respostas                            |
| Consumo de tokens      | Monitorar o consumo de recursos de IA                         |

Os resultados serão publicados conforme a evolução do projeto.

## Segurança e privacidade

O MedClaro utilizará exclusivamente dados públicos oficiais e dados sintéticos para testes.

O projeto não será destinado ao processamento de:

- Dados pessoais de pacientes.
- Prontuários médicos.
- Receitas médicas.
- Informações privadas de terceiros.

Credenciais, chaves de API e configurações sensíveis serão gerenciadas por variáveis de ambiente e não deverão ser versionadas no repositório.

A aplicação também contará com mecanismos de limitação de requisições, validação de entradas e controle de consumo de recursos.

## Executando localmente

### Pré-requisitos

- Node.js 24.14.0 ou superior, dentro da versão 24.
- pnpm 10.32.1.
- Docker.
- Docker Compose.

### Instalação

```bash
pnpm install
cp .env.example .env
docker compose up -d
```

Verifique a disponibilidade dos serviços:

```bash
docker compose ps
```

### Configuração do banco de dados

Gere o Prisma Client:

```bash
pnpm exec prisma generate
```

Aplique as migrations no banco de desenvolvimento:

```bash
pnpm exec prisma migrate deploy --config prisma7.config.ts
```

### Inicialização da aplicação

```bash
pnpm start:dev
```

Por padrão, a API estará disponível em `http://localhost:3000`.

### Health check

```bash
curl -i http://localhost:3000/health/db
```

Quando o banco estiver disponível, a API retornará HTTP 200:

```json
{
  "status": "ok",
  "database": "up"
}
```

Quando o health check identificar uma falha na consulta ao banco, retornará HTTP 503:

```json
{
  "status": "error",
  "database": "down"
}
```

## Fora do escopo

As seguintes funcionalidades não fazem parte do MVP:

- Diagnósticos médicos.
- Recomendações de tratamentos.
- Recomendações de dosagens.
- Avaliação de interações medicamentosas.
- Gerenciamento de prontuários e receitas.
- Consulta de preços praticados por farmácias específicas.
- Processamento de bulas utilizando OCR.
- Aplicativo mobile.
- Fine-tuning de modelos de inteligência artificial.

## Fluxo de desenvolvimento

O projeto seguirá boas práticas de desenvolvimento de software:

- Conventional Commits.
- Feature branches.
- Pull Requests.
- Revisão de código.
- Integração contínua.
- Testes automatizados.
- Documentação das decisões arquiteturais.

## Infraestrutura local

A MedClaro utiliza Docker Compose para disponibilizar os serviços necessários ao desenvolvimento.

| Serviço                | Tecnologia               | Porta local |
| ---------------------- | ------------------------ | ----------- |
| Banco de dados         | PostgreSQL 17 + pgvector | 5434        |
| Filas de processamento | Redis 7.4                | 6380        |

## Testes automatizados

O MedClaro utiliza Jest e Supertest para testes unitários e de integração.

Os testes de integração utilizam uma instância real do PostgreSQL com pgvector, em um banco separado do ambiente de desenvolvimento.

### Banco de testes

| Configuração | Valor         |
| ------------ | ------------- |
| Host         | 127.0.0.1     |
| Porta        | 5434          |
| Banco        | medclaro_test |
| Usuário      | medclaro_test |
| Schema       | public        |

### Provisionamento inicial

Com os containers em execução, acesse o PostgreSQL utilizando o usuário administrativo local:

```bash
docker compose exec postgres psql -U medclaro -d postgres
```

Crie o usuário restrito:

```sql
CREATE ROLE medclaro_test
WITH LOGIN
NOSUPERUSER
NOCREATEDB
NOCREATEROLE
NOREPLICATION
NOBYPASSRLS;
```

Defina uma senha utilizando o comando interativo do PostgreSQL:

```sql
\password medclaro_test
```

Crie o banco isolado:

```sql
CREATE DATABASE medclaro_test
OWNER medclaro_test
TEMPLATE template0;

REVOKE ALL ON DATABASE medclaro_test FROM PUBLIC;
```

Restrinja o acesso público aos bancos locais de desenvolvimento e administração:

```sql
REVOKE CONNECT ON DATABASE medclaro FROM PUBLIC;
GRANT CONNECT ON DATABASE medclaro TO medclaro;

REVOKE CONNECT ON DATABASE postgres FROM PUBLIC;
```

Essas instruções pressupõem uma instalação local dedicada ao MedClaro. Em ambientes compartilhados, revise as permissões existentes antes de alterá-las.

Conecte-se ao banco de testes como administrador:

```sql
\c medclaro_test
```

Instale a extensão pgvector:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Encerre a sessão:

```sql
\q
```

O provisionamento deve ser realizado uma única vez por ambiente. A instalação inicial da extensão exige privilégios administrativos na configuração utilizada pelo projeto.

### Variáveis de ambiente

```bash
cp .env.test.example .env.test
chmod 600 .env.test
```

Configure a senha do usuário de testes no arquivo `.env.test`, utilizando codificação de URL para caracteres especiais quando necessário.

O arquivo contém credenciais locais e não deve ser versionado.

### Migrations de testes

```bash
pnpm db:test:migrate
```

O comando carrega exclusivamente o arquivo `.env.test`, valida a URL de conexão e confirma a identidade real do banco e do usuário antes de aplicar as migrations.

Não utilize comandos de reset ou migrations de desenvolvimento para preparar o banco de testes.

### Testes unitários

```bash
pnpm test --runInBand
```

### Testes de integração

```bash
pnpm test:e2e --runInBand --detectOpenHandles
```

### Proteções do ambiente de testes

- Banco e usuário exclusivos para testes.
- Usuário sem privilégios de superusuário.
- Restrições de acesso aos bancos de desenvolvimento e administração.
- Validação explícita de NODE_ENV.
- Validação do host, porta, usuário, banco e schema.
- Verificação da identidade real da conexão.
- Configuração exclusiva do Prisma para testes.
- Ausência de fallback para o arquivo `.env` de desenvolvimento.
- Encerramento das conexões após as suítes.

### Cobertura atual

- Validação das variáveis de ambiente.
- Proteção contra configurações incorretas de banco.
- Inicialização da aplicação NestJS.
- Integração real entre Prisma e PostgreSQL.
- Health check do banco disponível.
- Disponibilidade da extensão pgvector.
- Distância euclidiana.
- Distância e similaridade de cosseno.
- Ordenação por proximidade vetorial.

### Limitações atuais

- O cenário HTTP 503 possui cobertura unitária e validação manual, mas ainda não possui teste E2E automatizado com falha real do PostgreSQL.
- O Redis ainda compartilha a infraestrutura local e deverá ser isolado quando os testes de filas e cache forem implementados.
- O provisionamento do banco de testes ainda é manual.
- A integração contínua será configurada em uma etapa posterior.

### Inicialização

Copie o arquivo de variáveis de ambiente:

```bash
cp .env.example .env
```

Inicialize os serviços:

```bash
docker compose up -d
```

Verifique a disponibilidade dos containers:

```bash
docker compose ps
```

### Encerramento

```bash
docker compose down
```

Os dados são preservados em volumes Docker nomeados.

O Redis utiliza persistência AOF e política de memória `noeviction`, preparando a infraestrutura para o processamento assíncrono com BullMQ.

A extensão pgvector está disponível na imagem PostgreSQL e é habilitada por meio de uma migration do Prisma.

No ambiente de testes, a extensão é instalada previamente por um usuário administrativo, permitindo que as migrations sejam executadas por um usuário com privilégios restritos.

As credenciais fornecidas são destinadas exclusivamente ao desenvolvimento local.

## Autor

Desenvolvido por **Rômulo Zirbes**

Desenvolvedor Full Stack — Node.js, NestJS, React e TypeScript.

[GitHub](https://github.com/Rzirbes)

## Licença

Este projeto está sob a licença MIT.
