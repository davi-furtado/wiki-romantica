/* Conteúdo compartilhado entre as páginas: endereços, gerações e autores de cada uma. */

/*
  Prefixo do site ('/' no desenvolvimento, '/wiki-romantica/' no build). Os links internos partem dele
  porque há páginas em subpastas e a 404 é entregue em qualquer endereço.
*/
export const raiz = import.meta.env.BASE_URL.replace(/\/?$/, '/')

export const geracoes = [
  {
    numero: 1,
    autores: [
      { nome: 'Gonçalves Dias', pagina: 'goncalves-dias' },
      { nome: 'José de Alencar', pagina: 'jose-de-alencar' }
    ]
  },
  {
    numero: 2,
    autores: [
      { nome: 'Álvares de Azevedo', pagina: 'alvares-de-azevedo' },
      { nome: 'Casimiro de Abreu', pagina: 'casimiro-de-abreu' }
    ]
  },
  {
    numero: 3,
    autores: [
      { nome: 'Castro Alves', pagina: 'castro-alves' },
      { nome: 'Tobias Barreto', pagina: 'tobias-barreto' }
    ]
  }
]
