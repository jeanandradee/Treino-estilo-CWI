/* ========================================
   B2 — PRÁTICA | SEMANA DA SELETIVA
   ========================================
   Q1 — DETECTOR DE PALÍNDROMOS
   ========================================
REGRAS:
- Compare sem diferenciar maiúsculas e minúsculas.
- Ignore espaços no início e no final.
- Preserve a escrita original no resultado.
- Palavras vazias devem ser ignoradas.
- Retorne:
  {
    palindromos: quantidade,
    palavras: array com as palavras identificadas
  }
*/

function analisarPalavras(palavras) {
  let palindromos = 0;
  let resultado = [];

  for (let palavra of palavras) {
    let original = palavra;
    palavra = palavra.trim();

    if (palavra === "") {
      continue;
    }

    let comparacao = palavra.toLowerCase();
    let invertida = comparacao.split("").reverse().join("");

    if (comparacao === invertida) {
      palindromos++;
      resultado.push(original);
    }
  }

  return {
    palindromos,
    palavras: resultado
  };
}

console.log(analisarPalavras([ "Radar", "JavaScript", "Ovo", " Arara " ]));
// { palindromos: 3, palavras: ["Radar", "Ovo", " Arara "] }
console.log(analisarPalavras([ "Ana", "casa", "A", "   ", "Reviver" ]));
// { palindromos: 3, palavras: ["Ana", "A", "Reviver"] }
console.log(analisarPalavras([]));
// { palindromos: 0, palavras: [] }


/* ========================================
   Q2 — MAPA DE TESOUROS
   ========================================
Cada posição:
- 0: espaço vazio
- 1: tesouro
- 2: obstáculo
REGRAS:
- Conte os tesouros e obstáculos.
- Identifique a linha com mais tesouros.
- Em caso de empate, mantenha a primeira linha.
- Se não houver tesouros, linhaMaisRica deve ser null.
- Matriz vazia deve ser aceita.
Retorne:
{
  tesouros: quantidade,
  obstaculos: quantidade,
  linhaMaisRica: índice da linha
}
*/

function explorarMapa(mapa) {
  const tesouros = mapa.flat().filter(n => n === 1).length;
  const obstaculos = mapa.flat().filter(n => n === 2).length;

  let linhaMaisRica = null;
  let maiorQuantidade = 0;

  for (let i = 0; i < mapa.length; i++) {
    let quantidade = mapa[i].filter(n => n === 1).length;

    if (quantidade > maiorQuantidade) {
      maiorQuantidade = quantidade;
      linhaMaisRica = i;
    }
  }

  return {
    tesouros,
    obstaculos,
    linhaMaisRica
  };
}

console.log(explorarMapa([ [1, 0, 2, 1], [0, 1, 1, 2], [1, 2, 0, 0] ]));
// { tesouros: 5, obstaculos: 3, linhaMaisRica: 1 }
console.log(explorarMapa([ [1, 0, 1], [2, 1, 0], [1, 0, 1] ]));
// { tesouros: 4, obstaculos: 1, linhaMaisRica: 0 }
console.log(explorarMapa([ [0, 2], [0, 0] ]));
// { tesouros: 0, obstaculos: 1, linhaMaisRica: null }
console.log(explorarMapa([]));
// { tesouros: 0, obstaculos: 0, linhaMaisRica: null }


/* ========================================
   Q3 — INTERPRETADOR DE EXPRESSÕES
   ========================================
Exemplos de entrada:
"12 + 8"
"20 - 5"
"4 * 3"
"18 / 2"
REGRAS:
- Aceite +, -, * e /.
- Os operandos são números.
- Divisão por zero retorna null.
- Operador desconhecido retorna null.
- Remova espaços desnecessários.
- Não utilize eval().
- Retorne o resultado numérico.
*/

function interpretarExpressao(expressao) {
  let partes = expressao.trim().split(/\s+/);
  let numero1 = Number(partes[0]);
  let operador = partes[1];
  let numero2 = Number(partes[2]);

  if (partes.length !== 3 || isNaN(numero1) || isNaN(numero2)) {
    return null;
  }

  switch (operador) {
    case "+":
      return numero1 + numero2;

    case "-":
      return numero1 - numero2;

    case "*":
      return numero1 * numero2;

    case "/":
      if (numero2 === 0) {
        return null;
      }
      return numero1 / numero2;

    default:
      return null;
  }
}

console.log(interpretarExpressao("12 + 8"));            // 20
console.log(interpretarExpressao("20 - 5"));            // 15
console.log(interpretarExpressao("4 * 3"));             // 12
console.log(interpretarExpressao("18 / 2"));            // 9
console.log(interpretarExpressao("10 / 0"));            // null
console.log(interpretarExpressao("5 % 2"));             // null
console.log(interpretarExpressao("  15   +   5  "));    // 20


/* ========================================
   Q4 — HISTÓRICO DE MOVIMENTAÇÕES
   ========================================
Cada movimentação:
{
  id: 1,
  tipo: "credito",
  valor: 100
}
REGRAS:
- Cada ID deve ser processado apenas uma vez.
- IDs repetidos devem ser ignorados.
- "credito" adiciona ao saldo.
- "debito" subtrai somente se houver saldo.
- Valores menores ou iguais a zero são ignorados.
- Tipos desconhecidos são ignorados.
- IDs só são considerados processados quando
  a movimentação é válida.
- Saldo inicial: zero.
Retorne:
{
  saldoFinal: saldo,
  aprovadas: quantidade executada,
  ignoradas: quantidade não executada
}
*/

function auditarConta(movimentacoes) {

}

console.log(auditarConta([
  { id: 1, tipo: "credito", valor: 100 },
  { id: 2, tipo: "debito", valor: 30 },
  { id: 1, tipo: "credito", valor: 50 },
  { id: 3, tipo: "debito", valor: 100 },
  { id: 4, tipo: "credito", valor: 20 }
]));
// {
//   saldoFinal: 90,
//   aprovadas: 3,
//   ignoradas: 2
// }

console.log(auditarConta([
  { id: 1, tipo: "desconhecido", valor: 50 },
  { id: 1, tipo: "credito", valor: 50 },
  { id: 2, tipo: "debito", valor: 10 }
]));
// {
//   saldoFinal: 50,
//   aprovadas: 1,
//   ignoradas: 2
// }

console.log(auditarConta([]));
// {
//   saldoFinal: 0,
//   aprovadas: 0,
//   ignoradas: 0
// }