import * as http from "http";
import { app } from "./app";

//chamada do app, que controla as rotas e as requisições, e criação do servidor HTTP.
const server = http.createServer(app);

const port = process.env.PORT;

server.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}`);
});
//porta do servidor, ou seja, onde ele vai ficar escutando as requisições.
