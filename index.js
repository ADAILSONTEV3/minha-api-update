
const express = require("express");
const app = express();

app.use(express.json());

const update = {
  version: "1.0.1",
  versionCode: 2,
  name: "Minha Aplicação",
  description: "Nova atualização disponível!",
  apkUrl: "https://github.com/ADAILSONTEV3/meu-app/releases/latest/download/app.apk",
  forceUpdate: false
};

app.get("/", (req, res) => {
  res.json({
    status: "online",
    message: "API de atualização funcionando!"
  });
});

app.get("/update", (req, res) => {
  res.json(update);
});

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API rodando na porta ${PORT}`);
});

