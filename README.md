# NASH MOB: site

Site institucional da NASH MOB, organização de Counter-Strike 2, publicado no GitHub Pages.

## Editar o conteúdo

Todo o conteúdo fica em [`content/`](content/). O guia [`content/README.md`](content/README.md) mostra como
adicionar jogadores, partidas, notícias, conquistas e lineups. Cada alteração na `main` publica o site de novo
sozinha (aba **Actions**). Se um arquivo tiver erro, a publicação para e o site no ar continua como estava.

## Desenvolvimento

```sh
pnpm install
pnpm dev        # http://localhost:3200
pnpm build      # gera o site estático em out/
```

### Teste com o pior caso

`fixtures/pior-caso/` tem conteúdo fictício e extremo (nomes longos, campos faltando, imagens panorâmicas). Gere o site com ele depois de mexer no layout e confira a 320px:

```bash
CONTENT_DIR=fixtures/pior-caso pnpm build
```

Esse conteúdo nunca é publicado: o deploy usa sempre `content/`.
