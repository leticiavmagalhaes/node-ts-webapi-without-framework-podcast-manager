//contrato para os dados do podcast, para garantir que os dados sejam do tipo correto
export interface PodcastModel {
    podcastName: string;
    episode: string;
    videoId: string;
    category: string[]

}