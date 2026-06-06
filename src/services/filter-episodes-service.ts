import { IncomingMessage } from "http";
import { repositoryPodcasts } from "../repositories/podcasts-repository";
import { PodcastTransferModel } from "../../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";

export const serviceFilterEpisodes = async (podcastName: string | undefined): Promise<PodcastTransferModel> => {

    //contrato de modelo de contrato/resposta, que define a interface de retorno.
    let responseFormat: PodcastTransferModel = {
        statusCode: 0,
        body: [],
    };

    //busca os dados
    const querystring = podcastName?.split("?p=")[1] || "";
    const data = await repositoryPodcasts(querystring);

    //verifico se tem conteúdo, se tiver, preencho o contrato de resposta.
    responseFormat.statusCode = data.length != 0 ? StatusCode.OK : StatusCode.NO_CONTENT;

    //a linha acima é equivalente a:
    // if(data.length !== 0){
    //     responseFormat.statusCode = StatusCode.OK;
    // }else{
    //     responseFormat.statusCode = StatusCode.NO_CONTENT;
    // }

    responseFormat.body = data;

    return responseFormat;
}