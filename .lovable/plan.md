# Videoteca — Watch & Apply Drill Videos

Adicionar o bônus "Watch & Apply — Kickboxing Drill Videos" como uma nova página na área de membros, liberada para todo cliente com compra aprovada (igual aos outros bônus). Todo o conteúdo do app fica em inglês.

## O que o cliente vai ver
- Novo item no menu "Drill Videos".
- Quatro seções iguais ao card do bônus, cerca de 30 vídeos no total: **Front Kicks** (7), **Roundhouse Kicks** (7), **Punch-Kick Combos** (8), **Pad Work** (8).
- Os vídeos são buscados na internet (YouTube), um para cada técnica/drill descrito, e ligados às atividades parecidas da biblioteca.
- Cada vídeo: player embutido, título, preparação curta, 3 dicas "Apply on the mats" e link para atividades relacionadas da biblioteca.
- As cores seguem automaticamente o Custom App.

## Vídeos
- Tutoriais públicos de kickboxing do YouTube (para iniciantes/crianças, só Kickboxing — sem joelhadas, cotoveladas ou clinch), embutidos no player com privacidade reforçada. Sem geração de vídeo por IA (sem gasto extra de créditos).
- Cada vídeo é conferido antes (existe e permite ser embutido).
- São vídeos de terceiros; dá para trocar por gravações suas depois.

## Detalhes técnicos
- Arquivo de dados estático `src/data/videos.json` (id, categoria, youtubeId, título, setup, cues, atividades relacionadas).
- Página `src/routes/app.videos.tsx` com metadados próprios; link no menu em `src/routes/app.tsx`.
- Acesso usa a mesma regra de bônus (qualquer compra aprovada).
- Vídeos carregam só ao clicar na miniatura, para a página ficar rápida.
- Teste pequeno: todo vídeo tem id do YouTube válido e categoria entre as quatro.
