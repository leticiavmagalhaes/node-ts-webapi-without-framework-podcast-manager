//pacote file system, para ler e escrever arquivos de sistema, como txt e json.
import fs from "fs";
import path from "path";
import { PodcastModel } from "../../models/podcast-model";

//path.join para combinar caminhos de arquivos, garantindo que seja compatível com o sistema operacional.
const pathData = path.join(__dirname, "../repositories/podcasts.json");

//essa função é exportada, assincrona, e como uma promise para retornar se foi bem sucedida ou não, e retorna um array de podcasts.
//passar um parametro com interrogação indica que ele é opcional.
export const repositoryPodcasts = async (
  podcastName?: string,
): Promise<PodcastModel[]> => {
  const language = "utf-8";

  const rawData = fs.readFileSync(pathData, language);
  let jsonFile = JSON.parse(rawData);

  if (podcastName) {
    jsonFile = jsonFile.filter(
      (podcast: PodcastModel) => podcast.podcastName === podcastName,
    );
  }

  //se o podcastName estiver preenchido, ele filtra o jsonfile para retornar apenas os podcasts com o nome igual ao podcastName, caso contrário, ele retorna todos os podcasts.

  return jsonFile;
};
