# Destacar o Bonus Resources na página inicial da área de membros

## O que muda
Logo abaixo dos cartões do 12 semanas e do 4 semanas, entra um cartão largo chamado **"Bonus Resources: Extra Tools for Better Sessions"**. Ele tem:
- a foto do cartão de técnica do Jab;
- o texto "Printable technique cards (jab, cross, hook, front kick, roundhouse), weekly training planners and coaching checklists.";
- um botão "Open Bonus Resources", que leva direto à página de recursos.

O cartão usa as cores do Custom App e aparece para qualquer compra aprovada, como os outros bônus. A página de vendas pública não muda.

## Detalhes técnicos
- Edição apenas em `src/routes/app.index.tsx`: um `Link` para `/app/resources`, com a imagem `@/assets/card-jab.jpg` e as classes `bg-primary` e `text-primary-foreground`.
