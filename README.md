# Esquadrão Acelera +DPA · MIX+ DPA

Game de sortimento para a Convenção de Vendas DPA 2027 (Lactalis), no KV "Esquadrão Acelera +DPA · Potência para voar mais alto".
Pensado para totem vertical com tela de toque (cabine), também roda em tablet e computador.

Link público: https://projetos.75lab.com.br/mixmais-dpa/
Painel do evento: https://projetos.75lab.com.br/mixmais-dpa/painel.html (senha em `config.js`)
Placar ao vivo para a TV grande: https://projetos.75lab.com.br/mixmais-dpa/placar.html (demonstração com dados fictícios: `placar.html?demo=1`)

## Placar da TV (placar.html)

Tela 16:9 para TV: Top 10 com zona de premiação, pilotos que pousaram, média, alvos perfeitos, duelo das regionais (SSCO x NENO),
melhor piloto por canal e últimos pousos. Cada partida nova entra em tela cheia por 6 s com patente, pontos e posição.
Só junta os totens com o Firebase ligado; em modo local mostra apenas as partidas do próprio aparelho.

## Visual, som e voz

- Interface e cenários em CSS, SVG e canvas (sonar, mapa, HUD). Fotos de produto: packshots oficiais da DPA.
- Logo: o original do KV, recortado do arquivo enviado pela DPA por `ferramentas/extrair-logo.py` (`assets/marca/logo.png`, `convencao.png`, `slogan.png`). Não redesenhar. Quando chegar o logo em vetor ou PNG de alta, basta trocar esses três arquivos.
- Som de jato real (`assets/som`): decolagem, duas passagens e o ronco da cabine, tirados do áudio da filmagem "Combined Strike 25 F-16s takeoffs" (domínio público).
- Vídeos (`assets/video`): decolagem, retorno à base e o fundo do briefing e da vinheta, trechos reais em domínio público cortados por `ferramentas/cortar-videos.sh`. Durante a missão não entra vídeo (os cortes de combate foram retirados a pedido).
  Fontes: "Atlantic Trident 2017 - Ready to fight" e "Combined Strike 25 F-16s takeoffs (974487)", U.S. Air Force via DVIDS e Wikimedia Commons.
- `assets/video/vinheta.mp4`: vinheta de abertura de 15 s (projeto HyperFrames em `Projetos/esquadrao-vinheta`).
- Trilha (`assets/musica`): "Heroic Age", "Five Armies" e "Take a Chance", de Kevin MacLeod (incompetech.com), licença Creative Commons Atribuição 4.0. O crédito aparece no fim do jogo e precisa continuar lá.
- Mapa: malha de UFs do IBGE. Ícones: Lucide (ISC). Confete: canvas-confetti (ISC).
- Voz da torre (`assets/voz`): 21 falas com voz neural em português do Brasil (Kokoro, modelo aberto, voz `pm_alex`), geradas por `ferramentas/gerar-voz-neural.sh` e tocadas com filtro de rádio. Para trocar por gravação de locutor, use `gravador.html` e depois `ferramentas/gerar-voz.sh <pasta>`.
- Efeitos sonoros sintetizados em `js/som.js`. Botão de som no topo.

## Fluxo

1. **Espera**: vinheta em loop, botão "Toque para decolar" e Top 5 ao vivo.
2. **Ficha do piloto**: nome, e-mail, celular, empresa, função, codinome e aceite LGPD, com a credencial de voo ao lado.
3. **Zona de operação**: mapa do Brasil. O piloto toca na regional (SSCO ou NENO) e escolhe o canal (ou sorteia); os alvos aparecem no mapa. Só dois canais no jogo, por decisão da DPA: **Autosserviço 10+ checkouts** e **Cash & Carry**.
4. **Briefing** cinematográfico (pulável), decolagem em vídeo e contagem regressiva.
5. **Missão 1 · Iogurtes** e **Missão 2 · Galbani (queijos e spreads)**:
   - a carga fixa (itens FIXOS do canal) embarca sozinha;
   - cada GRUPO DE ESCOLHA da planilha vira um alvo: "trave 2 SKUs", "trave 1 SKU";
   - junto do grupo entram até 2 SKUs que estão fora do sortimento do canal (iscas);
   - cada opção é um contato (T1, T2...) no sonar; o piloto trava e dispara, os mísseis saem no sonar e o resultado aparece ali mesmo (estrelas, pontos e sequência);
   - o anel em volta do sonar é o tempo: ele esvazia, fica vermelho e a tela pulsa quando o bônus está acabando.
6. **Debrief**: patente, pontos, posição, precisão, venda potencial capturada, ranking do esquadrão e revisão de cada alvo (o que era o ideal).

Sem toque por 90 s no meio do jogo, aparece o alerta e o totem volta para a espera.

## Pontuação (10.000 pontos)

- Missão Iogurtes: 6.000 · Missão Galbani: 2.000 · Velocidade: 2.000 (ajustável em `config.js`).
- Dentro de cada missão, o alvo vale proporcional à quantidade de SKUs que pede.
- **Dica valiosa da missão** (pedido do time da DPA, 04/12/2026), mostrada no briefing, no filme do briefing, numa tela ao tocar em Decolar e na voz da torre:
  "O que é Mix+ DPA? Itens de maior incremento, seguindo a ordem: 1º maior margem, 2º maior venda, 3º inovação."
- A nota de cada SKU segue essa ordem (`pesos` em `config.js`): `70% margem + 20% venda + 10% inovação`, comparando os SKUs recomendados do próprio alvo
  (a maior margem vale 1 e a menor 0; a venda é proporcional à maior; inovação = SKU marcado INOVAÇÃO na planilha).
  Com esses pesos, em todos os 74 alvos o gabarito é "os de maior margem", com a venda só desempatando.
  SKU fora do sortimento vale sempre menos que metade do recomendado mais fraco do alvo, então nunca entra no gabarito.
- Nota do alvo: metade pela qualidade do conjunto escolhido (normalizada entre o pior e o melhor conjunto possível) e metade pela fração de SKUs certos. Acertou todos: 100%.
- Velocidade: bônus cheio até metade do tempo de referência (9 s por alvo + 2 s por SKU), zero em 2,5 vezes.
- Ranking: pontos e, no empate, menor tempo. Top 5 = zona de premiação (`zonaPremio` e `premio` em `config.js`).

## Dados

- `js/base.js` é gerado da planilha **16112026_SORTIMENTO MÍNIMO - 2026-2027 VF**, aba BASE, com `ferramentas/build.py` (nomes curtos em `ferramentas/nomes.py`).
- Imagens: `assets/sku/<EAN>.webp`, convertidas dos TIF "IMAGENS COM EANS" enviados pela DPA (INCUBES).

Ajustes de produto pedidos pelo time da DPA (04/12/2026), aplicados em `ferramentas/build.py` (tabela `TROCAS`):
Chambinho Petit Morango 480g sai (o 320g já é fixo); Molico Polpa Bandeja 540g passa a ser a de morango; Grego Frutas Vermelhas 360g sai (o Tradicional 360g já estava no grupo); Molico Probiótico 170g Baunilha chegou a sair, mas voltou em 08/12 a pedido da DPA.

Gabarito da DPA (08/12/2026, apresentação "Ajustes - jogo app"): em 32 dos 74 alvos (35 desde 09/12) a resposta certa foi definida pelo time da DPA, por regional e canal, e está em `js/gabarito.js`. Nesses alvos vale exatamente a lista da DPA; nos outros 42 vale a regra da dica (margem, venda, inovação). Na mesma revisão o Molico Probiótico Baunilha 170g voltou ao grupo Molico 170g.

Ajustes 2 da DPA (09/12/2026, "Ajustes 2 - compilado"):
- Carga fixa corrigida: Iogurtes 10+ 28 → 25 e Cash 20 → 18; Galbani 10+ 15 → 13 e Cash 12 → 11. Saíram as bandejas de Natural (340g e Desnatado 320g) e todo SKU de INOVAÇÃO sem grupo de escolha (Molico bandeja, Mussarela Zero Lactose, Colonial), que não são obrigatórios (`FORA_DA_CARGA` em `ferramentas/build.py`).
- Grego 360g no 10+: no NENO o Tradicional 360g dá lugar ao Frutas Vermelhas 360g; no SSCO o Light Morango 360g dá lugar ao Frutas Vermelhas 360g (`TROCAS_CANAL`).
- Gabarito: mais 3 alvos (NENO 10+ Grego 360g, NENO Cash Grego Unitário, SSCO 10+ Petit) e o SSCO 10+ Grego 360g atualizado. Agora são 35 alvos com gabarito da DPA.

Molico Bandeja delistado (11/12/2026): as bandejas Molico Polpa Probiótico 360g (Morango e Ameixa) e Molico Polpa Bandeja 540g não aparecem mais no jogo, nem como opção (`DELISTADOS` em `ferramentas/build.py`). Saíram de 8 alvos (Molico 850g, Líquido Zero 1,15kg e Líquido Zero 170g, nos dois canais e nas duas regionais), sem mudar nenhuma resposta certa.

Pontos para validar com a Dani:
- grupos com regra estranha na planilha (ex.: "NINHO 170GR" com um item FIXO e outro OU no 10+ NENO; "1+1" sem quantidade no C&C NENO, tratado como 1);
- INOVAÇÃO sem grupo foi tratada como carga fixa;

## Ranking entre totens (Firebase)

Enquanto `firebase.projectId` estiver vazio, cada aparelho guarda as próprias partidas (modo local).
Para juntar os totens: crie um projeto no Firebase, ative o Firestore, copie a configuração do app web para `config.js`
e libere leitura e escrita na coleção `esquadrao2027` durante o evento.
