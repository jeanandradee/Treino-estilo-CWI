/* B1 — DESAFIOS CRIATIVOS | SEMANA DA SELETIVA
INSTRUÇÕES
- Implemente as quatro funções.
- Interprete todas as regras antes de começar.
- Preserve os formatos de retorno.
- Considere os casos especiais e possíveis testes ocultos.
- Não precisa utilizar métodos específicos: escolha a abordagem que fizer mais sentido.
Q1 — A BATALHA DOS DANÇARINOS
Dois dançarinos, Lucas e Pedro, entraram em uma competição de dança.
Cada um apresentou uma sequência de movimentos:
- ""GIRO"": 3 pontos.
- ""SALTO"": 2 pontos.
- ""DESLIZE"": 1 ponto.
REGRAS:
- Quando o dançarino realiza dois movimentos válidos diferentes consecutivamente, recebe 2 pontos extras pelo combo.
- Quando repete o mesmo movimento válido consecutivamente, perde 1 ponto.
- A pontuação nunca pode ficar negativa.
- Movimentos desconhecidos são ignorados e não interferem na comparação dos movimentos válidos consecutivos.
- Em caso de empate, o vencedor será ""Empate"".
RETORNO:
{
  pontosLucas: 0,
  pontosPedro: 0,
  vencedor: "Lucas"
}
*/

function decidirBatalha(lucas, pedro) {
  let pontosLucas = 0;
  let pontosPedro = 0;
  let vencedor = "Empate";

  for (let movimento of lucas) {
    if (movimento === "GIRO") {
      pontosLucas += 3;
    } else if (movimento === "SALTO") {
      pontosLucas += 2;
    } else if (movimento === "DESLIZE") {
      pontosLucas++;
    }
  }

  for (let movimento of pedro) {
    if (movimento === "GIRO") {
      pontosPedro += 3;
    } else if (movimento === "SALTO") {
      pontosPedro += 2;
    } else if (movimento === "DESLIZE") {
      pontosPedro++;
    }
  }

  vencedor = pontosLucas > pontosPedro ? "Lucas"
    : pontosPedro > pontosLucas ? "Pedro" : "Empate";

  return {
    pontosLucas,
    pontosPedro,
    vencedor
  }
}

console.log(decidirBatalha(
 ["GIRO", "SALTO", "SALTO", "DESLIZE"],
 ["GIRO", "GIRO", "DESLIZE", "SALTO"] ));
// { pontosLucas: 8, pontosPedro: 9, vencedor: "Pedro" }

console.log(decidirBatalha(
 ["GIRO", "GIRO", "GIRO"],
 ["SALTO", "DESLIZE"] ));
// { pontosLucas: 9, pontosPedro: 3, vencedor: "Lucas" }

console.log(decidirBatalha([], []));
// { pontosLucas: 0, pontosPedro: 0, vencedor: "Empate" }


/* Q2 — O CÓDIGO SECRETO DO MUSEU
Um museu possui um cofre protegido por uma sequência secreta de símbolos.
O jogador recebe:
- A sequência correta.
- A sequência que tentou inserir.
Sua função deverá comparar as duas sequências.
REGRAS:
- Cada sequência possui a mesma quantidade de símbolos.
- Símbolos na posição correta contam como "acertosPosicao".
- Símbolos existentes na sequência secreta, mas em posições diferentes, contam como "acertosForaPosicao".
- Cada símbolo pode ser contabilizado apenas uma vez.
- Símbolos repetidos devem ser tratados corretamente.
- Se a tentativa tiver tamanho diferente, retorne "null".
RETORNO:
{
  acertosPosicao: 0,
  acertosForaPosicao: 0
}
*/

function avaliarCodigoSecreto(secreto, tentativa) {

  if (secreto.length !== tentativa.length) {
    return null;
  }

  let acertosPosicao = 0;
  let acertosForaPosicao = 0;

  for (let i = 0; i < secreto.length; i++) {
    if (tentativa[i] === secreto[i]) {
      acertosPosicao ++;
    } else if (secreto.includes(tentativa[i])) {
      acertosForaPosicao++;
    }
  }

  return {
    acertosPosicao,
    acertosForaPosicao
  }
}

console.log(avaliarCodigoSecreto(["SOL", "LUA", "MAR", "SOL"], ["SOL", "MAR", "LUA", "SOL"] ));
// { acertosPosicao: 2, acertosForaPosicao: 2 }
console.log(avaliarCodigoSecreto( ["AZUL", "VERDE", "VERMELHO"], ["AZUL", "AMARELO", "VERMELHO"] ));
// { acertosPosicao: 2, acertosForaPosicao: 0 }
console.log(avaliarCodigoSecreto( ["A", "B", "C"], ["A", "B"] ));
// null

