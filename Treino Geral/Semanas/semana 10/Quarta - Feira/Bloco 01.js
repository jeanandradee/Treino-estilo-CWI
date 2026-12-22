/* ========================================
   Q1 — PAR OU ÍMPAR
   ========================================
   Dois amigos decidem quem vence uma rodada
   de par ou ímpar.
   Um escolhe "par" e o outro escolhe "ímpar".
   Cada um mostra uma quantidade de dedos.
   A função recebe:
   - quemPediuPar
   - quemPediuImpar
   - dedosA
   - dedosB
   Os valores de dedos chegam como strings.
   Retorne o nome de quem venceu.
   REGRAS:
   - A soma dos dedos determina o vencedor.
   - Soma par: vence quem pediu par.
   - Soma ímpar: vence quem pediu ímpar.
   - Zero é considerado par.
   - Converta os valores recebidos antes de somar.
   ======================================== */

function parOuImpar(quemPediuPar, quemPediuImpar, dedosA, dedosB) {
  const soma = Number(dedosA) + Number(dedosB);

  return soma % 2 === 0 ? quemPediuPar : quemPediuImpar;
}

console.log(parOuImpar("Ana", "Bia", "3", "2"));        // Esperado: "Bia"
console.log(parOuImpar("Caio", "Duda", "1", "1"));      // Esperado: "Caio"
console.log(parOuImpar("Pedro", "Lucas", "0", "0"));    // Esperado: "Pedro"


/* ========================================
   Q2 — PONTUAÇÃO DA FASE
   ========================================
   Um jogo educativo calcula a pontuação de
   cada fase a partir dos pontos iniciais.
   A função recebe:
   - pontosIniciais
   - acertos
   - erros
   - multiplicador
   Calcule a pontuação seguindo EXATAMENTE
   esta ordem:
   1. Soma 10 pontos por acerto.
   2. Subtrai 3 pontos por erro.
   3. Multiplica o resultado pelo multiplicador.
   4. Soma 1 ponto de participação.
   Retorne a pontuação final.
   REGRAS:
   - Utilize uma variável para controlar a pontuação.
   - A ordem das operações importa.
   - A pontuação pode ficar negativa.
   - Todos os parâmetros são inteiros.
   ======================================== */

function calcularPontuacao(pontosIniciais, acertos, erros, multiplicador) {
  let pontosFinais = pontosIniciais;

  pontosFinais += acertos * 10;
  pontosFinais -= erros * 3;
  pontosFinais *= multiplicador;
  pontosFinais ++;

  return pontosFinais;
}

console.log(calcularPontuacao(0, 5, 2, 2));     // Esperado: 89
console.log(calcularPontuacao(10, 0, 0, 3));    // Esperado: 31
console.log(calcularPontuacao(5, 1, 4, 2));     // Esperado: 5


/* ========================================
   Q3 — CONVERSÃO DE VALORES
   ========================================
   Um sistema recebe dois valores numéricos
   como texto e precisa calcular o resultado.
   A função recebe:
   - valorA
   - valorB
   - operacao
   A operação pode ser:
   "soma", "subtracao", "multiplicacao"
   ou "divisao".
   Retorne o resultado numérico da operação.
   REGRAS:
   - Os dois valores chegam como strings.
   - Converta os valores antes de realizar
     a operação.
   - Se a operação for desconhecida, retorne null.
   - Na divisão por zero, retorne null.
   ======================================== */

function calcularOperacao(valorA, valorB, operacao) {
  valorA = Number(valorA);
  valorB = Number(valorB);

  switch (operacao) {
    case "soma":
      return valorA + valorB;
    case "subtracao" :
      return valorA - valorB;
    case "multiplicacao" :
      return valorA * valorB;
    case "divisao" :
      if (valorB === 0) {
        return null;
      }
      return valorA / valorB;
    default:
      return null;
  }
}

console.log(calcularOperacao("10", "5", "soma"));            // Esperado: 15
console.log(calcularOperacao("20", "4", "divisao"));         // Esperado: 5
console.log(calcularOperacao("7", "3", "multiplicacao"));    // Esperado: 21
console.log(calcularOperacao("8", "0", "divisao"));          // Esperado: null


/* ========================================
   Q4 — CONTROLE DE BONIFICAÇÃO
   ========================================
   Um programa calcula a bonificação de um
   participante.
   A função recebe:
   - pontos
   - aprovado
   - bonus
   O participante recebe a bonificação quando
   estiver aprovado e possuir pelo menos
   50 pontos.
   Caso contrário, mantém a pontuação original.
   Retorne a pontuação final.
   REGRAS:
   - Utilize o operador ternário para decidir
     se a bonificação será aplicada.
   - A bonificação deve ser somada apenas
     quando as duas condições forem verdadeiras.
   - Não altere os parâmetros recebidos.
   ======================================== */

function aplicarBonificacao(pontos, aprovado, bonus) {
  return aprovado && pontos >= 50 ? pontos + bonus : pontos;
}

console.log(aplicarBonificacao(60, true, 10));      // Esperado: 70
console.log(aplicarBonificacao(40, true, 10));      // Esperado: 40
console.log(aplicarBonificacao(80, false, 20));     // Esperado: 80
console.log(aplicarBonificacao(50, true, 5));       // Esperado: 55