# MedClaro API

Plataforma de informações sobre medicamentos baseada em dados públicos oficiais brasileiros, utilizando Retrieval-Augmented Generation (RAG).

**Status do projeto:** Em desenvolvimento — Semana 1: Infraestrutura e ingestão de dados.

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

| Camada                   | Tecnologia                      |
| ------------------------ | ------------------------------- |
| Backend                  | NestJS, TypeScript              |
| Banco de dados           | PostgreSQL                      |
| Busca vetorial           | pgvector                        |
| ORM                      | Prisma                          |
| Processamento assíncrono | BullMQ                          |
| Infraestrutura de filas  | Redis                           |
| Inteligência artificial  | Google Gemini                   |
| Documentação da API      | Swagger / OpenAPI               |
| Testes                   | Jest, Supertest, Testcontainers |
| Infraestrutura           | Docker, Docker Compose          |
| CI/CD                    | GitHub Actions                  |
| Gerenciador de pacotes   | pnpm                            |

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

- [ ] Inicialização do projeto NestJS.
- [ ] Configuração do Docker Compose.
- [ ] Configuração do PostgreSQL e pgvector.
- [ ] Configuração do Redis e BullMQ.
- [ ] Modelagem inicial do domínio.
- [ ] Configuração do Prisma e migrations.
- [ ] Implementação da ingestão ANVISA.
- [ ] Implementação da ingestão CMED.
- [ ] Implementação de snapshots versionados.
- [ ] Implementação da busca estruturada básica.
- [ ] Testes automatizados.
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

As instruções de instalação e execução serão adicionadas após a conclusão da configuração inicial da infraestrutura.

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

| Serviço | Tecnologia | Porta local |
|---|---|---|
| Banco de dados | PostgreSQL 17 + pgvector | 5434 |
| Filas de processamento | Redis 7.4 | 6380 |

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

A extensão pgvector está disponível na imagem PostgreSQL e será habilitada por meio de uma migration do Prisma.

As credenciais fornecidas são destinadas exclusivamente ao desenvolvimento local.

## Autor

Desenvolvido por **Rômulo Zirbes**

Desenvolvedor Full Stack — Node.js, NestJS, React e TypeScript.

[GitHub](https://github.com/Rzirbes)

## Licença

Este projeto está sob a licença MIT.
