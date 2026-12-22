/* ========================================
   B1 — AQUECIMENTO PRÁTICO | CWI
   ========================================
   INSTRUÇÕES:
   - Crie as quatro funções solicitadas.
   - Respeite todas as regras.
   - Não utilize resultados fixos.
   - Considere os casos de teste.
   ========================================
   Q1 — MÁQUINA DE ARCADES
   ========================================
   ENUNCIADO:
   Uma máquina de fliperama registra os movimentos
   de um jogador durante uma partida.
   Crie a função calcularPontuacao(movimentos).
   O array recebe valores:
   - "moeda": adiciona 10 pontos.
   - "alvo": adiciona 50 pontos.
   - "bonus": multiplica a pontuação atual por 2.
   - "penalidade": subtrai 15 pontos.
   REGRAS:
   - A pontuação começa em zero.
   - Os movimentos devem ser processados na ordem recebida.
   - A pontuação nunca pode ficar negativa.
   - Movimentos desconhecidos devem ser ignorados.
   Retorne a pontuação final.
*/


function calcularPontuacao(movimentos) {
    let pontuacao = 0;

    for (let movimento of movimentos) {
        if (movimento === "moeda") {
            pontuacao += 10;
        } else if (movimento === "alvo") {
            pontuacao += 50;
        } else if (movimento === "bonus") {
            pontuacao *= 2;
        } else if (movimento === "penalidade") {
            pontuacao -= 15;
        }

        if (pontuacao < 0) {
            pontuacao = 0;
        }
    }

    return pontuacao;
}


console.log(calcularPontuacao(["moeda", "alvo", "bonus"]));
// 120
console.log(calcularPontuacao(["alvo", "penalidade", "bonus"]));
// 70
console.log(calcularPontuacao(["penalidade", "moeda"]));
// 10



/* ========================================
   Q2 — DISTRIBUIDOR DE ASSENTOS
   ========================================
   ENUNCIADO:
   Um cinema possui fileiras identificadas por letras.
   Cada fileira possui uma quantidade de assentos disponíveis.
   Crie a função distribuirIngressos(fileiras, quantidade).
   REGRAS:
   - O objeto fileiras contém a quantidade disponível
     em cada fileira.
   Exemplo:
   {
       A: 3,
       B: 5,
       C: 2
   }
   - Distribua os ingressos começando pela fileira A,
     depois B, depois C, seguindo a ordem das propriedades.
   - Utilize todos os assentos disponíveis de uma fileira
     antes de passar para a próxima.
   - Não ultrapasse a quantidade solicitada.
   - Se não houver assentos suficientes, distribua
     somente os disponíveis.
   Retorne um objeto contendo:
   - distribuidos: quantidade total de ingressos entregues.
   - assentos: objeto com a quantidade utilizada
     em cada fileira.
*/


function distribuirIngressos(fileiras, quantidade) {
    let distribuidos = 0;
    let assentos = {};

    for (let fileira in fileiras) {
        if (distribuidos >= quantidade) {
            break;
        }

        let disponiveis = fileiras[fileira];
        let faltam = quantidade - distribuidos;

        let utilizados = Math.min(disponiveis, faltam);

        if (utilizados > 0) {
            assentos[fileira] = utilizados;
            distribuidos += utilizados;
        }
    }

    return {
        distribuidos: distribuidos,
        assentos: assentos
    };
}


console.log(distribuirIngressos({ A: 3, B: 5, C: 2 }, 6));

// {
//     distribuidos: 6,
//     assentos: {
//         A: 3,
//         B: 3
//     }
// }



/* ========================================
   Q3 — INTERPRETADOR DE MOVIMENTOS
   ========================================
   ENUNCIADO:
   Um robô recebe uma sequência de comandos
   para se movimentar em um mapa.
   Crie a função movimentarRobo(comandos).
   O robô começa na posição:
   x = 0
   y = 0
   COMANDOS:
   - "D": x aumenta 1.
   - "E": x diminui 1.
   - "C": y aumenta 1.
   - "B": y diminui 1.
   REGRAS:
   - Cada comando válido altera a posição em uma unidade.
   - Comandos desconhecidos devem ser ignorados.
   - Ao final, retorne:
     - x: posição horizontal.
     - y: posição vertical.
     - distancia: distância Manhattan da origem.
   A distância Manhattan é calculada por:
   |x| + |y|
*/


function movimentarRobo(comandos) {
    let x = 0;
    let y = 0;

    for (let comando of comandos) {
        if (comando === "D") {
            x++;
        } else if (comando === "E") {
            x--;
        } else if (comando === "C") {
            y++;
        } else if (comando === "B") {
            y--;
        }
    }

    let distancia = Math.abs(x) + Math.abs(y);

    return {
        x: x,
        y: y,
        distancia: distancia
    };
}


console.log(movimentarRobo(["D", "D", "C", "E"]));
// { x: 1, y: 1, distancia: 2 }
console.log(movimentarRobo(["B", "B", "E", "D"]));
// { x: 0, y: -2, distancia: 2 }
console.log(movimentarRobo(["D", "X", "C"]));
// { x: 1, y: 1, distancia: 2 }



/* ========================================
   Q4 — ANALISADOR DE CÓDIGO DE ACESSO
   ========================================
   ENUNCIADO:
   Uma plataforma recebe códigos numéricos
   para liberar determinadas operações.
   Crie a função analisarCodigo(codigo).
   REGRAS:
   - Receba um número inteiro positivo.
   - Conte quantos algarismos o código possui.
   - Calcule a soma de todos os algarismos.
   - Identifique o maior algarismo encontrado.
   - Se o código for inválido (zero, negativo
     ou não inteiro), retorne null.
   Retorne um objeto contendo:
   - quantidadeDigitos
   - somaDigitos
   - maiorDigito
*/


function analisarCodigo(codigo) {
    if (!Number.isInteger(codigo) || codigo <= 0) {
        return null;
    }

    let digitos = String(codigo);

    let quantidadeDigitos = digitos.length;
    let somaDigitos = 0;
    let maiorDigito = 0;

    for (let digito of digitos) {
        let numero = Number(digito);

        somaDigitos += numero;

        if (numero > maiorDigito) {
            maiorDigito = numero;
        }
    }

    return {
        quantidadeDigitos: quantidadeDigitos,
        somaDigitos: somaDigitos,
        maiorDigito: maiorDigito
    };
}

console.log(analisarCodigo(4821));
// { quantidadeDigitos: 4, somaDigitos: 15, maiorDigito: 8 }
console.log(analisarCodigo(777));
// { quantidadeDigitos: 3, somaDigitos: 21, maiorDigito: 7 }
console.log(analisarCodigo(0));
// null