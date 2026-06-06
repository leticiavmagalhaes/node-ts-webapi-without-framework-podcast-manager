# Nome do Aplicativo
Podcast Manager

# Descrição
Um app ao estilo netflix onde eu possa centralizar diferentes episódios de podcasts separados por categoria 

# Domínio do Aplicativo
Podcasts feitos em vídeo

# Features
- Listar os episódios do Podcasts em sessões de categorias 
    - [saúde, bodybuilder, mentalidade, humor]
- Filtrar episódios por nome do podcast

# Como fazer

- Listar os episódios do Podcasts em sessões de categorias 

### como vou implementar:

GET: retorna a lista de episódios baseado em um parametro enviado pelo cliente do nome do podcast

response: 

vou retornar em uma api rest (json) para que consiga alimentar um front-end, o nome do podcast, nome do episódio, imagem de capa e link.


```js
{
    podcastName: "Flow",
    episode: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/5DaLlqP-8uI/maxresdefault.jpg",
    link "https://www.youtube.com/watch?v=pQSuQmUfS30&pp=ygUQQ0JVTSAtIEZsb3cgIzMxOQ%3D%3D",
    category: ["saúde", "bodybuilder" ]
},
{
    podcastName: "Flow",
    episode: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/5DaLlqP-8uI/maxresdefault.jpg",
    link "https://www.youtube.com/watch?v=pQSuQmUfS30&pp=ygUQQ0JVTSAtIEZsb3cgIzMxOQ%3D%3D",
    category: ["saúde", "bodybuilder" ]
}


```