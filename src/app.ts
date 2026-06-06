import * as http from "http";
import {
  getFilterEpisodes,
  getListEpisodes,
} from "./controllers/podcasts-controller";
import { Routes } from "./routes/routes";
import { HttpMethods } from "./utils/http-methods";

export const app = async (
  req: http.IncomingMessage,
  res: http.ServerResponse,
) => {
  //a query string é a parte da URL que vem depois do ponto de interrogação (?). Ela é usada para enviar parâmetros adicionais para o servidor. No exemplo acima, a query string é "p=flow", onde "p" é o nome do parâmetro e "flow" é o valor do parâmetro.
  const baseUrl = req.url?.split("?")[0];
  
  //define que a requisição deve seguir um padrão com /api/list para a listagem de episódios.
  if (req.method === HttpMethods.GET && baseUrl === Routes.LIST) {
    await getListEpisodes(req, res);
  }

  if (req.method === HttpMethods.GET && baseUrl === Routes.EPISODE) {
    await getFilterEpisodes(req, res);
  }
};
