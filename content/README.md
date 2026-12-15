# Como editar o conteúdo do site

Tudo o que aparece no site vem desta pasta. Edite os arquivos pelo próprio GitHub (ícone de lápis) e confirme
com **Commit changes**: o site é publicado de novo sozinho em cerca de 2 minutos.

Se algum arquivo tiver um erro (vírgula faltando, data em formato errado), a publicação **não acontece** e o site
continua como estava. O erro aparece na aba **Actions**, dizendo o arquivo e o campo com problema.

Imagens vão em `public/imagens/` (envie pelo botão **Add file → Upload files**) e são referenciadas como
`imagens/nome-do-arquivo.jpg`.

## site.json: dados gerais

```json
{
  "frase": "Frase que aparece na home e no rodapé.",
  "sobreTitulo": "Quem somos",
  "fundadaEm": "2026",
  "cidade": "São Paulo",
  "email": "contato@exemplo.com",
  "redes": {
    "instagram": "https://instagram.com/seu-perfil",
    "x": "https://x.com/seu-perfil",
    "youtube": "https://youtube.com/@seu-canal",
    "twitch": "https://twitch.tv/seu-canal",
    "tiktok": "https://tiktok.com/@seu-perfil",
    "discord": "https://discord.gg/seu-convite"
  }
}
```

Campos sem valor podem ficar como `null` ou ser removidos.

## sobre.md: página Sobre

Crie `content/sobre.md` com o texto em Markdown (`## Título`, `**negrito**`, listas com `-`).

## elenco.json: times e jogadores

```json
{
  "times": [{ "nome": "NASH MOB", "tipo": "principal" }],
  "jogadores": [
    {
      "slug": "apelido-do-jogador",
      "nick": "Apelido",
      "nome": "Nome Completo",
      "mostrarNome": false,
      "funcao": "igl",
      "pais": "BR",
      "numero": 7,
      "time": "NASH MOB",
      "foto": "imagens/jogadores/apelido.jpg",
      "bio": "Uma ou duas frases sobre o jogador."
    }
  ]
}
```

- `slug` vira o endereço da página (`/jogadores/apelido-do-jogador`): só minúsculas, números e hífens.
- `funcao`: `igl`, `awper`, `entry`, `suporte`, `lurker`, `rifler`, `coach` ou `analista`.
- `time` precisa ser igual a um `nome` da lista `times`. `tipo` do time: `principal` ou `academy`.
- `mostrarNome: true` exibe o nome real no site.

## partidas.json: agenda e resultados

```json
[
  {
    "id": "nash-vs-adversario-2026-12-20",
    "data": "2026-12-20 20:00",
    "adversario": "Nome do adversário",
    "competicao": "Nome do campeonato",
    "mapa": "de_mirage",
    "placarNos": 13,
    "placarEles": 9,
    "status": "encerrada"
  }
]
```

- `status`: `agendada`, `ao_vivo` ou `encerrada`. Partidas agendadas não precisam de placar.
- `mapa`: `de_ancient`, `de_anubis`, `de_dust2`, `de_inferno`, `de_mirage`, `de_nuke`, `de_overpass`, `de_train` ou `de_vertigo`.

## conquistas.json

```json
[{ "titulo": "Campeões", "evento": "Nome do campeonato", "colocacao": 1, "data": "2026-11-30", "descricao": "Opcional." }]
```

## noticias/: uma notícia por arquivo

Crie `content/noticias/titulo-da-noticia.md` (o nome do arquivo vira o endereço):

```markdown
---
titulo: Título da notícia
data: 2026-12-14
resumo: Uma frase que aparece na lista de notícias.
capa: imagens/noticias/capa.jpg
---

Texto da notícia em **Markdown**.
```

## tutoriais/: um guia por arquivo

Crie um arquivo `.md` em `content/tutoriais/`. O nome do arquivo vira o endereço: `comunicacao-calls.md` abre em `/tutoriais/comunicacao-calls/`.

```markdown
---
titulo: "Comunicação: calls curtas e úteis"
resumo: De 10 a 300 caracteres. Aparece no card e no Google.
categoria: equipe
nivel: iniciante
ordem: 10
data: 2026-12-14
mapa: de_mirage
capa: imagens/capa-calls.jpg
video: https://youtu.be/XXXXXXXXXXX
lineups: ["smoke-janela"]
rascunho: false
---

Texto em **Markdown**. Cada título com `##` entra no sumário da página.

> **Dica:** um bloco de citação vira um destaque.
```

- **Obrigatórios:** `titulo`, `resumo`, `categoria` e `data`. O resto é opcional.
- **categoria:** `fundamentos`, `utilitarias`, `mapas`, `funcoes`, `equipe` ou `treino`.
- **nivel:** `iniciante`, `intermediario` ou `avancado`.
- **ordem:** posição dentro da categoria; o menor número vem primeiro.
- **lineups:** o `slug` de lineups do `tactics.json`, que aparecem no fim do guia.
- **rascunho: true** deixa o guia fora do site.
- Se o título ou o resumo tiver dois-pontos (`:`), coloque-o entre aspas.

## tactics.json: lineups públicos

```json
[
  {
    "slug": "smoke-janela-t-spawn",
    "mapa": "de_mirage",
    "titulo": "Smoke da janela pelo T spawn",
    "lado": "t",
    "utilitaria": "smoke",
    "tecnica": "jump_throw",
    "dificuldade": 1,
    "arremesso": { "x": 0.2, "y": 0.8 },
    "impacto": { "x": 0.7, "y": 0.3 },
    "descricao": "Como posicionar, onde mirar e quando lançar.",
    "imagens": { "posicao": "imagens/tactics/pos.jpg", "mira": "imagens/tactics/mira.jpg", "resultado": "imagens/tactics/res.jpg" },
    "video": "https://www.youtube.com/watch?v=XXXXXXXXXXX"
  }
]
```

- `arremesso` e `impacto` são posições no radar de 0 a 1 (`x` da esquerda para a direita, `y` de cima para baixo).
- `lado`: `t`, `ct` ou `any`. `utilitaria`: `smoke`, `flash`, `molotov`, `he` ou `decoy`.
- `tecnica`: `stand`, `jump_throw`, `run_throw`, `walk_throw`, `crouch`, `right_click`, `left_right_click` ou `run_jump_throw`.
- Imagem do radar (opcional): `public/imagens/radares/de_mirage.png`.

## Imagens

Envie os arquivos para `public/imagens/` e use o caminho `imagens/nome.jpg`. Se o arquivo não existir, a publicação é interrompida e a aba **Actions** mostra qual campo está errado.
