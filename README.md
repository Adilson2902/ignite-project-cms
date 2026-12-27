# Blog com CMS e testes de página

**Next.js · TypeScript · Prismic · Jest**

Projeto do Ignite para consultar publicações no Prismic. A rota dinâmica abre um artigo pelo slug e os testes cobrem a página inicial, o cabeçalho e a tela do post.

## Por onde começar

- [src/services/prismic.ts](./src/services/prismic.ts)
- [src/pages/post/[slug].tsx](./src/pages/post/[slug].tsx)
- [src/__tests__/pages/Home.spec.tsx](./src/__tests__/pages/Home.spec.tsx)
- [src/__tests__/pages/Post.spec.tsx](./src/__tests__/pages/Post.spec.tsx)

## Execução local

```bash
yarn install
yarn test
# Para executar o site com o CMS configurado
yarn dev
```

## Como conferir

Confira a resposta simulada nos testes antes de conectar um repositório Prismic. Abra uma publicação pela lista e compare o endereço com o slug. `yarn coverage` gera o relatório local de cobertura.
