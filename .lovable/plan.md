# Plano: transformar o app The Training Method em Kickboxing

Toda a conversa comigo fica em português. Tudo o que aparece no app fica em inglês.

## O que encontrei
- O ZIP tem o app completo: página de vendas, área de membros, biblioteca, planos de aula, progresso, recompensas, acesso via Hotmart e testes.
- O conteúdo é todo de **Muay Thai**: são 338 atividades em 15 categorias (uma delas é "Knees", de joelhadas), e há cotoveladas, clinch e Thai pads.
- Cada atividade já tem uma foto exclusiva, mas todas as fotos mostram Muay Thai. Por isso não dá para aproveitar nenhuma delas numa versão Kickboxing.

## O que vou fazer
1. **Trazer o app para cá sem mudanças**: telas, regras de acesso (Basic com 170 atividades, Premium com todas), Hotmart e testes continuam iguais.
2. **Converter o texto para Kickboxing**: troco joelhadas, cotoveladas, clinch e Thai pads por chutes, combinações de soco e chute, mitts e kick pads. A categoria "Knees" passa a ser de chutes ("Kick Combinations"). Os IDs das atividades continuam os mesmos, para não perder favoritos nem progresso.
3. **Ajustar textos e imagens de destaque** da página de vendas e do painel que citam Muay Thai, para que mostrem Kickboxing.
4. **Gerar uma foto nova e exclusiva para cada uma das 338 atividades.** Cada foto é feita a partir do título, dos passos e do equipamento da própria atividade, no estilo da referência. Em todas as fotos as crianças usam shorts de kickboxing pretos e vermelhos, com detalhes esportivos em cor contrastante, e luvas de boxe. O modelo dos shorts, as poses e o lugar da academia variam de foto para foto. Nada de Muay Thai ou MMA. A foto aparece em destaque na tela de detalhe da atividade.
5. **Gerar em lotes**, no modo mais econômico. Confiro algumas fotos de cada lote e refaço só as que estiverem erradas.
6. **Checagem final**: confirmo que as 338 atividades têm foto, que nenhuma foto se repete, que todas abrem no celular e no computador, e que busca, filtros e detalhes continuam funcionando.

## Custo
São 338 fotos novas, então esta é a parte que mais gasta créditos. Dá para fazer em etapas: primeiro as 170 atividades Basic e depois as Premium.

## Detalhes técnicos
- Copio o código-fonte sem `.git` e sem `node_modules`, e as imagens existentes vão para o armazenamento de arquivos.
- O texto vem de `src/data/activities.json`, convertido por um script que eu reviso. As fotos ficam no mapa `activity-images.json`, que já existe; o código de exibição é reaproveitado.
- O mapeamento de imagens por técnica em `technique-image.ts` passa a usar termos de Kickboxing.
- As fotos são em 4:3 no modo "fast", salvas como arquivos de imagem.
