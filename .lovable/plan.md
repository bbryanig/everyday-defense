# Deixar os 3 itens da imagem 100% iguais ao app

## O que já está incluso (verificado)
- **Kickboxing Drill Cards**: cada atividade já mostra o objetivo, a preparação, as dicas de coaching, o nível e a categoria.
- **Kickboxing Activity Library**: a biblioteca já tem as categorias Punches, Kicks, Kick Combinations, Defense, Footwork, Bag Work e Conditioning.
- **Complete Kids Class Plan**: o modelo de 60 minutos já existe, mas tem diferenças em relação à imagem:
  - Os nomes das fases são "Warm-Up" e "Striking", enquanto a imagem mostra "Warm-Up & Skipping" e "Striking Combinations".
  - Os tempos são 8/10/12/14/10/6 minutos, enquanto a imagem mostra 10/10/10/15/10/5.

## Ajuste proposto (somente no modelo de aulas)
- Renomear as fases em todos os modelos: **Warm-Up & Skipping** e **Striking Combinations**.
- Mudar o modelo de 60 minutos para os tempos da imagem: 0–10 Warm-Up & Skipping, 10–20 Footwork, 20–30 Striking Combinations, 30–45 Pad Work, 45–55 Conditioning, 55–60 Cool-Down.
- Trocar as dicas para seguir os pontos da imagem:
  - **Warm-Up & Skipping**: light jog and dynamic stretches, skipping (basic and varied footwork), mobility and posture.
  - **Footwork**: stance and balance; forward, backward and lateral movement; pivoting and angle changes; fun footwork drills and games.
  - **Striking Combinations**: review basic punches, kicks and knees, but **sem joelhadas**, por causa da regra de Kickboxing apenas. Também: simple combinations like jab-cross-kick, focus on technique, control and form, and shadowboxing.
  - **Pad Work**: partner up with a coach or assistants; practice combinations on pads; build timing, accuracy and power (age-appropriate); encouragement and positive feedback.
  - **Conditioning**: bodyweight exercises (squats, push-ups, sit-ups), core and balance drills, short high-energy intervals, keep it fun with challenges.
  - **Cool-Down**: light stretching, deep breathing, quick recap and positive feedback, bow out (respect and thanks).
- Os modelos de 45 e 90 minutos mantêm os tempos atuais e passam a usar os novos nomes de fase.

## Detalhes técnicos
- Editar `src/data/class-templates.json` e `TEMPLATE_PHASES` em `src/lib/class-templates.ts`.
- Atualizar o teste para checar os tempos 10/10/10/15/10/5 do modelo de 60 minutos.
