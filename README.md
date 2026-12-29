<div align="center">

# Wiki Romântica

_As três gerações do Romantismo em verso no Brasil._

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=for-the-badge)](LICENSE)

🇧🇷 Português | [🇺🇸 English](en.md)

[Acessar o site](https://davi-furtado.github.io/wiki-romantica/)

</div>

## Sobre

Pequena wiki sobre as 3 gerações do romantismo em verso no Brasil feita com Astro, HTML, CSS e Bootstrap como trabalho para as disciplinas de _Técnicas de Desenvolvimento de Software I_ e _Língua Portuguesa e Literatura II_.

![Página da Wiki Romântica sobre Castro Alves, com o menu das gerações](docs/capa.webp)

## Funcionalidades

- Uma página para cada geração do Romantismo, com os autores na barra lateral.
- Página própria para cada autor, com foto e texto.
- Endereços sem `.html` e página 404 própria.

## Instalação

### Requisitos

- [Node.js](https://nodejs.org) 22.23 ou mais novo (o deploy usa o 26)

### Passo a passo

```bash
git clone https://github.com/davi-furtado/wiki-romantica.git
cd wiki-romantica
npm install
```

### Com Docker

Em vez dos passos acima, com o [Docker](https://docs.docker.com/get-started/get-docker/) instalado, rode na pasta do projeto:

```bash
docker build -t wiki-romantica .
docker run --rm -p 80:8080 wiki-romantica
```

Abra `http://localhost/wiki-romantica/`. Se a porta 80 estiver ocupada, troque `80:8080` por `8080:8080` e abra na porta 8080.

## Como usar

Para ler a wiki, [acesse o site](https://davi-furtado.github.io/wiki-romantica/). Para abrir no seu computador:

```bash
npm run dev
```

Abra http://localhost. O servidor usa a porta 80; se ela estiver ocupada ou bloqueada, rode `npm run dev -- --port 4321`.

## Desenvolvimento

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor local com recarga automática, URLs sem `.html` e página 404 como no GitHub Pages |
| `npm run build` | gera o site pronto em `dist/` |
| `npm run preview` | serve o `dist/` como vai para o ar, em `/wiki-romantica/` |
| `npm run prepare-assets` | copia os arquivos das dependências para `public/assets/vendor/` (roda sozinho antes de `dev` e `build`) |
| `npm run lint` | procura erros com o ESLint (`npm run lint:fix` corrige o que der) |
| `npm run format` | formata o projeto com o Prettier (`npm run format:check` só confere) |
| `npm run check` | lint e conferência da formatação |

### Estrutura

Gerada com o [PyleTree](https://github.com/davi-furtado/pyletree) (`pyletree -git -d -n -i "public/assets/*"`); os comentários foram acrescentados à mão:

```text
wiki-romantica/
├── .github/
│   └── workflows/
│       ├── ci.yml            # confere o código a cada push e pull request
│       └── deploy-pages.yml  # publicação no GitHub Pages
├── docs/
│   └── capa.webp
├── ferramentas/
│   └── copy-assets.mjs       # copia as dependências para public/assets/vendor/
├── integracoes/
│   └── roteador-404.mjs      # servidor local com URLs limpas e 404
├── public/                   # copiado como está para o site
│   ├── assets/               # imagens e JavaScript
│   └── favicon.ico
├── src/
│   ├── dados/
│   │   └── site.js           # gerações e autores (menu e barra lateral)
│   ├── layouts/
│   │   ├── Base.astro        # <head>, menu, rodapé e scripts de todas as páginas
│   │   └── Geracao.astro     # barra lateral e conteúdo das páginas de cada geração
│   ├── pages/                # uma página por arquivo (o nome vira o endereço)
│   │   ├── geracao1/
│   │   │   ├── goncalves-dias.astro
│   │   │   ├── index.astro
│   │   │   └── jose-de-alencar.astro
│   │   ├── geracao2/
│   │   │   ├── alvares-de-azevedo.astro
│   │   │   ├── casimiro-de-abreu.astro
│   │   │   └── index.astro
│   │   ├── geracao3/
│   │   │   ├── castro-alves.astro
│   │   │   ├── index.astro
│   │   │   └── tobias-barreto.astro
│   │   ├── 404.astro
│   │   └── index.astro
│   └── styles/
│       └── site.css
├── .dockerignore
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── astro.config.mjs          # endereço do site e base /wiki-romantica
├── Dockerfile                # imagem Docker
├── en.md                     # este README em inglês
├── eslint.config.mjs
├── LICENSE
├── nginx.conf                # servidor da imagem Docker
├── package-lock.json
├── package.json
└── README.md
```

Para incluir um autor, acrescente-o em `src/dados/site.js`, crie a página em `src/pages/geracaoN/` e salve a foto em `public/assets/img/`.

O deploy é feito pelo GitHub Actions: a cada push na `main` ele roda `npm run build` e publica a pasta `dist/`. O CI (`ci.yml`) confere lint, formatação e build a cada push na `main` e em pull requests. Em **Settings > Pages**, a origem deve ser **GitHub Actions**.

## Histórico de versões

Ainda não há versões publicadas. Todas as mudanças estão no [histórico de commits](https://github.com/davi-furtado/wiki-romantica/commits/main).

## Como contribuir

Encontrou um erro ou tem uma ideia? Abra uma [issue](https://github.com/davi-furtado/wiki-romantica/issues). Para enviar uma mudança:

1. Faça um [fork](https://github.com/davi-furtado/wiki-romantica/fork) do repositório.
2. Crie um branch: `git checkout -b minha-mudanca`.
3. Faça o commit: `git commit -m "Descreva a mudança"`.
4. Envie o branch: `git push origin minha-mudanca`.
5. Abra um pull request.

Antes de enviar, rode `npm run check`.

## Autores

- [Davi Reis Furtado](https://github.com/davi-furtado)
- Arthur Figueiredo Mozella
- Nicolas Mangefeste Caldas

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
