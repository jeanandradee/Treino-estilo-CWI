/* ========================================
   B3 — CAÇA-BUG | CWI
   ========================================
   INSTRUÇÕES:
   - Todos os códigos possuem erros.
   - Identifique e corrija os problemas.
   - Preserve a finalidade original.
   - Não reescreva tudo desnecessariamente.
   ========================================
   Q1 — PLACAR DA PARTIDA
   ========================================
Uma partida de futebol possui dois times.
A função deve calcular o placar após adicionar
os gols marcados em uma nova rodada.
REGRAS:
- Some os gols novos aos placares atuais.
- Se algum valor recebido for negativo,
  retorne "Placar invalido".
- Retorne um objeto com os placares atualizados.
*/

function atualizarPlacar(timeA, timeB, golsA, golsB) {
  if (timeA < 0 || timeB < 0 || golsA < 0 || golsB < 0) {
    return "Placar invalido";
  }

  // ERRO CORRIGIDO:
  // Os gols de cada time estavam sendo adicionados
  // ao placar do time adversário.
  // golsA pertence ao time A e golsB ao time B.

  timeA = timeA + golsA;
  timeB = timeB + golsB;

  return {
    timeA: timeA,
    timeB: timeB
  };
}
console.log(atualizarPlacar(2, 1, 1, 3));           // { timeA: 3, timeB: 4 }
console.log(atualizarPlacar(0, 0, 2, 0));           // { timeA: 2, timeB: 0 }
console.log(atualizarPlacar(1, 2, -1, 0));          // "Placar invalido"


/* ========================================
   Q2 — CONTROLE DE TEMPERATURA
   ========================================
Um sistema monitora a temperatura de uma máquina.
REGRAS:
- Abaixo de 20 graus: "Temperatura baixa".
- De 20 até 80 graus: "Temperatura normal".
- Acima de 80 graus: "Temperatura alta".
- Temperaturas negativas são inválidas.
*/

function verificarTemperatura(temperatura) {
  if (temperatura < 0) {
    return "Temperatura invalida";
  }

  // ERRO CORRIGIDO:
  // As respostas de temperatura baixa e normal
  // estavam invertidas.
  // Também é necessário incluir o valor 80
  // na faixa de temperatura normal.

  if (temperatura < 20) {
    return "Temperatura baixa";
  } else if (temperatura <= 80) {
    return "Temperatura normal";
  } else {
    return "Temperatura alta";
  }
}
console.log(verificarTemperatura(10));          // "Temperatura baixa"
console.log(verificarTemperatura(20));          // "Temperatura normal"
console.log(verificarTemperatura(80));          // "Temperatura normal"
console.log(verificarTemperatura(100));         // "Temperatura alta"


/* ========================================
   Q3 — CONTADOR DE PALAVRAS
   ========================================
Uma função recebe uma frase e deve contar
quantas palavras existem nela.
REGRAS:
- Considere palavras separadas por espaços.
- Espaços extras no início e no final não devem
  ser contabilizados como palavras.
- Se a frase estiver vazia ou possuir apenas
  espaços, retorne 0.
*/

function contarPalavras(frase) {

  // ERRO CORRIGIDO:
  // Verificar somente length === 0 não identifica
  // uma frase que contém apenas espaços.
  // trim() remove os espaços do início e do final.

  if (frase.trim() === "") {
    return 0;
  }

  // ERRO CORRIGIDO:
  // split(" ") pode gerar posições vazias
  // quando existem espaços extras.
  // trim() remove os espaços externos e split(/\s+/)
  // separa as palavras mesmo com vários espaços.

  const palavras = frase.trim().split(/\s+/);

  return palavras.length;
}

console.log(contarPalavras("ola mundo"));                   // 2
console.log(contarPalavras("javascript e logica"));         // 3
console.log(contarPalavras("  bom dia  "));                 // 2
console.log(contarPalavras(""));                            // 0
console.log(contarPalavras("     "));                       // 0


/* ========================================
   Q4 — SISTEMA DE RECOMPENSAS
   ========================================
Um jogador recebe moedas conforme sua pontuação.
REGRAS:
- Abaixo de 50 pontos: recebe 5 moedas.
- De 50 até 99 pontos: recebe 10 moedas.
- 100 pontos ou mais: recebe 20 moedas.
- Pontuações negativas são inválidas.
A função deve retornar a quantidade de moedas.
*/

function calcularRecompensa(pontos) {
  if (pontos < 0) {
    return "Pontuacao invalida";
  }

  // ERRO CORRIGIDO:
  // As condições estavam fora de ordem
  // e os retornos estavam associados às faixas erradas.
  //
  // Primeiro verificamos 100 ou mais.
  // Depois verificamos 50 ou mais.
  // Se nenhuma condição for verdadeira,
  // significa que a pontuação está abaixo de 50.

  if (pontos >= 100) {
    return 20;
  } else if (pontos >= 50) {
    return 10;
  } else {
    return 5;
  }
}
console.log(calcularRecompensa(30));            // 5
console.log(calcularRecompensa(75));            // 10
console.log(calcularRecompensa(100));           // 20
console.log(calcularRecompensa(-5));            // "Pontuacao invalida"