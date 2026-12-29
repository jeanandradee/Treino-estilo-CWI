/* ========================================
   B1 — LÓGICA E SITUAÇÕES DIFERENTES
   ========================================
   Q1 — O CINEMA
   Um cinema possui uma sala com capacidade
   para 10 pessoas.
   Você recebe uma lista de solicitações:
   ["Ana", "João", "Carlos", "Maria", "Pedro",
    "Lucas", "Bia", "Rafa", "Lia", "Davi", "Nina"]
   Crie uma função que:
   - Aceite pessoas enquanto houver vagas.
   - Não permita que a mesma pessoa entre duas vezes.
   - Quando a sala estiver cheia, as próximas pessoas
     devem ficar de fora.
   - Retorne os nomes aceitos e os nomes recusados.
   Retorno:
   {
     dentro: [...],
     recusados: [...]
   }
*/

function organizarSala(pessoas) {
  let dentro = [];
  let recusados = [];

  for (let i = 0; i < pessoas.length; i++) {
    if (dentro.length < 10) {
      dentro.push(pessoas[i]);
    } else {
      recusados.push(pessoas[i]);
    }
  }

  return {
    dentro : `${dentro.length} pessoas`,
    recusados
  };
}

console.log(organizarSala([
  "Ana", "João", "Carlos", "Maria", "Pedro",
  "Lucas", "Bia", "Rafa", "Lia", "Davi", "Nina"
]));
// dentro: 10 pessoas
// recusados: ["Nina"]


/* ========================================
   Q2 — JOGO DE PAR OU ÍMPAR
   Dois jogadores escolhem números inteiros.
   Regras:
   - Some os dois números.
   - Se a soma for par, vence o jogador 1.
   - Se a soma for ímpar, vence o jogador 2.
   - Se algum valor não for um número válido,
     retorne "Jogada inválida".
   Retorne:
   {
     soma,
     vencedor
   }
*/

function jogar(jogador1, jogador2) {
  if (
    !Number.isInteger(jogador1) ||
    !Number.isInteger(jogador2)
  ) {
    return "Jogada inválida";
  }

  const soma = jogador1 + jogador2;
  const vencedor = soma % 2 === 0 ? "Jogador 1" : "Jogador 2";

  return {
    soma,
    vencedor
  };
}

console.log(jogar(4, 3));
// { soma: 7, vencedor: "Jogador 2" }

console.log(jogar(6, 2));
// { soma: 8, vencedor: "Jogador 1" }

console.log(jogar("abc", 2));
// "Jogada inválida"


/* ========================================
   Q3 — A MÁQUINA DE GARRINHAS
   Uma máquina possui três tipos de prêmio:
   - OURO: 100 pontos
   - PRATA: 50 pontos
   - BRONZE: 20 pontos
   Você recebe os prêmios conquistados por uma pessoa.
   Crie uma função que:
   - Calcule a pontuação total.
   - Conte quantos prêmios de cada tipo foram ganhos.
   - Ignore prêmios desconhecidos.
   Retorne:
   {
     pontos,
     ouro,
     prata,
     bronze
   }
*/

function calcularPremios(premios) {
  const ouro = premios.filter(p => p === "OURO").length;
  const prata = premios.filter(p => p === "PRATA").length;
  const bronze = premios.filter(p => p === "BRONZE").length;
  const pontos = ouro * 100 + prata * 50 + bronze * 20;

  return {
    pontos,
    ouro,
    prata,
    bronze
  };
}

console.log(calcularPremios([
  "OURO", "PRATA", "BRONZE", "OURO", "PRATA", "OURO"
]));
// {
//   pontos: 420,
//   ouro: 3,
//   prata: 2,
//   bronze: 1
// }