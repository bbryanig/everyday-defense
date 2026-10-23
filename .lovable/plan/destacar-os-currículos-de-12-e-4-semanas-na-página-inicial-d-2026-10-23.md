# Destacar os currículos de 12 e 4 semanas na página inicial da área de membros

## O que muda
Logo abaixo de "Welcome back, Coach!", aparecem dois cartões grandes, lado a lado, com as cores do Custom App:
- **12-Week Mastery Curriculum**
- **4-Week Fast-Track Curriculum**

O comportamento depende do que o cliente comprou:
- **Se ele já tem o currículo:** o cartão mostra "Your program" e abre direto o currículo.
- **Se ainda não tem:** o cartão mostra "Upgrade" e leva para a página de compra correspondente. O de 12 semanas vai para a oferta de 12 semanas, e o de 4 semanas vai para a oferta de 4 semanas.

A página de vendas pública (`/`) não será alterada.

## Detalhes técnicos
- Edição apenas em `src/routes/app.index.tsx`.
- A decisão de mostrar "Your program" ou "Upgrade" usa as flags `access.curriculum12` e `access.fasttrack4`.
- Os links vão para `/app/plan/mastery-12-week` e `/app/plan/fast-track-4-week`, ou para `/upsell-1` e `/downsell-1` quando o cliente não tem o currículo.
