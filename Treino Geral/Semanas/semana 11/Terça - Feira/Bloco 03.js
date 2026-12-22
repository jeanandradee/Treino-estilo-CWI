/* ========================================
   B3 — CAÇA-BUG | DESAFIOS CRIATIVOS
   INSTRUÇÕES:
   - Todos os códigos possuem erros.
   - Identifique e corrija os problemas.
   - Preserve a finalidade de cada função.
   - Evite reescrever o código desnecessariamente.
   ======================================== 
   Q1 — MÁQUINA DE BEBIDAS
   Uma máquina vende três bebidas:
   - AGUA: R$ 3
   - SUCO: R$ 5
   - REFRIGERANTE: R$ 6
   A função deve somar o valor das bebidas escolhidas.
   ======================================== */

function calcularCompra(bebidas) {
    let total = 0;

    // ERRO CORRIGIDO:
    // Antes estava i <= bebidas.length.
    // Isso fazia o loop acessar uma posição inexistente.
    // O correto é i < bebidas.length.
    for (let i = 0; i < bebidas.length; i++) {

        if (bebidas[i] === "AGUA") {
            total += 3;

        } else if (bebidas[i] === "SUCO") {
            total += 5;

        } else if (bebidas[i] === "REFRIGERANTE") {
            total += 6;
        }
    }

    return total;
}

console.log(calcularCompra(["AGUA", "SUCO", "REFRIGERANTE"])); // 14
console.log(calcularCompra(["SUCO", "SUCO"]));                 // 10
console.log(calcularCompra([]));                               // 0


/* ========================================
   Q2 — PLACAR DE BASQUETE
   Uma partida registra os pontos marcados por cada equipe.
   A função recebe dois arrays e deve retornar o total
   de pontos de cada equipe e quem venceu.
   Em caso de empate, o vencedor deve ser "Empate".
======================================== */

function resultadoBasquete(timeA, timeB) {
    let pontosA = 0;
    let pontosB = 0;

    // ERRO CORRIGIDO:
    // Antes estava pontosA = ponto.
    // O sinal de igual substituía o valor anterior.
    // O correto é += para acumular todos os pontos.
    for (let ponto of timeA) {
        pontosA += ponto;
    }

    for (let ponto of timeB) {
        pontosB += ponto;
    }

    let vencedor = "Empate";

    if (pontosA > pontosB) {
        vencedor = "Time A";

    } else if (pontosA < pontosB) {
        vencedor = "Time B";
    }

    return {
        pontosA,
        pontosB,
        vencedor
    };
}

console.log(resultadoBasquete([2, 3, 2], [3, 3]));
// { pontosA: 7, pontosB: 6, vencedor: "Time A" }
console.log(resultadoBasquete([2, 2], [3, 1]));
// { pontosA: 4, pontosB: 4, vencedor: "Empate" }


/* ========================================
   Q3 — MENSAGEM SECRETA
   Uma mensagem foi escrita ao contrário.
   A função deve inverter a ordem dos caracteres
   e retornar a mensagem original.
======================================== */

function revelarMensagem(mensagem) {
    let resultado = "";

    // ERRO CORRIGIDO:
    // Antes o loop começava em zero e avançava.
    // Para inverter a mensagem, devemos começar
    // pelo último caractere e voltar até o primeiro.
    for (let i = mensagem.length - 1; i >= 0; i--) {
        resultado += mensagem[i];
    }

    return resultado;
}

console.log(revelarMensagem("ATREV"));  // VERTA
console.log(revelarMensagem("OLLEH"));  // HELLO
console.log(revelarMensagem("12345"));  // 54321


/* ========================================
   Q4 — BOLICHE
Cada jogador possui um array com os pontos
obtidos em cada rodada.
A função deve:
- Somar os pontos de cada jogador.
- Retornar o nome de quem fez mais pontos.
- Em caso de empate, retornar "Empate".
======================================== */

function resultadoBoliche(jogador1, jogador2) {
    let total1 = 0;
    let total2 = 0;

    // Soma os pontos de todas as rodadas do jogador 1.
    for (let i = 0; i < jogador1.length; i++) {
        total1 += jogador1[i];
    }

    // Soma os pontos de todas as rodadas do jogador 2.
    for (let i = 0; i < jogador2.length; i++) {
        total2 += jogador2[i];
    }

    // ERRO CORRIGIDO:
    // Antes o vencedor começava como "".
    // Em caso de empate, ficava vazio.
    // Agora começa como "Empate".
    let vencedor = "Empate";

    if (total1 > total2) {
        vencedor = "Jogador 1";

    } else if (total2 > total1) {
        vencedor = "Jogador 2";
    }

    return {
        total1,
        total2,
        vencedor
    };
}

console.log(resultadoBoliche([10, 8, 7], [9, 8, 6]));
// { total1: 25, total2: 23, vencedor: "Jogador 1" }
console.log(resultadoBoliche([10, 10], [10, 10]));
// { total1: 20, total2: 20, vencedor: "Empate" }