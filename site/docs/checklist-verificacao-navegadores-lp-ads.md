# Checklist: LPs Ads em todos os navegadores

Uso antes de cutover Astro ou depois de deploy que mexa em `/ab-sn/*` ou `/ab/*`.
Marque cada célula: OK / FALHA / N/A. Uma FALHA bloqueia cutover.

## Páginas

| # | URL | Papel |
|---|-----|--------|
| 1 | https://templum.com.br/ab-sn/iso-27001/ | Ads (Astro) |
| 2 | https://templum.com.br/ab-sn/pbqp-h/ | Ads (Astro) |
| 3 | https://templum.com.br/ab-sn/iso-45001/ | Ads (Astro) |
| 4 | https://templum.com.br/ab/iso-9001-novembro-certificacao/ | Ads (Astro) |
| 5 | https://templum.com.br/ab-sn/iso-45001-astro/ | Redirect → Ads |
| 6 | https://templum.com.br/ab/iso-9001-novembro-certificacao-astro/ | Redirect → Ads |

Testar **1 e 2** sempre. Testar **3 e 4** antes de qualquer cutover. Previews **5 e 6** só na validação Astro.

## Matriz de navegadores

| Navegador | Desktop | Mobile / estreito |
|-----------|---------|-------------------|
| Chrome (Windows) | [ ] | [ ] DevTools 390×844 |
| Edge (Windows) | [ ] | [ ] DevTools 390×844 |
| Firefox (Windows) | [ ] | [ ] DevTools 390×844 |
| Safari (macOS) | [ ] | [ ] |
| Safari iOS (iPhone real) | N/A | [ ] |
| Chrome Android (aparelho real) | N/A | [ ] |
| Samsung Internet (se houver tráfego) | N/A | [ ] |

Mínimo obrigatório antes de cutover: Chrome + Edge + Firefox desktop, Safari iOS, Chrome Android.
Ideal: Safari macOS também.

## Como abrir (evitar falso positivo)

1. Janela anônima / privada (sem extensões: adblock, Tag Assistant, VPN).
2. Hard refresh uma vez (Ctrl+Shift+R / Cmd+Shift+R).
3. Sem zoom do navegador (100%).
4. Não julgar layout só pelo Clarity: o player distorce viewport e mascara números.

## Checklist visual (por página × navegador)

| Item | OK? | Nota |
|------|-----|------|
| Hero ocupa a largura certa (não coluna minúscula no canto) | [ ] | |
| Fonte Barlow / tipografia da LP (não Arial “nua”) | [ ] | |
| Imagem do hero carrega | [ ] | |
| Chips / badges no lugar (não soltos no fundo branco) | [ ] | |
| Blobs/gradientes da garantia no lugar (não manchas soltas) | [ ] | |
| Seção métricas (+8.000 / +1.5Mi / +3.3Bi) alinhada | [ ] | |
| Carrossel de depoimentos: setas e dots funcionam | [ ] | |
| FAQ abre/fecha | [ ] | |
| Sem scroll horizontal estranho no mobile | [ ] | |
| Botão fixo WhatsApp (mobile) visível e clicável | [ ] | |

## Checklist formulário e lead

| Item | OK? | Nota |
|------|-----|------|
| CTA “Fale com um especialista” abre o modal | [ ] | |
| Modal centralizado (não fora da tela) | [ ] | |
| Campos nome / telefone / e-mail / empresa / faturamento / cargo | [ ] | |
| Máscara e validação do telefone BR | [ ] | |
| Envio com e-mail `*@templum.com.br` **não** dispara Ads (modo teste) | [ ] | |
| Envio real de teste controlado → `/obrigado` da norma | [ ] | |
| Lead aparece no CRM (Orbit) com norma e UTMs | [ ] | |
| Link WhatsApp do form/rodapé gera `Código de atendimento` | [ ] | |

Obrigados esperados:

- ISO 27001 → `/consultoria/iso-27001-obrigado`
- PBQP-H → `/consultoria/pbqp-h-obrigado`
- ISO 45001 → `/consultoria/iso-45001-obrigado`
- ISO 9001 → `/consultoria/iso-9001-obrigado`

## Checklist tags (Tag Assistant / DevTools Network)

Abrir a LP com `?trk=1`, clicar um CTA (liga o boot), depois conferir.

| Tag | Esperado (Astro Ads) | OK? |
|-----|----------------------|-----|
| GTM-WC3P2SNP | presente | [ ] |
| AW-1065643610 (conta antiga 995-175-0345) | presente nas LPs com `adsContaAntiga` | [ ] |
| AW-17896226473 (conta 2026) | presente | [ ] |
| G-2BW8QTYLB5 e/ou G-FV41GWD427 | presente | [ ] |
| Meta Pixel (fbq / fbevents) | presente após boot | [ ] |
| Clarity | presente após boot | [ ] |
| CSS `/_astro/*.css` | HTTP 200 (não 404) | [ ] |
| Fonte `/fonts/barlow-*.woff2` | HTTP 200 | [ ] |

Todas as LPs Ads `/ab-sn/*` e `/ab/iso-9001-novembro-certificacao/` estão em Astro (`adsContaAntiga` + TrackingKit + LeadForm).

## Console (DevTools)

| Item | OK? | Nota |
|------|-----|------|
| Sem erro vermelho de CSS/fonte 404 | [ ] | |
| Sem `showModal is not a function` sem fallback | [ ] | Astro já tem fallback `open` |
| Sem loop infinito de script | [ ] | |

## Regressão rápida pós-deploy (2 min)

1. Abrir 27001 e PBQP no Chrome anônimo desktop.
2. Confirmar hero + CSS (não página “nua”).
3. Abrir modal do form.
4. Network: os 2 CSS `/_astro/` = 200.
5. Só então liberar tráfego / cutover.

## Registro do teste

| Data | Quem | Navegador | Página | Resultado | Link Clarity / print |
|------|------|-----------|--------|-----------|----------------------|
| 2026-12-02 | Auto (Playwright) | Chrome / Edge / Firefox / WebKit × desktop+mobile 390 | 9001, 45001, 27001, PBQP | 32/32 OK (Barlow, CSS, GTM, AW antiga+nova, form→obrigado, sem Framer) | cutover 9001 `2f97b62` |
| | | | | | |

## Causas prováveis se “parecer quebrada”

1. **Clarity player**: sessão mobile no canvas desktop, ou escala errada (parece coluna no canto).
2. **CSS 404 pós-deploy**: HTML novo com hash de CSS antigo (hard refresh; se persistir, redeploy com build fresco).
3. **Extensão / adblock**: bloqueia CSS ou fonte.
4. **Zoom ≠ 100%** no navegador do visitante.

Não confundir gravação Clarity com falha real: sempre reproduzir em janela anônima no navegador listado acima.
