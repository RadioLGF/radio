# Rádio LGF · site

Site estático (GitHub Pages) da Rádio LGF.

- `index.html`: o site inteiro (abas Ao vivo, Músicas, Comunidade, Perfil, Mais).
- `musicas.json`: lista das músicas (id, título, duração em segundos).
- `musicas/`: MP3 128 kbps para ouvir e baixar. `capas/`: capas 600×600.
- Ao vivo: stream do FreeSHOUTcast (radiolgf) e "tocando agora" pela API pública do Centova.
- Formulários Tally: recado (PR6zK1), história (EqXx9l), voto da semana (1Wl98g), loja (rD6o7o).
- Perfil, pontos e conquistas ficam no aparelho (localStorage) e um resumo público (apelido, avatar, números) vai para o Firebase `radio-lgf` (Realtime Database, login anônimo) para o ranking.
- Banco: `u` (ranking), `likes`/`ul` (curtidas), `plays`, `votos/<semana>`, `online` (quem está no site/ouvindo). Regras em `regras-do-banco.json`.

Para incluir música nova: coloque o MP3 em `musicas/<id>.mp3`, a capa em `capas/<id>.jpg` e uma linha em `musicas.json`.
