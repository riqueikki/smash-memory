# Proposta de Atividade: Smash Memory 🎮

## 1. Identificação

- **Título do projeto:** Smash Memory — Jogo da Memória (Super Smash Bros)
- **Tecnologias:** HTML5, CSS3 e JavaScript (Vanilla JS, sem frameworks)
- **Arquivos do projeto:** `index.html`, `style.css`, `script.js`
- **Nível sugerido:** Ensino Fundamental II / Médio / Introdução à Lógica de Programação
- **Duração estimada:** 2 a 4 aulas (50 min cada)

## 2. Justificativa

Jogos da memória são recursos didáticos consolidados para o desenvolvimento de **atenção
concentrada**, **memória de curto prazo** e **reconhecimento de padrões**. Ao recriar essa
dinâmica em formato digital, a atividade também introduz conceitos fundamentais de lógica de
programação (estruturas condicionais, eventos, manipulação do DOM) de forma lúdica, aproveitando
o apelo de um tema já familiar aos estudantes: o universo de **Super Smash Bros**.

## 3. Objetivos

### Objetivo geral
Desenvolver, testar e compreender o funcionamento de um jogo da memória interativo construído
com HTML, CSS e JavaScript, relacionando conceitos de lógica computacional a uma experiência
lúdica e visualmente atrativa.

### Objetivos específicos
- Compreender a estrutura básica de um documento HTML e sua separação de responsabilidades
  (estrutura, estilo e comportamento).
- Aplicar conceitos de CSS como Grid Layout, transições e transformações 3D (flip de cartas).
- Manipular o DOM via JavaScript (criação dinâmica de elementos, eventos de clique).
- Implementar lógica de comparação de pares, contagem de jogadas e cronômetro.
- Estimular o raciocínio lógico-matemático por meio da repetição e memorização de posições.

## 4. Descrição da Atividade

O jogo apresenta um tabuleiro de **16 cartas** (8 pares), representando os **8 lutadores
originais** do primeiro Super Smash Bros (Nintendo 64): **Mario, Donkey Kong (DK), Link, Samus,
Yoshi, Kirby, Fox e Pikachu**.

> 💡 As imagens dos personagens são sprites obtidos pelo autor do projeto em um site de
> referência de sprites (Sprite Resource) para fins educacionais e não comerciais. Os direitos
> de imagem pertencem à Nintendo; recomenda-se manter o uso restrito a fins didáticos.

### Mecânica do jogo
1. O jogador clica em duas cartas por vez.
2. Se os personagens coincidirem, as cartas permanecem viradas (marcadas como "encontradas").
3. Se não coincidirem, as cartas voltam a se esconder após um breve intervalo.
4. O jogo contabiliza **tempo decorrido** e **número de jogadas**.
5. Ao encontrar todos os 8 pares, uma tela de vitória é exibida com o resumo da partida.

## 5. Estrutura do Projeto

```
smash-memory/
├── index.html      → Estrutura da página e do tabuleiro
├── style.css        → Estilização visual (tema Smash Bros, animações de flip)
├── script.js         → Lógica do jogo (embaralhar, comparar, cronômetro, HUD)
├── assets/           → Pasta reservada para recursos adicionais (ícones, sons, etc.)
└── PROPOSTA.md       → Este documento
```

## 6. Competências trabalhadas (referência BNCC / raciocínio computacional)

| Competência                         | Como é trabalhada na atividade                          |
|--------------------------------------|-----------------------------------------------------------|
| Pensamento lógico e algorítmico      | Lógica condicional para comparação de pares               |
| Reconhecimento de padrões            | Localização espacial e memorização das cartas             |
| Letramento digital                   | Contato direto com HTML, CSS e JavaScript                 |
| Autonomia e resolução de problemas   | Depuração e testes do próprio código                      |
| Cultura digital e ludicidade         | Uso de um tema de jogo eletrônico como motivador           |

## 7. Possibilidades de Extensão

- Adicionar **efeitos sonoros** ao acertar/errar um par.
- Criar **níveis de dificuldade** (mais personagens, tabuleiro maior).
- Implementar um **ranking local** (localStorage) com os melhores tempos.
- Substituir os ícones por **desenhos originais dos próprios alunos**, autorais e sem uso de IP
  de terceiros.
- Adaptar o tema para outros conteúdos didáticos (ex: memória de conceitos de Pedagogia, LDB,
  Redes de Computadores), reaproveitando a mesma estrutura de código.

## 8. Avaliação sugerida

- Participação na construção/modificação do código (individual ou em dupla).
- Compreensão demonstrada sobre o funcionamento da lógica de comparação de cartas.
- Capacidade de propor pelo menos uma melhoria funcional ao jogo (ver seção 7).

---
*Documento gerado como parte da proposta pedagógica do projeto Smash Memory.*
