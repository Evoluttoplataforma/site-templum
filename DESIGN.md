---
name: Mês da Qualidade Templum 2026
description: Landing de campanha em marinho, papel creme e um único laranja de ação.
colors:
  orange: "#FF5925"
  orange-dark: "#AF4022"
  yellow: "#FDB73F"
  navy: "#222831"
  navy-hover: "#313843"
  panel: "#2A313C"
  cream: "#FFF4DD"
  cream-ground: "#FFFAEB"
  white: "#FFFFFF"
  ink: "#18191B"
  ink-soft: "#3F424B"
  muted: "#9B9B9B"
  silver: "#C8C8C8"
  line: "rgba(24, 25, 27, 0.14)"
  hairline: "rgba(255, 244, 221, 0.18)"
  field-border: "#E6DDD6"
typography:
  display:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "60px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "normal"
  headline:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "normal"
  title:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "40px"
    letterSpacing: "normal"
  body:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "normal"
  label:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: "16px"
    letterSpacing: "0.14em"
rounded:
  control: "8px"
  field: "12px"
  reserve: "14px"
  media: "16px"
  card: "24px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  button-primary-hover:
    backgroundColor: "{colors.orange-dark}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  button-reserve:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.white}"
    rounded: "{rounded.reserve}"
    padding: "8px 12px"
    height: "52px"
    width: "100%"
  button-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  button-navy-hover:
    backgroundColor: "{colors.navy-hover}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "10px 12px"
    height: "46px"
    width: "100%"
  chip:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
  badge:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  card-cream:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.cream}"
    rounded: "{rounded.card}"
    padding: "16px"
---

# Design System: Mês da Qualidade Templum 2026

Este arquivo descreve só a landing em `site/public/mes-da-qualidade-2026/index.html`. Não é o sistema inteiro do site Templum.

## Overview

**Creative North Star: "A sala de imersão"**

A página alterna um palco marinho e folhas de papel creme. O visitante entra num ambiente escuro, lê em claro sobre escuro, e age num único laranja. O fechamento inverte isso: o laranja vira o chão e o marinho vira o botão.

A densidade é de campanha, não de aplicativo. Faixas altas, uma coluna de leitura por vez, cartões grandes com canto generoso. Profundidade vem da troca de tom (marinho, painel, branco, creme), não de sombra. Fotografia de pessoas fica no próprio cartão, ao lado do texto, nunca atrás do título.

**Key Characteristics:**

- Uma só família: Montserrat, do rótulo ao título.
- Laranja é a voz de ação. Amarelo só rotula coisa pequena sobre o marinho.
- Superfícies planas. O cartão se separa pela cor de fundo.
- Canto de cartão em 24px. Controle (botão, número, campo) fica mais fechado.
- Abaixo de 900px as grades viram uma coluna e o título grande desce para 36px.

## Colors

A paleta é um marinho de palco, dois cremes de papel, tinta quase preta e um laranja que não divide o palco com outro acento.

### Primary

- **Laranja de ação** (`colors.orange`): letreiro do topo, botão, selo, número de passo e ícone. É a única cor que pede clique.
- **Laranja queimado** (`colors.orange-dark`): hover do botão primário, rótulo de cargo na bio e mensagem de erro do formulário.

### Secondary

- **Amarelo de rótulo** (`colors.yellow`): "Templum apresenta", o kicker sobre marinho e a data da semana em destaque. Não colore botão nem faixa larga.

### Neutral

- **Marinho de palco** (`colors.navy`): cabeçalho, hero, imersão, semana em destaque, botão sobre o fechamento laranja e rodapé.
- **Marinho elevado** (`colors.navy-hover`): hover desse botão marinho.
- **Marinho de cartão** (`colors.panel`): cartão do ciclo e passo da imersão, um degrau mais claro que o palco.
- **Creme de papel** (`colors.cream`): texto sobre o marinho, chips, cartão de bio, barra de data do formulário e a faixa do mês.
- **Creme de fundo** (`colors.cream-ground`): fundo da página e da faixa de perguntas.
- **Branco de cartão** (`colors.white`): formulário, semanas comuns e texto do letreiro.
- **Tinta** (`colors.ink`): texto principal no papel.
- **Tinta suave** (`colors.ink-soft`): lead, legenda e resposta do FAQ.
- **Cinza de degradê** (`colors.muted`): ponta direita do título do hero.
- **Prata de legenda** (`colors.silver`): legenda sobre marinho e fato do cabeçalho.
- **Linha de tinta** (`colors.line`): divisória do FAQ.
- **Fio de creme** (`colors.hairline`): divisória do cabeçalho sobre o marinho.
- **Borda de campo** (`colors.field-border`): contorno do input e do select.

**The One Voice Rule.** Numa mesma faixa, o laranja ocupa o letreiro ou o botão, não os dois papéis de título. O amarelo não vira segundo botão.

## Typography

**Display Font:** Montserrat (com sans-serif)
**Body Font:** Montserrat (com sans-serif)
**Label/Mono Font:** Montserrat. Não há mono.

**Character:** Uma grotesca geométrica, em quatro pesos (400, 500, 600, 700). O título é pesado e curto. O rótulo é pequeno, caixa alta e com bastante espaço entre letras.

### Hierarchy

- **Display** (700, 60px, line-height 1): título do hero. O glifo é um degradê de branco (`colors.white`) para cinza (`colors.muted`). No celular, 36px com line-height 40px.
- **Headline** (700, 48px, line-height 1.05 na imersão e 1 no fechamento): título das duas faixas de decisão. No celular, 36px / 40px.
- **Title** (700, 36px, line-height 40px, largura máxima 680px): título de seção. A faixa do mês sobe para 40px / 44px.
- **Body** (400, 16px, line-height 24px): texto corrido. O lead sobe para 18px / 28px em tinta suave.
- **Label** (700, 13px, line-height 16px, letter-spacing 0.14em, caixa alta): letreiro "Mês da Qualidade". Outros rótulos usam 11px a 15px, tracking de 0.04em a 0.16em.

**The Single Family Rule.** Não entra uma segunda família para título, número ou botão. O contraste vem do peso, do tamanho e da caixa, não de uma serifada.

## Layout

A coluna útil tem no máximo 1120px, com 16px de respiro de cada lado (`min(1120px, calc(100% - 32px))`). Seção respira 96px na vertical. No hero, 72px. Abaixo de 900px, seção e fechamento caem para 64px e o hero para 48px.

O hero é duas colunas (texto, formulário), vão de 48px, alinhadas ao centro. A mesma lógica de duas colunas aparece no problema, na imersão e no "por que a Templum". A imersão reparte cinco passos e cinco resultados na horizontal. Bios ficam em duas colunas.

Abaixo de 900px essas grades viram uma coluna. O cabeçalho vira grade de dois por dois, com o nome do evento na largura inteira. A linha que liga os cinco passos some.

O ritmo vertical recorrente é 8, 16, 24, 32, 48 e 96px. O texto de seção não passa de cerca de 680px.

## Elevation & Depth

O sistema é plano. Nenhum cartão, campo ou faixa usa sombra. A profundidade é a troca de tom: palco marinho, cartão `#2A313C` por cima, papel creme, cartão branco por cima do creme. O botão, no hover, sobe 2px. Isso é estado, não um nível de elevação permanente.

### Named Rules

**The Flat-By-Default Rule.** Superfície em repouso não tem sombra. Se algo precisa se separar, muda o fundo. Sombra não entra para "dar acabamento".

## Shapes

O cartão de conteúdo (formulário, semana, passo, bio, pilar) fecha em 24px. Foto de bio e resultado da imersão fecham em 16px. Campo e barra de data fecham em 12px. O botão de inscrição do formulário fecha em 14px. Botão comum, número de passo e link de pular fecham em 8px. Selo, chip e o ponto do letreiro são pílula.

O traço é fino: 1px na divisória, 2px na linha laranja que liga os passos. Cantos não são retos e não passam de 24px, fora a pílula.

**The Soft Card Rule.** Conteúdo que se agrupa vira cartão de 24px. Controle de formulário e botão não herdam esse raio.

## Components

### Buttons

O botão comum é baixo e direto. O da inscrição é a exceção: mais alto, caixa alta, texto branco.

- **Shape:** cantos de 8px no botão comum. 14px e 52px de altura no botão de inscrição.
- **Primary:** fundo `colors.orange`, texto `colors.navy`, 16px, peso 600, padding 8px 12px.
- **Hover / Focus:** fundo `colors.orange-dark`, texto `colors.cream`, sobe 2px, em 700ms. Pressionado, escala 0.98. Foco visível: contorno 2px `colors.navy`, 2px para fora. Desabilitado: opacidade 0.7.
- **Reserve:** o mesmo laranja, texto branco, caixa alta, 15px, largura total, seta de 18px à direita.
- **Navy:** fundo `colors.navy`, texto `colors.cream`. Hover `colors.navy-hover`. Usado sobre a faixa laranja de fechamento. Caixa alta e tracking 0.04em nesse contexto.

### Chips

- **Style:** fundo `colors.cream`, texto `colors.ink`, pílula, 14px, padding 8px 12px. Lista temas (Processos, Indicadores, Execução, Melhoria contínua). Não é filtro.
- **State:** sem estado selecionado.

### Cards / Containers

- **Corner Style:** 24px.
- **Background:** branco sobre creme ou marinho. Creme quando o cartão senta no branco (bio, trio). Painel `#2A313C` quando o cartão senta no marinho (passo, ciclo).
- **Shadow Strategy:** nenhuma. Ver Elevation & Depth.
- **Border:** nenhuma no cartão. A semana em destaque troca o fundo para marinho em vez de ganhar borda.
- **Internal Padding:** 24px no cartão branco e na semana. 16px no passo, no resultado e na bio. 28px na semana em destaque.

### Inputs / Fields

- **Style:** fundo branco, texto `colors.ink`, borda 1px `colors.field-border`, raio 12px, altura mínima 46px, padding 10px 12px. Rótulo 14px, peso 600, 8px acima do campo.
- **Focus:** borda `colors.orange` e anel 2px `rgba(255, 89, 37, 0.35)`.
- **Error / Disabled:** a mensagem de erro é 14px, peso 600, cor `colors.orange-dark`. Não há estilo próprio de campo inválido nem de campo desabilitado.
- **Select:** igual ao input, com seta desenhada em CSS e padding direito de 32px.
- **Barra de data:** fundo `colors.cream`, texto `colors.ink`, 14px, peso 700, raio 12px, padding 8px 12px. Fica acima dos campos.
- **Gratuito:** 28px / 32px, peso 700, cor `colors.orange`. A linha de apoio é 14px em tinta suave.

### Navigation

O topo não é um menu. É uma barra de evento.

- Letreiro: fundo `colors.orange`, texto branco, 13px, peso 700, caixa alta, tracking 0.14em. Corre em 28s, linear, e para em `prefers-reduced-motion`.
- Faixa de fatos: fundo `colors.navy`, altura mínima 176px, padding vertical 48px. O nome do evento é branco, 22px, caixa alta. O kicker é amarelo, 11px. Os fatos são brancos, 18px, caixa alta, separados por `colors.hairline`.
- Não há item ativo nem hover de menu.

### Badge

Pílula laranja, texto marinho, 12px, peso 700, caixa alta, tracking 0.06em, padding 2px 8px. Marca a semana em destaque.

### Step number

Quadrado de 48px, raio 8px, fundo laranja, número marinho 18px, peso 700. Liga os cinco passos da imersão. No celular a linha some e o número fica à esquerda do texto.

### Founder card

Cartão creme, raio 24px, padding 16px. Foto 140×168px (112×136px no celular), raio 16px, corte pelo topo do rosto. Nome 20px / 28px. Cargo 14px, peso 600, `colors.orange-dark`. Bio 16px / 24px, tinta suave.

### FAQ

Lista sem cartão. Divisória `colors.line` em cima de cada pergunta e embaixo da última. Pergunta 16px, peso 600, padding 16px 0. O sinal é "+" fechado e "×" aberto. Resposta em tinta suave, largura máxima 680px.

### Motion

Entrada de bloco: sobe 64px, sai de um desfoque de 12px e chega em 800ms. Easing único: `cubic-bezier(0.32, 0.72, 0, 1)`. Com redução de movimento, a entrada, o botão e o letreiro ficam parados.

## Do's and Don'ts

### Do:

- **Do** usar Montserrat em todo texto de interface, pesos 400 a 700.
- **Do** reservar `colors.orange` para letreiro, botão, selo, número e ícone.
- **Do** usar `colors.yellow` só como rótulo pequeno sobre `colors.navy`.
- **Do** separar cartão de fundo pela cor, com raio `{rounded.card}` no conteúdo e `{rounded.control}` ou `{rounded.field}` no controle.
- **Do** manter o hero em marinho sólido, título à esquerda e formulário à direita.
- **Do** colocar foto de pessoa no cartão de bio, com o texto ao lado.

### Don't:

- **Don't** adicionar `box-shadow` em cartão, campo ou faixa.
- **Don't** criar um segundo botão colorido além do laranja e do marinho sobre laranja.
- **Don't** colocar título ou lead por cima de fotografia.
- **Don't** introduzir outra família tipográfica para título ou número.
- **Don't** inverter o wordmark do evento: "Mês da Qualidade" permanece branco sobre o marinho, e "Templum apresenta" permanece amarelo.
