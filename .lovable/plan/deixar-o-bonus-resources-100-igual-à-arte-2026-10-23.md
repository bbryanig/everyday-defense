# Deixar o Bonus Resources 100% igual à arte

## O que já está igual
- Os 5 cartões de técnica (Jab, Cross, Hook, Front Kick, Roundhouse), cada um com foto, passos e dicas.
- Os checklists de coaching.
- Dá para imprimir os cartões ("Easy to print").

## O que ainda está diferente
1. **Weekly Training Planner**: hoje é uma lista de campos de texto, um por dia. Na arte, é uma **tabela** com os dias MON a SUN no topo e linhas por área de treino.
2. **Printable PDF files**: hoje só dá para imprimir pela página; a arte fala em arquivos PDF.
3. **Dicas dos cartões**: estão um pouco diferentes das frases curtas da arte.

## Ajustes propostos (conteúdo em inglês)
1. **Weekly Training Planner em tabela**, com o subtítulo "Consistency creates progress":
   - colunas MON, TUE, WED, THU, FRI, SAT e SUN;
   - linhas Technique, Pad Work, Conditioning, **Footwork**, Strength, Mobility e Notes. Na arte há uma linha "Clinch", mas troquei por "Footwork" por causa da regra de Kickboxing apenas;
   - as células são editáveis e salvam sozinhas;
   - tem botões de imprimir e de limpar a tabela, e um selo lateral "A stronger you every week".
   Este planner substitui o "Weekly Class Planner" atual, mantendo o mesmo ID.
2. **Botão "Download PDF"** nos cartões, no planner e nos checklists. Ele abre a janela de impressão já formatada para salvar como PDF, sem custo extra nem arquivos novos.
3. **Faixa de destaques** no topo da página de recursos: Printable PDF Files, Easy to Print, Practical and Clear, Supports Real Progress.
4. **Dicas dos cartões iguais às da arte**:
   - **Jab**: Keep your guard up; Extend from the shoulder; Snap back quickly; Maintain balance.
   - **Cross**: Pivot on supporting foot; Turn your hip over; Strike with the shin… Como isso na arte é erro de texto, vou usar "Extend through the target". Também: Return to stance.
   - **Hook**: Control the distance; Drive your hip forward; Strike with the knuckles; Keep your core tight.
   - **Front Kick**: Close the distance; Lift your knee; Push with the ball of the foot; Keep your hands up.
   - **Roundhouse**: Pivot on supporting foot; Turn your hip over; Strike with the shin; Return to stance.

## Detalhes técnicos
- `resources.json`: `weekly-class-planner` vira `type: "grid"` com `days[]` e `rows[]`. O estado fica salvo em localStorage, com a mesma chave `kmt_res_<id>`.
- Novo `GridPlannerView` em `app.resource.$resourceId.tsx`; estilos `print:` para retrato/paisagem.
- Atualizar o tipo em `src/lib/resources.ts` e o teste.
