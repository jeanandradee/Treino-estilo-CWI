/* ========================================
   B4 — SIMULAÇÃO PRÁTICA | CWI
   ========================================
   INSTRUÇÕES:
   Leia atentamente cada enunciado.
   Implemente as funções solicitadas.
   Respeite todas as regras e os retornos.
   Considere os casos de teste apresentados.
   ========================================
   Q1 — CÁLCULO DE CONSUMO
   ========================================
   Crie uma função calcularConsumo(distancia, litros).
   A função recebe:
   - distancia: distância percorrida em quilômetros.
   - litros: quantidade de combustível utilizada.
   REGRAS:
   - Retorne quantos quilômetros foram percorridos por litro.
   - Se litros for igual ou menor que zero, retorne null.
   - Se a distância for negativa, retorne null.
   - Considere que distância igual a zero é válida.   
*/

function calcularConsumo(distancia, litros) {
  return litros <= 0 || distancia < 0 ? null : distancia / litros;
}

console.log(calcularConsumo(150, 10)); // 15
console.log(calcularConsumo(200, 20)); // 10
console.log(calcularConsumo(0, 5));    // 0
console.log(calcularConsumo(100, 0));  // null
console.log(calcularConsumo(-50, 5));  // null


/* ========================================
   Q2 — CLASSIFICAÇÃO DE PREMIAÇÃO
   ========================================
   Crie uma função classificarPremiacao(pontos, faltas).
   A função recebe:
   - pontos: pontuação obtida pelo participante.
   - faltas: quantidade de faltas registradas.
   REGRAS:
   - Retorne "Ouro" se tiver pelo menos 90 pontos
     e no máximo 2 faltas.
   - Retorne "Prata" se tiver pelo menos 70 pontos
     e no máximo 4 faltas.
   - Nos demais casos, retorne "Sem prêmio".
   ATENÇÃO:
   A classificação Ouro tem prioridade sobre Prata.
*/

function classificarPremiacao(pontos, faltas) {
  return pontos >= 90 && faltas <= 2 ? "Ouro"
    : pontos >= 70 && faltas <= 4 ? "Prata"
    : "Sem prêmio";
}
console.log(classificarPremiacao(95, 1));  // "Ouro"
console.log(classificarPremiacao(90, 3));  // "Prata"
console.log(classificarPremiacao(80, 4));  // "Prata"
console.log(classificarPremiacao(100, 5)); // "Sem prêmio"
console.log(classificarPremiacao(69, 0));  // "Sem prêmio"


/* ========================================
   Q3 — ANÁLISE DE OPERAÇÃO
   ========================================
   Crie uma função analisarOperacao(valor, tipo).
   A função recebe:
   - valor: um número representado por uma string.
   - tipo: uma string indicando a operação.
   REGRAS:
   - Converta valor para número.
   - Se tipo for "dobro", retorne o valor multiplicado por 2.
   - Se tipo for "triplo", retorne o valor multiplicado por 3.
   - Se tipo for "metade", retorne o valor dividido por 2.
   - Se tipo não corresponder a nenhuma operação,
     retorne null.
   ATENÇÃO:
   O retorno deve ser numérico, não uma string.
*/

function analisarOperacao(valor, tipo) {
  valor = Number(valor);

  switch (tipo) {
    case "dobro" :
      return valor * 2;
    case "triplo" :
      return valor * 3;
    case "metade" :
      return valor / 2;
    default:
      return null;
  }
}

console.log(analisarOperacao("10", "dobro"));           // 20
console.log(analisarOperacao("5", "triplo"));           // 15
console.log(analisarOperacao("9", "metade"));           // 4.5
console.log(analisarOperacao("20", "quadrado"));        // null
console.log(analisarOperacao("0", "dobro"));            // 0