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


/* Q3 — A MÁQUINA DE PALAVRAS MÁGICAS
Um inventor criou uma máquina capaz de transformar palavras por meio de comandos.
A máquina recebe uma palavra inicial e uma sequência de instruções.
Comandos disponíveis:
- ""INVERTER"": inverte a palavra atual.
- ""MAIUSCULA"": transforma todas as letras em maiúsculas.
- ""REMOVER_ULTIMA"": remove o último caractere.
- ""DUPLICAR"": duplica a palavra atual.
REGRAS:
- Os comandos devem ser executados na ordem recebida.
- Cada comando modifica o resultado utilizado pelo próximo.
- Comandos desconhecidos devem ser ignorados.
- Se a palavra ficar vazia, os próximos comandos ainda devem ser processados.
- Retorne a palavra final.
*/

function operarPalavra(palavra, comandos) {
  let resultado = palavra;

  for (let { tipo } of comandos) {
    if (tipo === "INVERTER") {
      resultado = resultado.split("").reverse().join("");
    } else if (tipo === "MAIUSCULA") {
      resultado = resultado.toUpperCase();
    } else if (tipo === "REMOVER_ULTIMA") {
      resultado = resultado.slice(0, resultado.length -1);
    } else if (tipo === "DUPLICAR") {
      resultado = resultado + resultado;
    }
  }

  return resultado;
}

console.log(operarPalavra("dragao", [
  { tipo: "MAIUSCULA" },
  { tipo: "INVERTER" },
  { tipo: "REMOVER_ULTIMA" }
]));
// "OAGAR"

console.log(operarPalavra("lua", [
  { tipo: "DUPLICAR" },
  { tipo: "INVERTER" }
]));
// "aulaul" 


/* ## Q4 — O ÚLTIMO TREM DA ESTAÇÃO
Uma estação está organizando passageiros para embarcar no último trem da noite.
Cada passageiro possui:
{
  nome: "Ana",
  destino: "NORTE",
  prioridade: 2
}
O trem possui capacidade para um número limitado de passageiros.
REGRAS:
- Passageiros com nome e destino não vazios são válidos.
- A prioridade deve ser um número inteiro entre 1 e 3.
- Prioridade 3 embarca primeiro, depois prioridade 2 e, por último, prioridade 1.
- Dentro da mesma prioridade, respeite a ordem original da fila.
- Passageiros inválidos não embarcam.
- A capacidade representa o número máximo de passageiros.
- Os demais passageiros válidos ficam aguardando.
- Retorne os nomes dos passageiros embarcados e dos que ficaram aguardando.
RETORNO:
{
  embarcados: [],
  aguardando: []
}
*/

function embarcarPassageiros(passageiros, capacidade) {
  let embarcados = [];
  let aguardando = [];

  for (let prioridadeAtual = 3; prioridadeAtual >= 1; prioridadeAtual--) {
    for (let { nome, destino, prioridade } of passageiros) {

      if (
        prioridade === prioridadeAtual &&
        nome.trim() !== "" &&
        destino.trim() !== "" &&
        Number.isInteger(prioridade)
      ) {
        if (embarcados.length < capacidade) {
          embarcados.push(nome);
        } else {
          aguardando.push(nome);
        }
      }
    }
  }

  return {
    embarcados,
    aguardando
  };
}

console.log(embarcarPassageiros([
  { nome: "Ana", destino: "NORTE", prioridade: 1 },
  { nome: "Bruno", destino: "SUL", prioridade: 3 },
  { nome: "Caio", destino: "LESTE", prioridade: 2 },
  { nome: "Duda", destino: "OESTE", prioridade: 3 },
  { nome: "Eva", destino: "NORTE", prioridade: 1 }
], 3));
// {
//   embarcados: ["Bruno", "Duda", "Caio"],
//   aguardando: ["Ana", "Eva"]
// }

console.log(embarcarPassageiros([
  { nome: "Ana", destino: "NORTE", prioridade: 1 },
  { nome: "", destino: "SUL", prioridade: 3 },
  { nome: "Bia", destino: "LESTE", prioridade: 2 }
], 5));
// {
//   embarcados: ["Bia", "Ana"],
//   aguardando: []
// }

console.log(embarcarPassageiros([], 3));
// {
//   embarcados: [],
//   aguardando: []
// }