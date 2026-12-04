const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

let ababuia = Math.floor(Math.random() * 100) + 1;

const pagina = (msg = '') => `
  <h1>Adivinhe o Número (1 a 100)</h1>
  <form method="POST">
    <input type="number" name="palpite" required>
    <button>Enviar</button>
  </form>
  <p>${msg}</p>
`;

app.get('/', (req, res) => res.send(pagina()));

app.post('/', (req, res) => {
  const palpite = Number(req.body.palpite);
  let msg = `Seu palpite: ${palpite} - `;

  if (palpite < ababuia) msg += 'Muito baixo!';
  else if (palpite > ababuia) msg += 'Muito alto!';
  else {
    msg += 'Acertou! Novo número sorteado.';
    ababuia = Math.floor(Math.random() * 100) + 1;
  }

  res.send(pagina(msg));
});

app.listen(3000, () => console.log('Rodando em http://localhost:3000'));