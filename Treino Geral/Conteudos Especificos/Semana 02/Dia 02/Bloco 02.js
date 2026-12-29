/* ========================================
   B2 — DESAFIOS CRIATIVOS | CWI
   ========================================
   Q1 — CAMPEONATO DE VIDEOGAME
   Dois jogadores disputaram várias partidas.
   Você recebe um array de resultados:
   [
     { jogador: "Ana", pontos: 150 },
     { jogador: "Rafa", pontos: 120 },
     { jogador: "Ana", pontos: 200 }
   ]
   Crie uma função que:
   - Some os pontos de cada jogador.
   - Identifique quem fez a maior pontuação total.
   - Se houver empate, retorne "Empate".
   - Retorne também a pontuação total de cada jogador.
   Retorno:
   {
     pontuacoes: { ... },
     vencedor: "..."
   }
*/

function resultadoCampeonato(partidas) {
  const pontuacoes = {};

  for (const partida of partidas) {
    const jogador = partida.jogador;

    if (pontuacoes[jogador] === undefined) {
      pontuacoes[jogador] = 0;
    }

    pontuacoes[jogador] += partida.pontos;
  }

  const maiorPontuacao = Math.max(...Object.values(pontuacoes));

  const vencedores = Object.keys(pontuacoes).filter(
    jogador => pontuacoes[jogador] === maiorPontuacao
  );

  const vencedor = vencedores.length > 1
    ? "Empate"
    : vencedores[0];

  return {
    pontuacoes,
    vencedor
  };
}

console.log(resultadoCampeonato([
  { jogador: "Ana", pontos: 150 },
  { jogador: "Rafa", pontos: 120 },
  { jogador: "Ana", pontos: 200 },
  { jogador: "Rafa", pontos: 180 }
]));
// {
//   pontuacoes: { Ana: 350, Rafa: 300 },
//   vencedor: "Ana"
// }

console.log(resultadoCampeonato([
  { jogador: "Ana", pontos: 100 },
  { jogador: "Rafa", pontos: 100 }
]));
// {
//   pontuacoes: { Ana: 100, Rafa: 100 },
//   vencedor: "Empate"
// }


/* ========================================
   Q2 — CONTROLE DE SENHA
   Um sistema recebe uma sequência de tentativas
   de senha de um usuário.
   Exemplo:
   ["1234", "abc", "senha99", "senha99"]
   A senha correta é "senha99".
   Crie uma função que:
   - Conte quantas tentativas foram realizadas.
   - Identifique se a senha correta foi encontrada.
   - Retorne a posição da primeira tentativa correta
     (começando em 1).
   - Se não encontrar a senha, a posição será -1.
   Retorne:
   {
     tentativas,
     encontrada,
     posicao
   }
   Atenção: pare de procurar assim que encontrar
   a senha correta.
*/

function verificarSenha(tentativas, senhaCorreta) {
  let quantidade = 0;
  let encontrada = false;
  let posicao = -1;

  for (let i = 0; i < tentativas.length; i++) {
    quantidade++;

    if (tentativas[i] === senhaCorreta) {
      encontrada = true;
      posicao = i + 1;
      break;
    }
  }

  return {
    tentativas: quantidade,
    encontrada,
    posicao
  };
}

console.log(verificarSenha(
  ["1234", "abc", "senha99", "senha99"],
  "senha99"
));
// {
//   tentativas: 3,
//   encontrada: true,
//   posicao: 3
// }

console.log(verificarSenha(
  ["1234", "abc", "0000"],
  "senha99"
));
// {
//   tentativas: 3,
//   encontrada: false,
//   posicao: -1
// }


/* ========================================
   Q3 — ORGANIZAÇÃO DE FILA
   Uma recepção possui uma fila de atendimento.
   Você recebe uma lista de pessoas:
   [
     { nome: "Ana", prioridade: false },
     { nome: "João", prioridade: true },
     { nome: "Maria", prioridade: false },
     { nome: "Carlos", prioridade: true }
   ]
   Crie uma função que:
   - Coloque primeiro todas as pessoas prioritárias.
   - Mantenha a ordem original entre pessoas
     prioritárias.
   - Depois coloque as demais pessoas,
     também mantendo a ordem original.
   - Não altere o array recebido.
   Retorne um novo array organizado.
*/

function organizarFila(pessoas) {
  const prioritarias = [];
  const normais = [];

  for (const pessoa of pessoas) {
    if (pessoa.prioridade === true) {
      prioritarias.push(pessoa);
    } else {
      normais.push(pessoa);
    }
  }

  return [...prioritarias, ...normais];
}

console.log(organizarFila([
  { nome: "Ana", prioridade: false },
  { nome: "João", prioridade: true },
  { nome: "Maria", prioridade: false },
  { nome: "Carlos", prioridade: true }
]));
// [
//   { nome: "João", prioridade: true },
//   { nome: "Carlos", prioridade: true },
//   { nome: "Ana", prioridade: false },
//   { nome: "Maria", prioridade: false }
// ]
