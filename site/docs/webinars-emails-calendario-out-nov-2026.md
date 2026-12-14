# Lives ISO 9001:2026 (out–nov/2026) · e-mails e tags

Calendário oficial (quartas, 16h BRT):

| Data | Tema | LP | Tag Mailchimp (`evento`) |
|------|------|-----|--------------------------|
| 14/10 | Foco no Cliente, Política e Objetivos **(Parte 2)** | `/webinar-foco-cliente-politica-objetivos-iso9001/` | `webinar-foco-cliente-1410` |
| 21/10 | Requisitos para Produtos e Serviços | `/webinar-requisitos-produtos-servicos-iso9001/` | `webinar-requisitos-produtos-2110` |
| 28/10 | Controle de Qualidade | `/webinar-controle-qualidade-iso9001/` | `webinar-controle-qualidade-2810` |
| 03 a 05/11 | Mês da Qualidade (imersão, 16h). Substitui a live de Compras de 04/11 | `/mes-da-qualidade-2026-v2/` | `mês da qualidade` |

## HTML na raiz do repo `site-templum`

Arquivos `email-*` são importados no Mailchimp/Make. Nomes com `07-10` no foco foram **atualizados para a Parte 2 (14/10)**; cópias com sufixo de data também existem.

### Foco Parte 2 (14/10)

- `email-lembrete-foco-cliente-07-10.html` (lembrete véspera)
- `email-lembrete-foco-cliente-14-10.html` (cópia)
- `email-nao-inscritos-foco-cliente-07-10.html` / `email-nao-inscritos-foco-cliente-14-10.html`
- `email-15min-foco-cliente-07-10.html` / `email-15min-foco-cliente-14-10.html`
- `email-pos-live-foco-cliente-07-10.html` (pós Parte 1 → CTA Parte 2)
- `email-pos-live-foco-cliente-14-10.html` (pós Parte 2 → CTA requisitos 21/10)

### Requisitos (21/10)

- `email-lembrete-requisitos-produtos-21-10.html`
- `email-nao-inscritos-requisitos-produtos-21-10.html`
- `email-15min-requisitos-produtos-21-10.html`
- `email-pos-live-requisitos-produtos-21-10.html` (próxima: CQ 28/10)

### Controle de qualidade (28/10)

- `email-lembrete-controle-qualidade-28-10.html`
- `email-nao-inscritos-controle-qualidade-28-10.html`
- `email-15min-controle-qualidade-28-10.html`
- `email-pos-live-controle-qualidade-28-10.html` (próximo passo: Mês da Qualidade, 3 a 5/11)

Na live de 28/10 a Dani encerrou as quartas neste formato em 2026. O horário de 04/11, 16h, ficou com a imersão do Mês da Qualidade, não com a live de Compras.

### Compras (04/11): não disparar como próxima live

Os HTML abaixo foram escritos antes da live. Não usar como convite enquanto a imersão ocupar 3, 4 e 5/11 às 16h.

- `email-lembrete-compras-04-11.html`
- `email-nao-inscritos-compras-04-11.html`
- `email-15min-compras-04-11.html`

### Pós-live com CTA desatualizado (série anterior)

- `email-pos-live-controle-documentos-30-09.html` → próxima **14/10 Parte 2**

## Blog

- Card: `src/data/webinars.js` + `/assets/webinars/{slug}.webp`
- YouTube: `youtube-lives/*/youtube.txt` e `descricao-studio.txt`

## Mailchimp

Criar tags com os valores da coluna `evento` antes de disparar automações novas.
