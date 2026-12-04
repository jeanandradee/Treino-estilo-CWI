/* ========================================
   B2 — LÓGICA APLICADA | CWI
   ========================================
   INSTRUÇÕES:
   - Crie as quatro funções.
   - Siga exatamente as regras.
   - Não utilize resultados fixos.
   - Teste diferentes combinações de entrada.
   ========================================
   Q1 — LEILÃO DE RELÍQUIAS
   ========================================
   ENUNCIADO:
   Um leilão possui vários lances realizados por
   diferentes participantes.
   Crie a função analisarLeilao(lances).
   Cada lance possui o formato:
   {
       participante: "Lia",
       valor: 150
   }
   REGRAS:
   - O maior lance vence.
   - Se o mesmo participante fizer vários lances,
     considere apenas o maior valor dele.
   - Lances com valores negativos ou iguais a zero
     devem ser ignorados.
   - Se dois participantes diferentes tiverem
     o mesmo maior lance, retorne "Leilao empatado".
   - Se não houver lances válidos, retorne null.
   Retorne:
   {
       vencedor: "Lia",
       valor: 200
   }
*/


function analisarLeilao(lances) {
    let participantes = {};

    for (let lance of lances) {
        if (lance.valor <= 0) {
            continue;
        }

        let nome = lance.participante;

        if (
            participantes[nome] === undefined ||
            lance.valor > participantes[nome]
        ) {
            participantes[nome] = lance.valor;
        }
    }

    let maiorValor = 0;
    let vencedor = null;
    let empatado = false;

    for (let participante in participantes) {
        let valor = participantes[participante];

        if (valor > maiorValor) {
            maiorValor = valor;
            vencedor = participante;
            empatado = false;
        } else if (valor === maiorValor) {
            empatado = true;
        }
    }

    if (vencedor === null) {
        return null;
    }

    if (empatado) {
        return "Leilao empatado";
    }

    return {
        vencedor: vencedor,
        valor: maiorValor
    };
}


const lances = [
    { participante: "Lia", valor: 100 },
    { participante: "Noah", valor: 150 },
    { participante: "Lia", valor: 200 },
    { participante: "Bia", valor: 120 }
];

console.log(analisarLeilao(lances));
// { vencedor: "Lia", valor: 200 }

console.log(analisarLeilao([
    { participante: "Lia", valor: 200 },
    { participante: "Noah", valor: 200 }
]));
// Leilao empatado

console.log(analisarLeilao([
    { participante: "Lia", valor: -10 }
]));
// null



/* ========================================
   Q2 — ESTEIRA DE PRODUÇÃO
   ========================================
   ENUNCIADO:
   Uma fábrica possui uma esteira que processa
   peças em sequência.
   Crie a função processarPecas(pecas).
   Cada peça possui:
   {
       id: 1,
       tamanho: 20,
       prioridade: "alta"
   }
   REGRAS:
   - Peças com tamanho maior que 50 são rejeitadas.
   - Peças com prioridade "alta" recebem 10 pontos.
   - Peças com prioridade "media" recebem 5 pontos.
   - Peças com prioridade "baixa" recebem 2 pontos.
   - Peças rejeitadas não recebem pontos.
   - Prioridades desconhecidas devem ser ignoradas.
   - A ordem original das peças deve ser respeitada.
   Retorne um objeto contendo:
   - aprovadas: quantidade de peças processadas.
   - rejeitadas: quantidade de peças rejeitadas.
   - pontos: total de pontos acumulados.
*/


function processarPecas(pecas) {
    let aprovadas = 0;
    let rejeitadas = 0;
    let pontos = 0;

    for (let peca of pecas) {
        if (peca.tamanho > 50) {
            rejeitadas++;
            continue;
        }

        aprovadas++;

        if (peca.prioridade === "alta") {
            pontos += 10;
        } else if (peca.prioridade === "media") {
            pontos += 5;
        } else if (peca.prioridade === "baixa") {
            pontos += 2;
        }
    }

    return {
        aprovadas: aprovadas,
        rejeitadas: rejeitadas,
        pontos: pontos
    };
}


const pecas = [
    { id: 1, tamanho: 20, prioridade: "alta" },
    { id: 2, tamanho: 60, prioridade: "media" },
    { id: 3, tamanho: 30, prioridade: "baixa" },
    { id: 4, tamanho: 45, prioridade: "media" }
];

console.log(processarPecas(pecas));

// {
//     aprovadas: 3,
//     rejeitadas: 1,
//     pontos: 17
// }



/* ========================================
   Q3 — SISTEMA DE TROCA DE MOEDAS
   ========================================
   ENUNCIADO:
   Uma máquina recebe um valor inteiro e precisa
   devolvê-lo utilizando a menor quantidade possível
   de moedas.
   A máquina possui moedas de:
   - 10
   - 5
   - 2
   - 1
   REGRAS:
   - Utilize primeiro as moedas de maior valor.
   - Retorne a quantidade de cada moeda utilizada.
   - Valores negativos ou não inteiros devem retornar null.
   - Para valor zero, retorne todas as quantidades zeradas.
   Retorne um objeto neste formato:
   {
       moeda10: 0,
       moeda5: 0,
       moeda2: 0,
       moeda1: 0,
       totalMoedas: 0
   }
*/


function trocarMoedas(valor) {
    if (!Number.isInteger(valor) || valor < 0) {
        return null;
    }

    let moeda10 = Math.floor(valor / 10);
    valor = valor % 10;

    let moeda5 = Math.floor(valor / 5);
    valor = valor % 5;

    let moeda2 = Math.floor(valor / 2);
    valor = valor % 2;

    let moeda1 = valor;

    let totalMoedas = moeda10 + moeda5 + moeda2 + moeda1;

    return {
        moeda10: moeda10,
        moeda5: moeda5,
        moeda2: moeda2,
        moeda1: moeda1,
        totalMoedas: totalMoedas
    };
}


console.log(trocarMoedas(28));

// {
//     moeda10: 2,
//     moeda5: 1,
//     moeda2: 1,
//     moeda1: 1,
//     totalMoedas: 5
// }

console.log(trocarMoedas(10));
// { moeda10: 1, moeda5: 0, moeda2: 0, moeda1: 0, totalMoedas: 1 }
console.log(trocarMoedas(0));
// { moeda10: 0, moeda5: 0, moeda2: 0, moeda1: 0, totalMoedas: 0 }
console.log(trocarMoedas(-5));
// null



/* ========================================
   Q4 — HISTÓRICO DE TEMPERATURA
   ========================================
   ENUNCIADO:
   Uma estação meteorológica registra temperaturas
   durante vários momentos do dia.
   Crie a função analisarTemperaturas(registros).
   Cada registro possui:
   {
       horario: "08:00",
       temperatura: 25
   }
   REGRAS:
   - Ignore registros com temperatura menor que -50
     ou maior que 60.
   - Identifique a maior temperatura válida.
   - Identifique a menor temperatura válida.
   - Calcule a média das temperaturas válidas.
   - Conte quantos registros válidos existem.
   - Se nenhum registro for válido, retorne null.
   Retorne um objeto contendo:
   - maior
   - menor
   - media
   - quantidade
*/


function analisarTemperaturas(registros) {
    let maior = -Infinity;
    let menor = Infinity;
    let soma = 0;
    let quantidade = 0;

    for (let registro of registros) {
        let temperatura = registro.temperatura;

        if (temperatura < -50 || temperatura > 60) {
            continue;
        }

        if (temperatura > maior) {
            maior = temperatura;
        }

        if (temperatura < menor) {
            menor = temperatura;
        }

        soma += temperatura;
        quantidade++;
    }

    if (quantidade === 0) {
        return null;
    }

    let media = soma / quantidade;

    return {
        maior: maior,
        menor: menor,
        media: media,
        quantidade: quantidade
    };
}


const registros = [
    { horario: "08:00", temperatura: 25 },
    { horario: "10:00", temperatura: 30 },
    { horario: "12:00", temperatura: 100 },
    { horario: "14:00", temperatura: 20 }
];

console.log(analisarTemperaturas(registros));

// {
//     maior: 30,
//     menor: 20,
//     media: 25,
//     quantidade: 3
// }

console.log(analisarTemperaturas([
    { horario: "08:00", temperatura: 100 },
    { horario: "10:00", temperatura: -100 }
])); // null