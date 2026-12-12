# Decisões canônicas — SisGestao (landing)

Titular: JOAO PAULO SANTANA MELO / CNPJ 67.668.082/0001-18 / sisgestao@outlook.com
Nome: SisGestão = sisgestao (repo) = sistemaegestao.com.br
Usuários: Brasil (Aracaju/SE e remoto)
Dados: nenhum (site marketing estático; lead via WhatsApp/e-mail fora do site)
Região canônica: N/A (estático na Vercel — edge CDN)
Transferência internacional: N/A para dado de produto; HTML/assets podem ser servidos via CDN global da Vercel
Carga: HIPÓTESE: tráfego marketing baixo (<1k visitas/mês)
SLO: N/A de API; site: disponibilidade do host Vercel
RPO/RTO: N/A (sem banco); restore = redeploy do Git
API / worker / DB / Redis / storage / vídeo / e-mail / APM: nenhum — só hospedagem estática Vercel
SPOF aceito: Vercel + domínio DNS
IA desenvolvimento: Cursor + Privacy Mode + PR humano
IA produto: não
WhatsApp / canal extra: fora do site (wa.me) — sem formulário com PII no site
DPO: N/A nesta versão (sem coleta estruturada no site)
Quem assina o aceite desta versão: FALTA DEFINIR
Domínio produto: https://www.sistemaegestao.com.br
Plantão: João Paulo
Topologia deste trimestre: Pausado (sem API/worker; só estático)
Teto infra/mês: HIPÓTESE: plano Vercel Hobby/Pro vigente — FALTA DEFINIR valor BRL
Alertas billing 50/80/100%: FALTA DEFINIR
