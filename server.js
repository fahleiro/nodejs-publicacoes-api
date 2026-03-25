const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
const porta = process.env.PORT || 30000;
const ip = '0.0.0.0';

app.use(express.json());

let publicacoes = [];

app.post('/publicacoes', (req, res) => {
  try {
    const { message } = req.body;
    if (!message || message.trim() === '') {
      return res.status(400).json({
        error: "Mensagem não pode estar vazia"
      });
    }
    const novaPublicacao = {
      id: uuidv4(),
      message: message.trim(),
      createdAt: new Date().toISOString()
    };
    publicacoes.push(novaPublicacao);
    res.status(201).json(novaPublicacao);
  } catch (error) {
    res.status(400).json({
      error: "Mensagem não pode estar vazia"
    });
  }
});

app.get('/publicacoes', (req, res) => {
  res.status(200).json(publicacoes);
});

app.get('/publicacoes/:publicacao_id', (req, res) => {
  const { publicacao_id } = req.params;
  const publicacao = publicacoes.find(p => p.id === publicacao_id);
  if (!publicacao) {
    return res.status(404).json({
      error: "Publicação não encontrada"
    });
  }
  res.status(200).json(publicacao);
});

app.patch('/publicacoes/:publicacao_id', (req, res) => {
  try {
    const { publicacao_id } = req.params;
    const { message } = req.body;
    if (!message || message.trim() === '') {
      return res.status(400).json({
        error: "Mensagem não pode estar vazia"
      });
    }
    const publicacaoIndex = publicacoes.findIndex(p => p.id === publicacao_id);
    if (publicacaoIndex === -1) {
      return res.status(404).json({
        error: "Publicação não encontrada"
      });
    }
    const novaPublicacao = {
      id: uuidv4(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    publicacoes.push(novaPublicacao);
    res.status(200).json(novaPublicacao);
  } catch (error) {
    res.status(400).json({
      error: "Mensagem não pode estar vazia"
    });
  }
});

app.delete('/publicacoes/:publicacao_id', (req, res) => {
  const { publicacao_id } = req.params;
  const publicacaoIndex = publicacoes.findIndex(p => p.id === publicacao_id);
  if (publicacaoIndex === -1) {
    return res.status(404).json({
      error: "Publicação não encontrada"
    });
  }
  publicacoes.splice(publicacaoIndex, 1);
  res.status(200).json({
    message: "Publicação removida com sucesso"
  });
});

app.listen(porta, ip, () => {
  console.log(`API de Publicações rodando na porta ${porta}`);
  console.log(`Acesse: http://${ip}:${porta}`);
}); 