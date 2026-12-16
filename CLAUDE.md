# CLAUDE.md — Cadê a Charllotte?

Instruções para o Claude trabalhar neste projeto. O que o jogo tem, como jogar e o histórico de versões estão no [README.md](README.md): leia antes de mudar qualquer coisa.

## Como trabalhar com o dono do projeto

- **Responda sempre em português (pt-BR).** Comentários e textos do jogo também são em pt-BR.
- **Idear antes de construir.** Para cada pedido novo, mande primeiro uma lista curta e numerada das decisões, cada uma com opções **A/B** e a sua recomendação marcada "(recomendo)". Só comece a programar depois da resposta. Pedido grande pode ser entregue em partes (ex.: 5.7 e 5.8).
- **Peça antes de todo commit e de todo push.** Nunca publique no meio de uma tarefa.
- Correções pequenas pedidas depois de um teste (cor errada, desenho diferente do jogo) não precisam de ideação: é só fazer.
- O jogo é testado pela criança de verdade, que já tem progresso salvo no celular.
- **Não escreva a idade da criança** em arquivos públicos (o dono tirou do README).
- O dono às vezes edita o README direto no GitHub: faça `git fetch` e integre antes de commitar.

## Regras que nunca podem ser quebradas

1. **O nome da criança nunca aparece no código, no repositório, em commits ou no README.** Ele vem de `state.name` (digitado no celular); no código use `nome()`.
2. **Nada de fotos reais** de pessoas ou da casa no repositório. As fotos que a família manda no chat servem só de referência para desenhar em SVG.
3. **Personagens próprios.** Nada de personagens com direitos autorais (o Ossinho existe no lugar do Jack Skellington da Disney).
4. **O progresso salvo nunca pode quebrar.** Todo campo novo de `state` precisa de valor padrão e tem que ler o que as versões antigas gravaram. Nunca renomeie nem mude o formato de um campo existente.
5. **A caça é o centro.** Nenhuma brincadeira nova pode tampar a Charllotte nem atrapalhar achar e fotografar.
6. **O Jack é tratado com muito carinho:** ele mora no céu estrelado e usa coleira de estrela.
7. **Gatos e Ossinho em qualquer tela usam o desenho do jogo** (`catPortrait(...)` de `cats.js`, `ossinhoSVG()` de `ossinho.js`), nunca emoji. A família confere se as cores e as patinhas batem com o jogo.
8. **Git:** este repositório usa o e-mail `felipevialle@users.noreply.github.com`, configurado só no repo. Nunca use nem escreva o e-mail global da máquina (é de trabalho). Não faça commit de `.claude/`.

## Arquitetura (o essencial)

- JS puro com módulos ES, sem build. `docs/` é exatamente o que o GitHub Pages publica (branch `main`, pasta `/docs`).
- **A cena é um SVG só.** Cada cômodo tem 1100 × 540 (`RW`, `RH`, chão em `FLOOR` = 330), e o cômodo `i` fica em `x = i × 1100`. A câmera é o `viewBox`.
- **Lugares** (`LOCATIONS` em `art.js`): casa 0–6, vila 7, praia 8–13, lucia 14–17. `ROOMS[i].loc` diz o lugar (`locOf(i)`). Só o lugar atual (`G.loc`) fica visível (`<g data-loc="...">`).
- `houseSVG(F)` (`art.js`) monta tudo; `F = features()` (`main.js`) traz o que está desbloqueado e dados salvos que mudam o desenho (`F.tree`, `F.gifts`...).
- `main.js` é o centro: telas, caça (`buildScene`, `ensurePick`, `onFound`), toque (`handleTap`), balão de ações (`roomActions`, `openBubble`, `bubbleAction`), viagens (`travelTo`), Área dos pais (`parentPanel`), medalhas, novidades (`runGo`).
- Estado: `store.js` (`localStorage` chave `charllotte-v1`; fotos no IndexedDB). `save()` grava.
- Telas cheias (minijogos, editores) são `div.trip.<nome>` anexadas a `#app`, com a classe `.bye` para sumir.
- Sons: só os nomes que já existem em `audio.js` (`play('tap')`, `'gift'`, `'jingle'`...). Nome que não existe não toca nada.
- Novidades: cada versão tem uma entrada em `CHANGES` (`news.js`), com o botão `go` tratado em `runGo` e a tag NOVO por `markNew(key)`.

### Como entra um lugar novo (modelo: Casa da Lúcia)

`grep -n "lucia" docs/js/main.js` mostra todos os pontos que um lugar toca. Em resumo:

1. Cômodos em `ROOMS` com `loc`, e o lugar em `LOCATIONS` (`first`, `last`, `start`). Os índices novos vêm depois do 17.
2. Um arquivo de arte próprio (ex.: `lucia-rooms.js`) que exporta os cômodos (`(K, F) => [svg...]`, usando o `KIT` de `art.js`), o CSS e os esconderijos (`*_HIDEOUTS`).
3. Em `houseSVG`: `wrap(...)` de cada cômodo, o `<g data-loc>`, o `frame(...)` e o CSS.
4. Em `travel.js`: `DESTINOS.<id>` com `open: true` e o transporte (`how`).
5. Em `main.js`: o lugar em "Onde a família está?" (`parentPanel`), os esconderijos em `ensurePick` (cada lugar usa uma letra de prefixo no `pick`: `p` praia, `l` lucia, `i` dentro dos móveis) e nas Charllottes falsas de `buildScene`, os textos de dica e de toast, as ações em `roomActions`, as viagens aceitas e se os gatos vão junto.
6. `sw.js` (`CORE`), `CHANGES` em `news.js` e as tabelas do README.

## Rodar e testar

- Servidor: `python -m http.server 8765 --directory docs` (ou o preview "charllotte" de `.claude/launch.json`, porta 8765, sem cache).
- Use **`http://127.0.0.1:8765/?debug`**: `localhost` guarda outro progresso. Parâmetros: `&day=N`, `&room=N`, `&open`, `&all`, `&extra`, `&locks` (ver README).
- Com `?debug`, `window.__dbg` expõe `G`, `state`, `player`, `cats`, `beach`, `acts`, `lucia`, `goRoom`, `handleTap`, `travelTo`...
- Teste **deitado, em 915 × 412**, e também com um progresso antigo salvo.
- Em `preview_eval`, troque `requestAnimationFrame` por `setTimeout` para as animações andarem. A bike até a Lúcia pede: capacete → "Chegar logo" → "Prender a bike".
- Para ver a tela inicial sem preview: Chrome headless com `--window-size=915,412 --force-device-scale-factor=2 --virtual-time-budget=6000 --screenshot=...`.
- Emoji com ZWJ (👨‍👩‍👧) quebram heredoc do bash. Para patches grandes com emoji, use Edit/Write ou um script Python salvo no scratchpad.

## Publicar uma versão (só depois do "pode publicar")

1. `APP_VERSION` em `docs/js/main.js`.
2. `CACHE = 'charllotte-vX.Y'` em `docs/sw.js`, com todo `.js` novo em `CORE`.
3. Entrada nova no topo de `CHANGES` (`docs/js/news.js`): 2 a 4 itens na voz da Charllotte, com `go` quando der, e `parents` para os pais. Cada item tem `short` (frase curta, até ~80 letras) e os destaques têm `top` (3 = lugar novo ou com data, 2 = destaque): a cartinha mostra só 3 destaques (ver o comentário no topo de `news.js`).
4. README: histórico de versões, lista de arquivos e tabelas que mudaram. A imagem do README fica em `imagens/`, fora de `docs/`.
5. Commit com mensagem em pt-BR no formato "O que chegou (X.Y)".
6. O `git push origin main` roda no **Terminal do usuário** (`mcp__terminal__run_in_terminal`), porque precisa do login do Git Credential Manager.
7. Confira o site no ar: `curl` em `https://felipevialle.github.io/cade-a-charllotte/sw.js` até aparecer o cache novo.
8. Atualize a memória do projeto com a versão publicada e o que ficou pendente.
