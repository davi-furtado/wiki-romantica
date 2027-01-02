// @ts-check
import { defineConfig } from 'astro/config'
import roteador404 from './integracoes/roteador-404.mjs'

/* O GitHub Pages serve o site em /wiki-romantica/. Localmente (astro dev) ele roda na raiz; build e preview usam o mesmo prefixo. */
const emBuild = !process.argv.includes('dev')

export default defineConfig({
  site: 'https://davi-furtado.github.io',
  base: emBuild ? '/wiki-romantica' : '/',

  /* host: true = 0.0.0.0, para abrir o site no celular pelo IP do PC (dev e preview) */
  server: {
    port: 80,
    host: true
  },

  /*
    geracao1/goncalves-dias.html em vez de geracao1/goncalves-dias/index.html: os endereços continuam
    iguais aos de antes e o GitHub Pages entrega a versão sem .html.
  */
  build: {
    format: 'preserve'
  },

  integrations: [roteador404()]
})
