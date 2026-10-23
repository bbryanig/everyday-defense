# Ajustar os bônus "Practice Plans" e "Bonus Resources" para ficarem 100% iguais à descrição

## O que já existe (verificado)
- **Practice Plans**: 14 planos, mas todos com 45 ou 50 minutos e blocos genéricos (Warm-Up, Skill Play, Main Skill, Mini Challenge, Game Finisher). **Faltam** os modelos de 45, 60 e 90 minutos com as fases descritas.
- **Bonus Resources**: já tem 6 checklists de coaching e 3 planners (incluindo o Weekly Class Planner). **Faltam** os cartões de técnica imprimíveis (jab, cross, hook, front kick, roundhouse).

## O que será criado (todo o conteúdo em inglês)

### 1. Practice Plans: Ready-to-Use Class Templates
Uma nova seção no topo da página de planos, com 3 modelos para aulas infantis:
- **45-Minute Kids Session**
- **60-Minute Kids Session**
- **90-Minute Kids Session**

Cada modelo tem exatamente estas 6 fases, nesta ordem, com os minutos de cada uma:
Warm-Up, Footwork, Striking, Pad Work, Conditioning, Cool-Down.

Em cada fase aparecem o objetivo, 2 ou 3 atividades da biblioteca (com link para elas) e dicas para o professor. São só técnicas de Kickboxing, sempre em pads ou sacos, sem contato na cabeça. Cada modelo terá um botão para imprimir.

### 2. Bonus Resources: Printable Technique Cards
Um novo grupo "Technique Cards" com 5 cartões imprimíveis: **Jab, Cross, Hook, Front Kick, Roundhouse Kick**.
Cada cartão traz uma foto da técnica (com o mesmo estilo das outras: criança com shorts pretos e vermelhos e luvas), os passos, as dicas principais, os erros comuns e uma regra de segurança. Os cartões terão botão de imprimir e uma opção "Print all cards".

### Organização da página de recursos
Três grupos, na mesma ordem da descrição do bônus: Technique Cards, Weekly Training Planners e Coaching Checklists.

## Acesso
Os dois bônus continuam liberados para qualquer compra aprovada, usando a mesma regra que já existe. As cores do Custom App também serão aplicadas.

## Fora do escopo
- Os 14 planos atuais continuam como estão, abaixo dos novos modelos. Um deles se chama "Kick Combinations Introduction", mas o ID antigo dele é "clinch-knee-intro". O nome que aparece na tela está correto, por isso não vou mexer nele.

## Detalhes técnicos
- Novo `src/data/class-templates.json` (3 modelos, fases com `minutes`, `goal`, `activities[]`, `cues[]`), exibido em `app.plans.tsx` e com rota de detalhe `app.template.$templateId.tsx` com layout de impressão (`print:`).
- Novo tipo `card` em `src/data/resources.json` com `steps`, `cues`, `mistakes`, `safety`, `image`; renderização em `app.resources.tsx` e `app.resource.$resourceId.tsx`.
- 5 fotos geradas no modo rápido em `src/assets/card-*.jpg`.
- Testes: os minutos de cada modelo somam 45, 60 e 90; cada modelo tem as 6 fases na ordem; existem os 5 cartões; todas as atividades citadas existem.
