<div align="center">

# Wiki Romântica

_The three generations of Romantic poetry in Brazil._

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
[![License MIT](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)

[🇧🇷 Português](README.md) | 🇺🇸 English

[Visit the site](https://davi-furtado.github.io/wiki-romantica/)

</div>

## About

A small wiki about the three generations of Romantic poetry in Brazil, made with Astro, HTML, CSS and Bootstrap as an assignment for the courses _Software Development Techniques I_ and _Portuguese Language and Literature II_. The content is in Portuguese.

![Wiki Romântica page about Castro Alves, with the menu of generations](docs/capa.webp)

## Features

- One page for each generation of Romanticism, with its authors in the sidebar.
- A page for each author, with photo and text.
- Addresses without `.html` and a custom 404 page.

## Installation

### Requirements

- [Node.js](https://nodejs.org) 22.23 or later (deployment uses 26)

### Steps

```bash
git clone https://github.com/davi-furtado/wiki-romantica.git
cd wiki-romantica
npm install
```

### With Docker

Instead of the steps above, with [Docker](https://docs.docker.com/get-started/get-docker/) installed, run this in the project folder:

```bash
docker build -t wiki-romantica .
docker run --rm -p 80:8080 wiki-romantica
```

Open `http://localhost/wiki-romantica/`. If port 80 is busy, replace `80:8080` with `8080:8080` and open port 8080.

## Usage

To read the wiki, [visit the site](https://davi-furtado.github.io/wiki-romantica/). To open it on your computer:

```bash
npm run dev
```

Open http://localhost. The server uses port 80; if it is busy or blocked, run `npm run dev -- --port 4321`.

## Development

| Command | What it does |
| --- | --- |
| `npm run dev` | local server with live reload, URLs without `.html` and a 404 page like on GitHub Pages |
| `npm run build` | generates the finished site in `dist/` |
| `npm run preview` | serves `dist/` as it goes live, at `/wiki-romantica/` |
| `npm run prepare-assets` | copies the dependency files to `public/assets/vendor/` (runs on its own before `dev` and `build`) |
| `npm run lint` | looks for errors with ESLint (`npm run lint:fix` fixes what it can) |
| `npm run format` | formats the project with Prettier (`npm run format:check` only checks) |
| `npm run check` | lint and formatting check |

### Structure

Generated with [PyleTree](https://github.com/davi-furtado/pyletree) (`pyletree -git -d -n -i "public/assets/*"`); the comments were added by hand:

```text
wiki-romantica/
├── .github/
│   └── workflows/
│       ├── ci.yml            # checks the code on every push and pull request
│       └── deploy-pages.yml  # publishes to GitHub Pages
├── docs/
│   └── capa.webp
├── ferramentas/
│   └── copy-assets.mjs       # copies the dependencies to public/assets/vendor/
├── integracoes/
│   └── roteador-404.mjs      # local server with clean URLs and 404
├── public/                   # copied as is to the site
│   ├── assets/               # images and JavaScript
│   └── favicon.ico
├── src/
│   ├── dados/
│   │   └── site.js           # generations and authors (menu and sidebar)
│   ├── layouts/
│   │   ├── Base.astro        # <head>, menu, footer and scripts of every page
│   │   └── Geracao.astro     # sidebar and content of the pages of each generation
│   ├── pages/                # one page per file (the name becomes the address)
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
├── astro.config.mjs          # site address and /wiki-romantica base
├── Dockerfile                # Docker image
├── en.md
├── eslint.config.mjs
├── LICENSE
├── nginx.conf                # server of the Docker image
├── package-lock.json
├── package.json
└── README.md                 # this README in Portuguese
```

To add an author, include them in `src/dados/site.js`, create the page in `src/pages/geracaoN/` and save the photo in `public/assets/img/`.

GitHub Actions handles deployment: every push to `main` runs `npm run build` and publishes the `dist/` folder. CI (`ci.yml`) checks lint, formatting and build on every push to `main` and on pull requests. In **Settings > Pages**, the source must be **GitHub Actions**.

## Release history

There are no published releases yet. Every change is in the [commit history](https://github.com/davi-furtado/wiki-romantica/commits/main).

## Contributing

Found a bug or have an idea? Open an [issue](https://github.com/davi-furtado/wiki-romantica/issues). To send a change:

1. [Fork](https://github.com/davi-furtado/wiki-romantica/fork) the repository.
2. Create a branch: `git checkout -b my-change`.
3. Commit your change: `git commit -m "Describe the change"`.
4. Push the branch: `git push origin my-change`.
5. Open a pull request.

Before sending, run `npm run check`.

## Authors

- [Davi Reis Furtado](https://github.com/davi-furtado)
- Arthur Figueiredo Mozella
- Nicolas Mangefeste Caldas

## License

Distributed under the MIT license. See the [LICENSE](LICENSE) file.
