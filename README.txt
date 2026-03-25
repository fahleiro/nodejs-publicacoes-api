Desafio Técnico QA — API de Publicações

Contexto:

Este repositório contém uma API REST desenvolvida em Node.js para gerenciamento de publicações. Seu desafio é validar o comportamento desta API através de testes exploratórios, levantando cenários de teste, evidenciando os resultados e documentar detalhes do comportamento da API.
Não é necessário modificar o arquivo server.js que representa a API.
A API estará disponível em: http://localhost:30000.

Endpoints Disponíveis:

Criar publicação
POST /publicações
Body (JSON):
json{
  "message": "Texto da publicação"
}
Resposta de sucesso: 201 Created

Listar todas as publicações
GET /publicacoes
Resposta de sucesso: 200 OK

Buscar publicação por ID
GET /publicacoes/:publicacao_id
Resposta de sucesso: 200 OK
Publicação não encontrada: 404 Not Found

Atualizar publicação
PATCH /publicacoes/:publicacao_id
Body (JSON):
json{
  "message": "Novo texto"
}
Resposta de sucesso: 200 OK
Publicação não encontrada: 404 Not Found

Remover publicação
DELETE /publicacoes/:publicacao_id
Resposta de sucesso: 200 OK
Publicação não encontrada: 404 Not Found