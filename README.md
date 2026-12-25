<div align="center">

# Wiki Romântica

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/css-%23663399.svg?style=for-the-badge&logo=css&logoColor=white)
![Bootstrap](https://img.shields.io/badge/bootstrap-7952B3.svg?style=for-the-badge&logo=bootstrap&logoColor=white)

</div>

Pequena wiki sobre as 3 gerações do romantismo em verso no Brasil feita com Astro, HTML, CSS e Bootstrap como trabalho para as disciplinas de _Técnicas de Desenvolvimento de Software I_ e _Língua Portuguesa e Literatura II_.

Acesse o site [aqui](https://davi-furtado.github.io/wiki-romantica)

## Desenvolvimento

Precisa do [Node.js](https://nodejs.org) 22.23 ou mais novo (o deploy usa o 26).

```bash
git clone https://github.com/davi-furtado/wiki-romantica.git
cd wiki-romantica
npm install
npm run dev
```

Abra http://localhost. O servidor usa a porta 80; se ela estiver ocupada ou bloqueada, rode `npm run dev -- --port 4321`.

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

```text
wiki-romantica/
├── src/
│   ├── dados/site.js           # gerações e autores (menu e barra lateral)
│   ├── layouts/Base.astro      # <head>, menu, rodapé e scripts de todas as páginas
│   ├── layouts/Geracao.astro   # barra lateral e conteúdo das páginas de cada geração
│   ├── pages/                  # uma página por arquivo (o nome vira o endereço)
│   └── styles/site.css
├── public/                     # copiado como está: favicon, imagens e JavaScript
├── ferramentas/                # cópia do Bootstrap para public/assets/vendor/
├── integracoes/                # servidor local com URLs limpas e 404
└── astro.config.mjs            # endereço do site e base /wiki-romantica
```

Para incluir um autor, acrescente-o em `src/dados/site.js`, crie a página em `src/pages/geracaoN/` e salve a foto em `public/assets/img/`.

O deploy é feito pelo GitHub Actions: a cada push na `main` ele roda `npm run build` e publica a pasta `dist/`. Em pull requests roda só o build. Em **Settings > Pages**, a origem deve ser **GitHub Actions**.

## Autores

- Davi Reis Furtado
- Arthur Figueiredo Mozella
- Nicolas Mangefeste Caldas
