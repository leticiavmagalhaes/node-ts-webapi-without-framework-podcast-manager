//controlador de entradas e saídas de assuntos do podcast
import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes } from "../services/list-episodes-service";
import { serviceFilterEpisodes } from "../services/filter-episodes-service";
import { ContentType } from "../utils/content-type";
import { PodcastTransferModel } from "../../models/podcast-transfer-model";

//para uma melhor organuzação do código.
const DEFAULT_CONTENT = { "content-type": ContentType.JSON };

export const getListEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  //recebe a lista de episódios do serviço de listagem de episódios, e é passada como json para o cliente
  const content: PodcastTransferModel = await serviceListEpisodes();

  //JSON.stringify() é um método que converte um valor JavaScript em uma string JSON.
  res.writeHead(content.statusCode, DEFAULT_CONTENT);
  res.write(JSON.stringify(content.body));
  res.end();
};

//export do controlador de filtragem de espisódios.
export const getFilterEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {

  const content: PodcastTransferModel = await serviceFilterEpisodes(req.url);

  res.writeHead(content.statusCode, DEFAULT_CONTENT);
  res.write(JSON.stringify(content.body));
  res.end();
};
