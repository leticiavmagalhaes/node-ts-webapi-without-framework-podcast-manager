//essa service retorna os dados para o controller de listagem de episódios
import { IncomingMessage } from "http";
import { repositoryPodcasts } from "../repositories/podcasts-repository";
import { PodcastTransferModel } from "../../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";


export const serviceListEpisodes = async (): Promise<PodcastTransferModel> => {

  //contrato de modelo de contrato/resposta, que define a interface de retorno.
  let responseFormat: PodcastTransferModel = {
    statusCode: 0,
    body: [],
  };

  //busco os dados
  const data = await repositoryPodcasts();

  //verifico se tem conteúdo, se tiver, preencho o contrato de resposta.
  responseFormat.statusCode =
    data.length != 0 ? StatusCode.OK : StatusCode.NO_CONTENT;

    responseFormat.body = data;

  return responseFormat;
};
