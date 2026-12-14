# Levantada de mão Inbound: copys de e-mail e WhatsApp

Documento de trabalho para o SDR. Nada foi implementado: sem automação, sem etiqueta nova, sem disparo, sem template submetido à Meta.

Data de referência dos fatos: 19 de outubro de 2026.

## Campos que o Templum OS preenche

Os e-mails já enviados (Nova Era e Intervalo) usam `{contact_first_name}` no cumprimento: `Olá, {contact_first_name}.` Esse token preenche. O rodapé de descadastro desses envios é `https://templum.com.br/emails/descadastrar`. A assinatura desses envios é Equipe Templum.

`<< Nome >>`, `<< Empresa >>` e `<< SDR >>` não são tokens do Templum OS. Sairiam escritos assim no e-mail. `<< Empresa >>` também não corresponde a um campo usado nos e-mails já disparados. A copy não cita o nome da empresa do lead.

No WhatsApp, os templates aprovados da Templum usam `{{nome}}` depois de um texto fixo. O modelo que já passou na Meta é: `Olá, {{nome}}. Aqui é a Norma, da Templum.` A variável `{{nome}}` é o primeiro nome. A Meta recusa template que começa ou termina com variável, então a mensagem não abre com o nome solto.

## Padrão da Meta usado aqui

Cada WhatsApp é um bloco só, no formato dos templates de marketing já aprovados (`olivia_sdr.live_2010_A0_nome` e os da série da live de 20/10). Abertura fixa, um único `{{nome}}`, pedido no final em texto fixo. As três fases pedem nova proposta. Quem já tem certificado, na 9001 e na 14001, pede atualização da norma no lugar de uma proposta do zero.

## Para onde o e-mail leva

Todo botão abre `https://wa.me/5519993521270` com a frase já escrita: pedido de nova proposta, com o nome da norma. O número é o +55 19 99352-1270.

## Etiqueta para o fluxo

Sim, precisa de etiqueta nova. A etiqueta da norma que já está no card (ISO9001, ISO 9001, ISO27001, PBQP-H) não separa morno de quente, nem a fase, e o texto da etiqueta não é único. Um fluxo em cima só da etapa PROPOSTA pegaria também quem está em conversa viva.

Etiqueta de entrada, uma por vertical e fase, para o gatilho do fluxo: `LM-F1-27001`, `LM-F1-9001`, `LM-F1-FSSC`, `LM-F1-SASSMAQ`, `LM-F1-45001`, `LM-F1-14001`, `LM-F1-37001`, `LM-F1-PBQP`. Fase 1 é a base de 6 a 12 meses. Nas fases seguintes, trocar F1 por F2 (12 a 24 meses) ou F3 (mais de 24 meses). Card em pré-análise, reunião, proposta ou negociação não recebe etiqueta.

Etiqueta de envio, para o fluxo não repetir o toque: a mesma etiqueta mais o dia, por exemplo `LM-F1-27001-D0`. O ramo entra se tem a etiqueta de entrada e não tem a de envio. Quem responde ou pede para parar sai com `LM-PAROU`. Quem já tem `email-opt-out` não entra, no mesmo critério dos fluxos de e-mail já ativos.

Essas etiquetas ainda não foram criadas.

Uma vertical por vez. 30 leads novos por semana. E-mail e WhatsApp em dias diferentes. Resposta, pedido de parada ou agendamento tira a pessoa da régua no mesmo dia e devolve o card ao comercial. O SDR não negocia preço.

Fase 1 são perdidos de 6 a 12 meses. Fase 2, de 12 a 24 meses. Fase 3, com mais de 24 meses. Quem está numa fase não entra nas outras. Card aberto em pré-análise, reunião, proposta ou negociação fica com o comercial e não entra na régua. O HTML de cada e-mail fica abaixo de 2.000 caracteres, já com o link do WhatsApp preenchido.

## Fontes usadas na copy

- ISO/IEC 27701:2025, publicada em 14 de outubro de 2025, sistema de privacidade autônomo, integrável à ISO/IEC 27001. Fonte: ISO.
- ISO Survey 2024 (corte em 31 de dezembro de 2024, publicação em 2025). Brasil: ISO 9001, 18.536 (+5,3%); ISO 14001, 3.260 (-7,8%); ISO 45001, 1.670 (+16,3%); ISO/IEC 27001, 373 (+20,7%); ISO 37001, 186 (-4,1%). Mundo: ISO/IEC 27001, 96.709; ISO 14001, 676.232; ISO 45001, 542.527, construção como setor com mais certificados; ISO 22000, 59.521. O Survey depende do que os organismos enviam. Há ressalva pública de cobertura incompleta de China e de um acreditador alemão.
- ISO 9001:2026, publicada em 16 de setembro de 2026. Transição até 30 de setembro de 2029. Certificação inicial acreditada somente na versão 2026 a partir de 31 de março de 2028. Fonte: ISO/TC 176 e Global ACI-TECH-3-TR 2029-09-30.
- ISO 14001:2026, publicada em abril de 2026. Transição até 30 de abril de 2029. Certificação inicial acreditada somente na versão 2026 a partir de 31 de outubro de 2027. Clima, biodiversidade, recursos e cadeia. Fonte: Global ACI-TECH-3-TR 2029-04-30.
- FSSC 22000 Versão 7, publicada em 1º de maio de 2026. Auditoria V6 até 30 de abril de 2027. Upgrade V7 de 1º de maio de 2027 a 30 de abril de 2028. Certificado V6 fora do registro público depois de 30 de junho de 2028. Base: ISO 22000:2018, ISO 22002:2025, GFSI 2024. Fonte: Foundation FSSC.
- SASSMAQ 4.0, lançamento Abiquim em 11 de setembro de 2026. Cerca de 1.200 empresas homologadas. Revisão de quatro anos. ESG, segurança de processos, proteção empresarial, saúde e capacitação de motoristas, alinhamento à ISO 45001. Fonte: Abiquim. Prazo interno da copy: auditoria na 3ª ou na 4ª edição até 11 de março de 2027; a partir de 12 de março de 2027, só a 4ª; certificado da 3ª edição válido até o vencimento. Esse prazo está no guia da Templum em certificacaoiso.com.br, atualizado em 3 de outubro de 2026. Confirmar no manual da Abiquim antes do primeiro disparo de SASSMAQ.
- PBQP-H: SiAC pela Portaria 75, de 14 de janeiro de 2021, alterada pela Portaria 577, de 30 de março de 2021. Ciclo de 36 meses, avaliações em 12 e 24 meses, níveis A e B. A ISO 9001:2026 não alterou o referencial. Fonte: Ministério das Cidades.
- ISO 37001: edição 2016. Lei 12.846/2013.
- ISO 45001: edição 2018. A copy trata essa edição como a vigente.

## ISO/IEC 27001, com a 27701 como motivação

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-27001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: A 27701 mudou a conversa da 27001

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A ISO/IEC 27701:2025 foi publicada em 14 de outubro de 2025. Privacidade passou a ser um sistema de gestão próprio, e segue podendo andar junto com a ISO/IEC 27001.

No ISO Survey 2024, o Brasil tinha 373 certificados válidos de ISO/IEC 27001, alta de 20,7%. No mundo, 96.709.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1560 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A ISO/IEC 27701:2025 foi publicada em 14 de outubro de 2025. Privacidade passou a ser um sistema de gestão próprio, e segue podendo andar junto com a ISO/IEC 27001.<br><br>No ISO Survey 2024, o Brasil tinha 373 certificados válidos de ISO/IEC 27001, alta de 20,7%. No mundo, 96.709.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A segurança da informação ainda está no plano neste semestre?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Onde a 27001 trava na evidência

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

O que trava a 27001 na prática é evidência: controle do Anexo A, política que não vira rotina, e dado pessoal misturado com o sistema de segurança.

Quem compra segurança passou a perguntar também como a empresa trata dado pessoal. A 27701:2025 é a referência dessa pergunta.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1559 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>O que trava a 27001 na prática é evidência: controle do Anexo A, política que não vira rotina, e dado pessoal misturado com o sistema de segurança.<br><br>Quem compra segurança passou a perguntar também como a empresa trata dado pessoal. A 27701:2025 é a referência dessa pergunta.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A segurança da informação ainda está no plano neste semestre?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-27001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: A 27701 mudou a conversa da 27001

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A ISO/IEC 27701:2025 foi publicada em 14 de outubro de 2025. Privacidade passou a ser um sistema de gestão próprio, e segue podendo andar junto com a ISO/IEC 27001.

No ISO Survey 2024, o Brasil tinha 373 certificados válidos de ISO/IEC 27001, alta de 20,7%. No mundo, 96.709.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1538 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A ISO/IEC 27701:2025 foi publicada em 14 de outubro de 2025. Privacidade passou a ser um sistema de gestão próprio, e segue podendo andar junto com a ISO/IEC 27001.<br><br>No ISO Survey 2024, o Brasil tinha 373 certificados válidos de ISO/IEC 27001, alta de 20,7%. No mundo, 96.709.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A segurança da informação ainda está no plano neste semestre?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Onde a 27001 trava na evidência

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

O que trava a 27001 na prática é evidência: controle do Anexo A, política que não vira rotina, e dado pessoal misturado com o sistema de segurança.

Quem compra segurança passou a perguntar também como a empresa trata dado pessoal. A 27701:2025 é a referência dessa pergunta.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1537 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>O que trava a 27001 na prática é evidência: controle do Anexo A, política que não vira rotina, e dado pessoal misturado com o sistema de segurança.<br><br>Quem compra segurança passou a perguntar também como a empresa trata dado pessoal. A 27701:2025 é a referência dessa pergunta.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1246 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-27001`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: A 27701 mudou a conversa da 27001

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

No ISO Survey 2024, o Brasil tinha 373 certificados válidos de ISO/IEC 27001, alta de 20,7%. No mundo, 96.709.

A ISO/IEC 27701:2025 foi publicada em 14 de outubro de 2025. Privacidade passou a ser um sistema de gestão próprio, e segue podendo andar junto com a ISO/IEC 27001.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1531 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>No ISO Survey 2024, o Brasil tinha 373 certificados válidos de ISO/IEC 27001, alta de 20,7%. No mundo, 96.709.<br><br>A ISO/IEC 27701:2025 foi publicada em 14 de outubro de 2025. Privacidade passou a ser um sistema de gestão próprio, e segue podendo andar junto com a ISO/IEC 27001.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A segurança da informação ainda está no plano neste semestre?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Onde a 27001 trava na evidência

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

O que trava a 27001 na prática é evidência: controle do Anexo A, política que não vira rotina, e dado pessoal misturado com o sistema de segurança.

Quem compra segurança passou a perguntar também como a empresa trata dado pessoal. A 27701:2025 é a referência dessa pergunta.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1530 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>O que trava a 27001 na prática é evidência: controle do Anexo A, política que não vira rotina, e dado pessoal misturado com o sistema de segurança.<br><br>Quem compra segurança passou a perguntar também como a empresa trata dado pessoal. A 27701:2025 é a referência dessa pergunta.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: Segurança e privacidade na mesma mesa

Corpo (texto):

Olá, {contact_first_name}.

A 27001 que ficou para trás encontra um comprador mais exigente: segurança e privacidade na mesma conversa.

A ISO/IEC 27701:2025, de 14 de outubro de 2025, é o sistema de privacidade. Ela integra com a 27001 e também existe sozinha. O comercial separa o que é próximo passo e o que pode esperar.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1481 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>A 27001 que ficou para trás encontra um comprador mais exigente: segurança e privacidade na mesma conversa.<br><br>A ISO/IEC 27701:2025, de 14 de outubro de 2025, é o sistema de privacidade. Ela integra com a 27001 e também existe sozinha. O comercial separa o que é próximo passo e o que pode esperar.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A segurança da informação ainda está no plano neste semestre?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2027001.


## ISO 9001:2026

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-9001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: A ISO 9001:2026 já foi publicada

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A ISO 9001:2026 foi publicada em 16 de setembro de 2026. Quem tem certificado na versão 2015 tem até 30 de setembro de 2029 para concluir a transição.

A partir de 31 de março de 2028, a certificação inicial acreditada sai somente na versão 2026.

No fim de 2024, o Brasil tinha 18.536 certificados válidos de ISO 9001, alta de 5,3%, 10º lugar no mundo (ISO Survey 2024).

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1660 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A ISO 9001:2026 foi publicada em 16 de setembro de 2026. Quem tem certificado na versão 2015 tem até 30 de setembro de 2029 para concluir a transição.<br><br>A partir de 31 de março de 2028, a certificação inicial acreditada sai somente na versão 2026.<br><br>No fim de 2024, o Brasil tinha 18.536 certificados válidos de ISO 9001, alta de 5,3%, 10º lugar no mundo (ISO Survey 2024).<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A transição da ISO 9001:2026 já entrou no calendário?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Atualizar o SGQ sem recomeçar do zero

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A edição 2026 pede uma leitura mais clara de cultura da qualidade, comportamento ético, riscos e alinhamento com a estratégia.

Quem já tinha o sistema pesado em arquivo agora tem um segundo trabalho: atualizar sem recomeçar do zero.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1516 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A edição 2026 pede uma leitura mais clara de cultura da qualidade, comportamento ético, riscos e alinhamento com a estratégia.<br><br>Quem já tinha o sistema pesado em arquivo agora tem um segundo trabalho: atualizar sem recomeçar do zero.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A transição da ISO 9001:2026 já entrou no calendário?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1203 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-9001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: A ISO 9001:2026 já foi publicada

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A ISO 9001:2026 foi publicada em 16 de setembro de 2026. Quem tem certificado na versão 2015 tem até 30 de setembro de 2029 para concluir a transição.

A partir de 31 de março de 2028, a certificação inicial acreditada sai somente na versão 2026.

No fim de 2024, o Brasil tinha 18.536 certificados válidos de ISO 9001, alta de 5,3%, 10º lugar no mundo (ISO Survey 2024).

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1638 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A ISO 9001:2026 foi publicada em 16 de setembro de 2026. Quem tem certificado na versão 2015 tem até 30 de setembro de 2029 para concluir a transição.<br><br>A partir de 31 de março de 2028, a certificação inicial acreditada sai somente na versão 2026.<br><br>No fim de 2024, o Brasil tinha 18.536 certificados válidos de ISO 9001, alta de 5,3%, 10º lugar no mundo (ISO Survey 2024).<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A transição da ISO 9001:2026 já entrou no calendário?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Atualizar o SGQ sem recomeçar do zero

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A edição 2026 pede uma leitura mais clara de cultura da qualidade, comportamento ético, riscos e alinhamento com a estratégia.

Quem já tinha o sistema pesado em arquivo agora tem um segundo trabalho: atualizar sem recomeçar do zero.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1494 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A edição 2026 pede uma leitura mais clara de cultura da qualidade, comportamento ético, riscos e alinhamento com a estratégia.<br><br>Quem já tinha o sistema pesado em arquivo agora tem um segundo trabalho: atualizar sem recomeçar do zero.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1245 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1203 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-9001`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: A ISO 9001:2026 já foi publicada

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

No fim de 2024, o Brasil tinha 18.536 certificados válidos de ISO 9001, alta de 5,3%, 10º lugar no mundo (ISO Survey 2024).

A ISO 9001:2026 foi publicada em 16 de setembro de 2026. Quem tem certificado na versão 2015 tem até 30 de setembro de 2029 para concluir a transição.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1529 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>No fim de 2024, o Brasil tinha 18.536 certificados válidos de ISO 9001, alta de 5,3%, 10º lugar no mundo (ISO Survey 2024).<br><br>A ISO 9001:2026 foi publicada em 16 de setembro de 2026. Quem tem certificado na versão 2015 tem até 30 de setembro de 2029 para concluir a transição.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A transição da ISO 9001:2026 já entrou no calendário?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Atualizar o SGQ sem recomeçar do zero

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

A edição 2026 pede uma leitura mais clara de cultura da qualidade, comportamento ético, riscos e alinhamento com a estratégia.

Quem já tinha o sistema pesado em arquivo agora tem um segundo trabalho: atualizar sem recomeçar do zero.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1487 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>A edição 2026 pede uma leitura mais clara de cultura da qualidade, comportamento ético, riscos e alinhamento com a estratégia.<br><br>Quem já tinha o sistema pesado em arquivo agora tem um segundo trabalho: atualizar sem recomeçar do zero.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: Dois marcos da ISO 9001:2026

Corpo (texto):

Olá, {contact_first_name}.

Quem já é certificado na ISO 9001:2015 tem até 30 de setembro de 2029 para concluir a transição.

Quem ainda vai certificar encontra outro marco: a partir de 31 de março de 2028, a certificação inicial acreditada sai na versão 2026.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1416 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Quem já é certificado na ISO 9001:2015 tem até 30 de setembro de 2029 para concluir a transição.<br><br>Quem ainda vai certificar encontra outro marco: a partir de 31 de março de 2028, a certificação inicial acreditada sai na versão 2026.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A transição da ISO 9001:2026 já entrou no calendário?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1203 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%209001.


## FSSC 22000 Versão 7 e ISO 22000

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-FSSC`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: FSSC Versão 7: a auditoria na V6 tem data

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A FSSC publicou a Versão 7 em 1º de maio de 2026. A base continua a ISO 22000:2018, agora com a série ISO 22002:2025 de pré-requisitos e com o benchmarking GFSI de 2024.

Auditoria na Versão 6 pode ir até 30 de abril de 2027. O upgrade para a V7 ocorre de 1º de maio de 2027 a 30 de abril de 2028. Depois de 30 de junho de 2028, o certificado V6 sai do registro público.

No ISO Survey 2024 havia 59.521 certificados de ISO 22000 no mundo. O FSSC é o esquema que o comprador de alimento reconhece em cima dessa base.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1807 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A FSSC publicou a Versão 7 em 1º de maio de 2026. A base continua a ISO 22000:2018, agora com a série ISO 22002:2025 de pré-requisitos e com o benchmarking GFSI de 2024.<br><br>Auditoria na Versão 6 pode ir até 30 de abril de 2027. O upgrade para a V7 ocorre de 1º de maio de 2027 a 30 de abril de 2028. Depois de 30 de junho de 2028, o certificado V6 sai do registro público.<br><br>No ISO Survey 2024 havia 59.521 certificados de ISO 22000 no mundo. O FSSC é o esquema que o comprador de alimento reconhece em cima dessa base.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O cliente pede FSSC, ISO 22000, ou os dois?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Pré-requisito novo na fábrica

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

Pré-requisito, APPCC e rastreio continuam na fábrica. A Versão 7 reorganiza o pré-requisito: a ISO 22002-100:2025 vale para a cadeia, e a parte do setor entra por cima.

Quem está só na ISO 22000 e quem já tem FSSC olha o mesmo calendário. O cliente de alimento pergunta a versão.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1565 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>Pré-requisito, APPCC e rastreio continuam na fábrica. A Versão 7 reorganiza o pré-requisito: a ISO 22002-100:2025 vale para a cadeia, e a parte do setor entra por cima.<br><br>Quem está só na ISO 22000 e quem já tem FSSC olha o mesmo calendário. O cliente de alimento pergunta a versão.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

O cliente pede FSSC, ISO 22000, ou os dois?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1205 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-FSSC`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: FSSC Versão 7: a auditoria na V6 tem data

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A FSSC publicou a Versão 7 em 1º de maio de 2026. A base continua a ISO 22000:2018, agora com a série ISO 22002:2025 de pré-requisitos e com o benchmarking GFSI de 2024.

Auditoria na Versão 6 pode ir até 30 de abril de 2027. O upgrade para a V7 ocorre de 1º de maio de 2027 a 30 de abril de 2028. Depois de 30 de junho de 2028, o certificado V6 sai do registro público.

No ISO Survey 2024 havia 59.521 certificados de ISO 22000 no mundo. O FSSC é o esquema que o comprador de alimento reconhece em cima dessa base.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1785 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A FSSC publicou a Versão 7 em 1º de maio de 2026. A base continua a ISO 22000:2018, agora com a série ISO 22002:2025 de pré-requisitos e com o benchmarking GFSI de 2024.<br><br>Auditoria na Versão 6 pode ir até 30 de abril de 2027. O upgrade para a V7 ocorre de 1º de maio de 2027 a 30 de abril de 2028. Depois de 30 de junho de 2028, o certificado V6 sai do registro público.<br><br>No ISO Survey 2024 havia 59.521 certificados de ISO 22000 no mundo. O FSSC é o esquema que o comprador de alimento reconhece em cima dessa base.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O cliente pede FSSC, ISO 22000, ou os dois?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Pré-requisito novo na fábrica

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

Pré-requisito, APPCC e rastreio continuam na fábrica. A Versão 7 reorganiza o pré-requisito: a ISO 22002-100:2025 vale para a cadeia, e a parte do setor entra por cima.

Quem está só na ISO 22000 e quem já tem FSSC olha o mesmo calendário. O cliente de alimento pergunta a versão.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1543 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>Pré-requisito, APPCC e rastreio continuam na fábrica. A Versão 7 reorganiza o pré-requisito: a ISO 22002-100:2025 vale para a cadeia, e a parte do setor entra por cima.<br><br>Quem está só na ISO 22000 e quem já tem FSSC olha o mesmo calendário. O cliente de alimento pergunta a versão.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1247 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1205 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-FSSC`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: FSSC Versão 7: a auditoria na V6 tem data

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

No ISO Survey 2024 havia 59.521 certificados de ISO 22000 no mundo. O FSSC é o esquema que o comprador de alimento reconhece em cima dessa base.

A FSSC publicou a Versão 7 em 1º de maio de 2026. A base continua a ISO 22000:2018, agora com a série ISO 22002:2025 de pré-requisitos e com o benchmarking GFSI de 2024.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1571 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>No ISO Survey 2024 havia 59.521 certificados de ISO 22000 no mundo. O FSSC é o esquema que o comprador de alimento reconhece em cima dessa base.<br><br>A FSSC publicou a Versão 7 em 1º de maio de 2026. A base continua a ISO 22000:2018, agora com a série ISO 22002:2025 de pré-requisitos e com o benchmarking GFSI de 2024.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O cliente pede FSSC, ISO 22000, ou os dois?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Pré-requisito novo na fábrica

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

Pré-requisito, APPCC e rastreio continuam na fábrica. A Versão 7 reorganiza o pré-requisito: a ISO 22002-100:2025 vale para a cadeia, e a parte do setor entra por cima.

Quem está só na ISO 22000 e quem já tem FSSC olha o mesmo calendário. O cliente de alimento pergunta a versão.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1536 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>Pré-requisito, APPCC e rastreio continuam na fábrica. A Versão 7 reorganiza o pré-requisito: a ISO 22002-100:2025 vale para a cadeia, e a parte do setor entra por cima.<br><br>Quem está só na ISO 22000 e quem já tem FSSC olha o mesmo calendário. O cliente de alimento pergunta a versão.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: O calendário da FSSC Versão 7

Corpo (texto):

Olá, {contact_first_name}.

A janela é objetiva. Auditoria na FSSC Versão 6 até 30 de abril de 2027. Upgrade da Versão 7 entre 1º de maio de 2027 e 30 de abril de 2028.

Depois de 30 de junho de 2028, o certificado da Versão 6 deixa o registro público da FSSC.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1418 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>A janela é objetiva. Auditoria na FSSC Versão 6 até 30 de abril de 2027. Upgrade da Versão 7 entre 1º de maio de 2027 e 30 de abril de 2028.<br><br>Depois de 30 de junho de 2028, o certificado da Versão 6 deixa o registro público da FSSC.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

O cliente pede FSSC, ISO 22000, ou os dois?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1205 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20FSSC%2022000.


## SASSMAQ 4.0

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-SASSMAQ`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: SASSMAQ 4.0: a janela vai até março

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A Abiquim lançou o SASSMAQ 4.0 em 11 de setembro de 2026, depois de quatro anos de revisão. Cerca de 1.200 empresas homologadas usam o sistema.

A 4ª edição amplia ESG, segurança de processos e proteção empresarial, inclui saúde e capacitação de motoristas e alinha requisitos à ISO 45001.

Até 11 de março de 2027, a auditoria pode seguir a 3ª ou a 4ª edição. A partir de 12 de março de 2027, avaliação nova e manutenção seguem só a 4ª. Certificado da 3ª edição permanece válido até o vencimento.

O SASSMAQ é o padrão com que a indústria química homologa o transportador. A 4ª edição mudou o questionário, o contratante e o motorista entram juntos.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1942 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A Abiquim lançou o SASSMAQ 4.0 em 11 de setembro de 2026, depois de quatro anos de revisão. Cerca de 1.200 empresas homologadas usam o sistema.<br><br>A 4ª edição amplia ESG, segurança de processos e proteção empresarial, inclui saúde e capacitação de motoristas e alinha requisitos à ISO 45001.<br><br>Até 11 de março de 2027, a auditoria pode seguir a 3ª ou a 4ª edição. A partir de 12 de março de 2027, avaliação nova e manutenção seguem só a 4ª. Certificado da 3ª edição permanece válido até o vencimento.<br><br>O SASSMAQ é o padrão com que a indústria química homologa o transportador. A 4ª edição mudou o questionário, o contratante e o motorista entram juntos.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A próxima avaliação SASSMAQ cai antes ou depois de março de 2027?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Motorista, contratante e a 4ª edição

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

O manual novo pega a operação, a saúde do motorista e a responsabilidade de quem contrata o frete.

Quem deixa o ajuste para a véspera da avaliação repete a lógica da 3ª edição num sistema que já mudou.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1482 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>O manual novo pega a operação, a saúde do motorista e a responsabilidade de quem contrata o frete.<br><br>Quem deixa o ajuste para a véspera da avaliação repete a lógica da 3ª edição num sistema que já mudou.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A próxima avaliação SASSMAQ cai antes ou depois de março de 2027?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1200 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-SASSMAQ`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: SASSMAQ 4.0: a janela vai até março

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A Abiquim lançou o SASSMAQ 4.0 em 11 de setembro de 2026, depois de quatro anos de revisão. Cerca de 1.200 empresas homologadas usam o sistema.

A 4ª edição amplia ESG, segurança de processos e proteção empresarial, inclui saúde e capacitação de motoristas e alinha requisitos à ISO 45001.

Até 11 de março de 2027, a auditoria pode seguir a 3ª ou a 4ª edição. A partir de 12 de março de 2027, avaliação nova e manutenção seguem só a 4ª. Certificado da 3ª edição permanece válido até o vencimento.

O SASSMAQ é o padrão com que a indústria química homologa o transportador. A 4ª edição mudou o questionário, o contratante e o motorista entram juntos.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1920 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A Abiquim lançou o SASSMAQ 4.0 em 11 de setembro de 2026, depois de quatro anos de revisão. Cerca de 1.200 empresas homologadas usam o sistema.<br><br>A 4ª edição amplia ESG, segurança de processos e proteção empresarial, inclui saúde e capacitação de motoristas e alinha requisitos à ISO 45001.<br><br>Até 11 de março de 2027, a auditoria pode seguir a 3ª ou a 4ª edição. A partir de 12 de março de 2027, avaliação nova e manutenção seguem só a 4ª. Certificado da 3ª edição permanece válido até o vencimento.<br><br>O SASSMAQ é o padrão com que a indústria química homologa o transportador. A 4ª edição mudou o questionário, o contratante e o motorista entram juntos.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A próxima avaliação SASSMAQ cai antes ou depois de março de 2027?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Motorista, contratante e a 4ª edição

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

O manual novo pega a operação, a saúde do motorista e a responsabilidade de quem contrata o frete.

Quem deixa o ajuste para a véspera da avaliação repete a lógica da 3ª edição num sistema que já mudou.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1460 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>O manual novo pega a operação, a saúde do motorista e a responsabilidade de quem contrata o frete.<br><br>Quem deixa o ajuste para a véspera da avaliação repete a lógica da 3ª edição num sistema que já mudou.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1242 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1200 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-SASSMAQ`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: SASSMAQ 4.0: a janela vai até março

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

O SASSMAQ é o padrão com que a indústria química homologa o transportador. A 4ª edição mudou o questionário, o contratante e o motorista entram juntos.

A Abiquim lançou o SASSMAQ 4.0 em 11 de setembro de 2026, depois de quatro anos de revisão. Cerca de 1.200 empresas homologadas usam o sistema.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1547 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>O SASSMAQ é o padrão com que a indústria química homologa o transportador. A 4ª edição mudou o questionário, o contratante e o motorista entram juntos.<br><br>A Abiquim lançou o SASSMAQ 4.0 em 11 de setembro de 2026, depois de quatro anos de revisão. Cerca de 1.200 empresas homologadas usam o sistema.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A próxima avaliação SASSMAQ cai antes ou depois de março de 2027?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Motorista, contratante e a 4ª edição

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

O manual novo pega a operação, a saúde do motorista e a responsabilidade de quem contrata o frete.

Quem deixa o ajuste para a véspera da avaliação repete a lógica da 3ª edição num sistema que já mudou.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1453 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>O manual novo pega a operação, a saúde do motorista e a responsabilidade de quem contrata o frete.<br><br>Quem deixa o ajuste para a véspera da avaliação repete a lógica da 3ª edição num sistema que já mudou.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: Março de 2027 no SASSMAQ

Corpo (texto):

Olá, {contact_first_name}.

Até 11 de março de 2027 a auditoria ainda pode usar a 3ª ou a 4ª edição, em acordo com o certificador.

A partir de 12 de março de 2027, avaliação nova e manutenção seguem a 4ª edição. O certificado já emitido na 3ª edição segue válido até o vencimento.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1434 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Até 11 de março de 2027 a auditoria ainda pode usar a 3ª ou a 4ª edição, em acordo com o certificador.<br><br>A partir de 12 de março de 2027, avaliação nova e manutenção seguem a 4ª edição. O certificado já emitido na 3ª edição segue válido até o vencimento.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A próxima avaliação SASSMAQ cai antes ou depois de março de 2027?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1200 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20SASSMAQ.


## ISO 45001

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-45001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: 1.670 certificados de ISO 45001 no Brasil

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A edição em vigor da ISO 45001 é a de 2018. O movimento do mercado está no volume de certificados, com a mesma norma.

No ISO Survey 2024, o Brasil tinha 1.670 certificados de ISO 45001, alta de 16,3%. No mundo, 542.527. O setor com mais certificados no mundo é a construção.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1559 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A edição em vigor da ISO 45001 é a de 2018. O movimento do mercado está no volume de certificados, com a mesma norma.<br><br>No ISO Survey 2024, o Brasil tinha 1.670 certificados de ISO 45001, alta de 16,3%. No mundo, 542.527. O setor com mais certificados no mundo é a construção.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Saúde e segurança ainda é prioridade de gestão, além do SESMT?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: O acidente que a planilha não segura

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

O certificado avança. Acidente, terceiro e treinamento continuam dependendo de planilha e de uma pessoa que sabe onde está o documento.

A auditoria pede evidência de jornada, integração e ação. A obra e a planta pedem isso no dia, não na véspera.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1531 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>O certificado avança. Acidente, terceiro e treinamento continuam dependendo de planilha e de uma pessoa que sabe onde está o documento.<br><br>A auditoria pede evidência de jornada, integração e ação. A obra e a planta pedem isso no dia, não na véspera.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

Saúde e segurança ainda é prioridade de gestão, além do SESMT?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-45001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: 1.670 certificados de ISO 45001 no Brasil

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A edição em vigor da ISO 45001 é a de 2018. O movimento do mercado está no volume de certificados, com a mesma norma.

No ISO Survey 2024, o Brasil tinha 1.670 certificados de ISO 45001, alta de 16,3%. No mundo, 542.527. O setor com mais certificados no mundo é a construção.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1537 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A edição em vigor da ISO 45001 é a de 2018. O movimento do mercado está no volume de certificados, com a mesma norma.<br><br>No ISO Survey 2024, o Brasil tinha 1.670 certificados de ISO 45001, alta de 16,3%. No mundo, 542.527. O setor com mais certificados no mundo é a construção.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Saúde e segurança ainda é prioridade de gestão, além do SESMT?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: O acidente que a planilha não segura

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

O certificado avança. Acidente, terceiro e treinamento continuam dependendo de planilha e de uma pessoa que sabe onde está o documento.

A auditoria pede evidência de jornada, integração e ação. A obra e a planta pedem isso no dia, não na véspera.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1509 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>O certificado avança. Acidente, terceiro e treinamento continuam dependendo de planilha e de uma pessoa que sabe onde está o documento.<br><br>A auditoria pede evidência de jornada, integração e ação. A obra e a planta pedem isso no dia, não na véspera.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1246 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-45001`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: 1.670 certificados de ISO 45001 no Brasil

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

No ISO Survey 2024, o Brasil tinha 1.670 certificados de ISO 45001, alta de 16,3%. No mundo, 542.527. O setor com mais certificados no mundo é a construção.

A edição em vigor da ISO 45001 é a de 2018. O movimento do mercado está no volume de certificados, com a mesma norma.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1530 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>No ISO Survey 2024, o Brasil tinha 1.670 certificados de ISO 45001, alta de 16,3%. No mundo, 542.527. O setor com mais certificados no mundo é a construção.<br><br>A edição em vigor da ISO 45001 é a de 2018. O movimento do mercado está no volume de certificados, com a mesma norma.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Saúde e segurança ainda é prioridade de gestão, além do SESMT?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: O acidente que a planilha não segura

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

O certificado avança. Acidente, terceiro e treinamento continuam dependendo de planilha e de uma pessoa que sabe onde está o documento.

A auditoria pede evidência de jornada, integração e ação. A obra e a planta pedem isso no dia, não na véspera.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1502 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>O certificado avança. Acidente, terceiro e treinamento continuam dependendo de planilha e de uma pessoa que sabe onde está o documento.<br><br>A auditoria pede evidência de jornada, integração e ação. A obra e a planta pedem isso no dia, não na véspera.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: 45001 entre uma auditoria e a outra

Corpo (texto):

Olá, {contact_first_name}.

O Brasil somou 16,3% de certificados de ISO 45001 em 2024, e chegou a 1.670. A edição cobrada na auditoria continua a de 2018.

O ganho está em sustentar treinamento, terceiro e investigação no sistema, no intervalo entre uma auditoria e a outra.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1431 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>O Brasil somou 16,3% de certificados de ISO 45001 em 2024, e chegou a 1.670. A edição cobrada na auditoria continua a de 2018.<br><br>O ganho está em sustentar treinamento, terceiro e investigação no sistema, no intervalo entre uma auditoria e a outra.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

Saúde e segurança ainda é prioridade de gestão, além do SESMT?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2045001.


## ISO 14001:2026

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-14001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: A ISO 14001:2026 e o prazo de 2029

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A ISO 14001:2026 foi publicada em abril de 2026. A transição vai até 30 de abril de 2029.

A partir de 31 de outubro de 2027, a certificação inicial acreditada sai somente na versão 2026. O texto reforça clima, biodiversidade, uso de recursos e a gestão na cadeia.

No ISO Survey 2024, o Brasil tinha 3.260 certificados de ISO 14001, queda de 7,8%. No mundo, o total passou de 676 mil.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1675 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A ISO 14001:2026 foi publicada em abril de 2026. A transição vai até 30 de abril de 2029.<br><br>A partir de 31 de outubro de 2027, a certificação inicial acreditada sai somente na versão 2026. O texto reforça clima, biodiversidade, uso de recursos e a gestão na cadeia.<br><br>No ISO Survey 2024, o Brasil tinha 3.260 certificados de ISO 14001, queda de 7,8%. No mundo, o total passou de 676 mil.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A gestão ambiental ainda está no radar?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Clima, cadeia e o aspecto que ficou no papel

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

Aspecto, impacto e requisito legal seguem no controle de uma área. O cliente já pergunta cadeia, clima e recurso.

A edição 2026 organiza essa pergunta. Quem espera a auditoria de manutenção para abrir o assunto chega atrasado no diagnóstico.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1526 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>Aspecto, impacto e requisito legal seguem no controle de uma área. O cliente já pergunta cadeia, clima e recurso.<br><br>A edição 2026 organiza essa pergunta. Quem espera a auditoria de manutenção para abrir o assunto chega atrasado no diagnóstico.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A gestão ambiental ainda está no radar?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-14001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: A ISO 14001:2026 e o prazo de 2029

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A ISO 14001:2026 foi publicada em abril de 2026. A transição vai até 30 de abril de 2029.

A partir de 31 de outubro de 2027, a certificação inicial acreditada sai somente na versão 2026. O texto reforça clima, biodiversidade, uso de recursos e a gestão na cadeia.

No ISO Survey 2024, o Brasil tinha 3.260 certificados de ISO 14001, queda de 7,8%. No mundo, o total passou de 676 mil.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1653 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A ISO 14001:2026 foi publicada em abril de 2026. A transição vai até 30 de abril de 2029.<br><br>A partir de 31 de outubro de 2027, a certificação inicial acreditada sai somente na versão 2026. O texto reforça clima, biodiversidade, uso de recursos e a gestão na cadeia.<br><br>No ISO Survey 2024, o Brasil tinha 3.260 certificados de ISO 14001, queda de 7,8%. No mundo, o total passou de 676 mil.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A gestão ambiental ainda está no radar?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Clima, cadeia e o aspecto que ficou no papel

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

Aspecto, impacto e requisito legal seguem no controle de uma área. O cliente já pergunta cadeia, clima e recurso.

A edição 2026 organiza essa pergunta. Quem espera a auditoria de manutenção para abrir o assunto chega atrasado no diagnóstico.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1504 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>Aspecto, impacto e requisito legal seguem no controle de uma área. O cliente já pergunta cadeia, clima e recurso.<br><br>A edição 2026 organiza essa pergunta. Quem espera a auditoria de manutenção para abrir o assunto chega atrasado no diagnóstico.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1246 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-14001`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: A ISO 14001:2026 e o prazo de 2029

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

No ISO Survey 2024, o Brasil tinha 3.260 certificados de ISO 14001, queda de 7,8%. No mundo, o total passou de 676 mil.

A ISO 14001:2026 foi publicada em abril de 2026. A transição vai até 30 de abril de 2029.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1465 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>No ISO Survey 2024, o Brasil tinha 3.260 certificados de ISO 14001, queda de 7,8%. No mundo, o total passou de 676 mil.<br><br>A ISO 14001:2026 foi publicada em abril de 2026. A transição vai até 30 de abril de 2029.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

A gestão ambiental ainda está no radar?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: Clima, cadeia e o aspecto que ficou no papel

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

Aspecto, impacto e requisito legal seguem no controle de uma área. O cliente já pergunta cadeia, clima e recurso.

A edição 2026 organiza essa pergunta. Quem espera a auditoria de manutenção para abrir o assunto chega atrasado no diagnóstico.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1497 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>Aspecto, impacto e requisito legal seguem no controle de uma área. O cliente já pergunta cadeia, clima e recurso.<br><br>A edição 2026 organiza essa pergunta. Quem espera a auditoria de manutenção para abrir o assunto chega atrasado no diagnóstico.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: Dois marcos da ISO 14001:2026

Corpo (texto):

Olá, {contact_first_name}.

Quem já tem ISO 14001:2015 tem até 30 de abril de 2029 para concluir a transição.

Quem ainda vai certificar encontra o outro marco: a partir de 31 de outubro de 2027, a certificação inicial acreditada sai na versão 2026.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1406 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Quem já tem ISO 14001:2015 tem até 30 de abril de 2029 para concluir a transição.<br><br>Quem ainda vai certificar encontra o outro marco: a partir de 31 de outubro de 2027, a certificação inicial acreditada sai na versão 2026.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

A gestão ambiental ainda está no radar?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2014001.


## ISO 37001

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-37001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: Integridade: a lei ficou, o certificado encolheu

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

A ISO 37001 em vigor é a edição de 2016. A Lei 12.846/2013 segue exigindo programa de integridade, inclusive pelo ato de terceiro.

No ISO Survey 2024, o Brasil tinha 186 certificados de ISO 37001, queda de 4,1%.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1496 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>A ISO 37001 em vigor é a edição de 2016. A Lei 12.846/2013 segue exigindo programa de integridade, inclusive pelo ato de terceiro.<br><br>No ISO Survey 2024, o Brasil tinha 186 certificados de ISO 37001, queda de 4,1%.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O programa de integridade ainda é tema da diretoria?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: O terceiro que o programa não alcança

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

Due diligence, brinde, conflito de interesses e terceiro são o trecho em que o programa existe no código e some na auditoria.

O certificado nacional encolheu. A pergunta de cliente, licitação e sócio continua na mesa.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1502 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>Due diligence, brinde, conflito de interesses e terceiro são o trecho em que o programa existe no código e some na auditoria.<br><br>O certificado nacional encolheu. A pergunta de cliente, licitação e sócio continua na mesa.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

O programa de integridade ainda é tema da diretoria?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-37001`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: Integridade: a lei ficou, o certificado encolheu

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

A ISO 37001 em vigor é a edição de 2016. A Lei 12.846/2013 segue exigindo programa de integridade, inclusive pelo ato de terceiro.

No ISO Survey 2024, o Brasil tinha 186 certificados de ISO 37001, queda de 4,1%.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1474 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>A ISO 37001 em vigor é a edição de 2016. A Lei 12.846/2013 segue exigindo programa de integridade, inclusive pelo ato de terceiro.<br><br>No ISO Survey 2024, o Brasil tinha 186 certificados de ISO 37001, queda de 4,1%.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O programa de integridade ainda é tema da diretoria?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: O terceiro que o programa não alcança

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

Due diligence, brinde, conflito de interesses e terceiro são o trecho em que o programa existe no código e some na auditoria.

O certificado nacional encolheu. A pergunta de cliente, licitação e sócio continua na mesa.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1480 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>Due diligence, brinde, conflito de interesses e terceiro são o trecho em que o programa existe no código e some na auditoria.<br><br>O certificado nacional encolheu. A pergunta de cliente, licitação e sócio continua na mesa.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1246 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-37001`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: Integridade: a lei ficou, o certificado encolheu

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

No ISO Survey 2024, o Brasil tinha 186 certificados de ISO 37001, queda de 4,1%.

A ISO 37001 em vigor é a edição de 2016. A Lei 12.846/2013 segue exigindo programa de integridade, inclusive pelo ato de terceiro.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1467 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>No ISO Survey 2024, o Brasil tinha 186 certificados de ISO 37001, queda de 4,1%.<br><br>A ISO 37001 em vigor é a edição de 2016. A Lei 12.846/2013 segue exigindo programa de integridade, inclusive pelo ato de terceiro.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O programa de integridade ainda é tema da diretoria?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: O terceiro que o programa não alcança

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

Due diligence, brinde, conflito de interesses e terceiro são o trecho em que o programa existe no código e some na auditoria.

O certificado nacional encolheu. A pergunta de cliente, licitação e sócio continua na mesa.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1473 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>Due diligence, brinde, conflito de interesses e terceiro são o trecho em que o programa existe no código e some na auditoria.<br><br>O certificado nacional encolheu. A pergunta de cliente, licitação e sócio continua na mesa.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: Lei 12.846 e a ISO 37001

Corpo (texto):

Olá, {contact_first_name}.

A Lei 12.846/2013 continua valendo para quem contrata com o poder público e para quem responde por terceiro.

A ISO 37001:2016 é o sistema que organiza essa prova. Em 2024 o Brasil tinha 186 certificados, queda de 4,1% (ISO Survey).

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1417 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>A Lei 12.846/2013 continua valendo para quem contrata com o poder público e para quem responde por terceiro.<br><br>A ISO 37001:2016 é o sistema que organiza essa prova. Em 2024 o Brasil tinha 186 certificados, queda de 4,1% (ISO Survey).<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

O programa de integridade ainda é tema da diretoria?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1204 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20ISO%2037001.


## PBQP-H (SiAC)

### Fase 1. Perdidos de 6 a 12 meses

Etiqueta de entrada sugerida: `LM-F1-PBQP`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: O SiAC não mudou com a ISO 9001:2026

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

O SiAC segue a Portaria 75, de 14 de janeiro de 2021, alterada pela Portaria 577, de 30 de março de 2021. A publicação da ISO 9001:2026 não mudou o referencial do PBQP-H.

O ciclo do certificado é de 36 meses, com avaliações aos 12 e aos 24. Nível B é a porta de entrada. Nível A é o sistema completo.

A auditoria do SiAC olha a obra, não só o escritório. Evidência por empreendimento é o que separa nível de discurso e nível de canteiro.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1724 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>O SiAC segue a Portaria 75, de 14 de janeiro de 2021, alterada pela Portaria 577, de 30 de março de 2021. A publicação da ISO 9001:2026 não mudou o referencial do PBQP-H.<br><br>O ciclo do certificado é de 36 meses, com avaliações aos 12 e aos 24. Nível B é a porta de entrada. Nível A é o sistema completo.<br><br>A auditoria do SiAC olha a obra, não só o escritório. Evidência por empreendimento é o que separa nível de discurso e nível de canteiro.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[WHATSAPP 1 · D3 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O PBQP-H ainda está no plano, no nível que a obra exige?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D8 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: A evidência que a obra não espera

Corpo (texto):

Olá, {contact_first_name}.

Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.

Serviço controlado, material e documento por obra continuam atrasados em relação ao que o canteiro já executou.

Quem também tem ISO 9001 carrega um segundo relógio: a transição da versão 2026 até 30 de setembro de 2029. São sistemas diferentes. Os dois pedem evidência.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1549 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz cerca de dez meses que você falou com a Templum. O contexto da norma mudou desde então.<br><br>Serviço controlado, material e documento por obra continuam atrasados em relação ao que o canteiro já executou.<br><br>Quem também tem ISO 9001 carrega um segundo relógio: a transição da versão 2026 até 30 de setembro de 2029. São sistemas diferentes. Os dois pedem evidência.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[WHATSAPP 2 · D12 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

O PBQP-H ainda está no plano, no nível que a obra exige?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D18 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1199 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.


### Fase 2. Perdidos de 12 a 24 meses

Etiqueta de entrada sugerida: `LM-F2-PBQP`.

[E-MAIL 1 · D0 · fato]

Objetivo: Ancorar o fato da norma e pedir resposta.

Estágio da jornada: Consciente do problema

Assunto: O SiAC não mudou com a ISO 9001:2026

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

O SiAC segue a Portaria 75, de 14 de janeiro de 2021, alterada pela Portaria 577, de 30 de março de 2021. A publicação da ISO 9001:2026 não mudou o referencial do PBQP-H.

O ciclo do certificado é de 36 meses, com avaliações aos 12 e aos 24. Nível B é a porta de entrada. Nível A é o sistema completo.

A auditoria do SiAC olha a obra, não só o escritório. Evidência por empreendimento é o que separa nível de discurso e nível de canteiro.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1702 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>O SiAC segue a Portaria 75, de 14 de janeiro de 2021, alterada pela Portaria 577, de 30 de março de 2021. A publicação da ISO 9001:2026 não mudou o referencial do PBQP-H.<br><br>O ciclo do certificado é de 36 meses, com avaliações aos 12 e aos 24. Nível B é a porta de entrada. Nível A é o sistema completo.<br><br>A auditoria do SiAC olha a obra, não só o escritório. Evidência por empreendimento é o que separa nível de discurso e nível de canteiro.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O PBQP-H ainda está no plano, no nível que a obra exige?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D9 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: A evidência que a obra não espera

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.

Serviço controlado, material e documento por obra continuam atrasados em relação ao que o canteiro já executou.

Quem também tem ISO 9001 carrega um segundo relógio: a transição da versão 2026 até 30 de setembro de 2029. São sistemas diferentes. Os dois pedem evidência.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1527 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de um ano. O ponto de partida é o que essa norma exige hoje.<br><br>Serviço controlado, material e documento por obra continuam atrasados em relação ao que o canteiro já executou.<br><br>Quem também tem ISO 9001 carrega um segundo relógio: a transição da versão 2026 até 30 de setembro de 2029. São sistemas diferentes. Os dois pedem evidência.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[WHATSAPP 2 · D14 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D21 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Assunto: Proposta no WhatsApp

Corpo (texto):

Olá, {contact_first_name}.

Dá para o comercial montar uma nova proposta com o cenário de hoje.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1241 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Dá para o comercial montar uma nova proposta com o cenário de hoje.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[E-MAIL 4 · D28 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1199 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.


### Fase 3. Perdidos com mais de 24 meses

Etiqueta de entrada sugerida: `LM-F3-PBQP`.

[E-MAIL 1 · D0 · contexto]

Objetivo: Situar o mercado de hoje, sem citar proposta antiga.

Estágio da jornada: Consciente do problema

Assunto: O SiAC não mudou com a ISO 9001:2026

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

A auditoria do SiAC olha a obra, não só o escritório. Evidência por empreendimento é o que separa nível de discurso e nível de canteiro.

O SiAC segue a Portaria 75, de 14 de janeiro de 2021, alterada pela Portaria 577, de 30 de março de 2021. A publicação da ISO 9001:2026 não mudou o referencial do PBQP-H.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1558 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>A auditoria do SiAC olha a obra, não só o escritório. Evidência por empreendimento é o que separa nível de discurso e nível de canteiro.<br><br>O SiAC segue a Portaria 75, de 14 de janeiro de 2021, alterada pela Portaria 577, de 30 de março de 2021. A publicação da ISO 9001:2026 não mudou o referencial do PBQP-H.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[WHATSAPP 1 · D4 · pergunta]

Objetivo: Uma pergunta só, para saber se o tema voltou.

Estágio da jornada: Consciente do problema

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O PBQP-H ainda está no plano, no nível que a obra exige?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 2 · D10 · dor]

Objetivo: Nomear a dor operacional da vertical.

Estágio da jornada: Consciente do problema

Assunto: A evidência que a obra não espera

Corpo (texto):

Olá, {contact_first_name}.

Faz mais de dois anos. O ponto de partida é o mercado de hoje.

Serviço controlado, material e documento por obra continuam atrasados em relação ao que o canteiro já executou.

Quem também tem ISO 9001 carrega um segundo relógio: a transição da versão 2026 até 30 de setembro de 2029. São sistemas diferentes. Os dois pedem evidência.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1520 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Faz mais de dois anos. O ponto de partida é o mercado de hoje.<br><br>Serviço controlado, material e documento por obra continuam atrasados em relação ao que o canteiro já executou.<br><br>Quem também tem ISO 9001 carrega um segundo relógio: a transição da versão 2026 até 30 de setembro de 2029. São sistemas diferentes. Os dois pedem evidência.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[WHATSAPP 2 · D16 · sistema]

Objetivo: Mostrar a entrega atual no Templum OS e abrir a conversa.

Estágio da jornada: Consciente da solução

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

Na Templum, esse trabalho roda no Templum OS, com IA no documento e na evidência.

A nova proposta já considera esse modelo.

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 3 · D22 · prazo]

Objetivo: Colocar o prazo real na mesa e oferecer o comercial.

Estágio da jornada: Decisão

Assunto: SiAC e, se houver, a ISO 9001:2026

Corpo (texto):

Olá, {contact_first_name}.

O referencial do SiAC permanece o da Portaria 75/2021. Nível, ciclo de 36 meses e avaliação de obra seguem valendo.

Se a construtora também tem ISO 9001, a transição da versão 2026 corre até 30 de setembro de 2029, em paralelo ao SiAC.

O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.

Equipe Templum

Corpo (HTML, 1416 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>O referencial do SiAC permanece o da Portaria 75/2021. Nível, ciclo de 36 meses e avaliação de obra seguem valendo.<br><br>Se a construtora também tem ISO 9001, a transição da versão 2026 corre até 30 de setembro de 2029, em paralelo ao SiAC.<br><br>O próximo passo é uma nova proposta, com o que a norma pede hoje. O botão abre o WhatsApp da Templum.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

[WHATSAPP 3 · D28 · convite]

Objetivo: Agendar 20 minutos com o comercial.

Estágio da jornada: Decisão

Texto do template Meta (um bloco, começa com texto fixo):

Olá, {{nome}}. Aqui é a Norma, da Templum.

O comercial monta a nova proposta com o cenário de hoje.

O PBQP-H ainda está no plano, no nível que a obra exige?

Se fizer sentido, responda esta mensagem com: quero uma nova proposta.

Variável: {{nome}} = primeiro nome do contato. Não começa nem termina o template.

[E-MAIL 4 · D35 · encerra]

Objetivo: Encerrar a régua e deixar a porta aberta.

Estágio da jornada: Decisão

Assunto: Encerro por aqui

Corpo (texto):

Olá, {contact_first_name}.

Encerro esta sequência por aqui.

Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.

Equipe Templum

Corpo (HTML, 1199 caracteres):

```html
<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,sans-serif"><table width="100%"><tr><td align="center" style="padding:16px"><table width="600" style="max-width:600px;background:#fff"><tr><td style="background:#222831;padding:16px 24px;color:#fff;font-size:19px;font-weight:bold">Templum <span style="color:#FF5925">Consultoria</span></td></tr><tr><td style="padding:24px;color:#333;font-size:15px;line-height:22px">Olá, {contact_first_name}.<br><br>Encerro esta sequência por aqui.<br><br>Quando quiser uma proposta atualizada, ou uma nova, responda este e-mail ou chame no WhatsApp.</td></tr><tr><td align="center" style="padding:0 24px 24px"><a href="https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H" style="display:inline-block;background:#25D366;color:#fff;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:bold">Pedir nova proposta</a></td></tr><tr><td style="padding:14px 24px;background:#f8f8f8;text-align:center;font-size:11px;color:#999">Equipe Templum · <a href="https://templum.com.br/emails/descadastrar" style="color:#FF5925">Descadastrar</a></td></tr></table></td></tr></table></body></html>
```

CTA: Pedir nova proposta. O botão abre https://wa.me/5519993521270?text=Ol%C3%A1%2C%20quero%20uma%20nova%20proposta%20de%20PBQP-H.

