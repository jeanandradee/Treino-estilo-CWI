/* ========================================
   B4 — SIMULAÇÃO PRÁTICA | CWI
   ========================================
   INSTRUÇÕES:
   - Desenvolva as funções solicitadas.
   - Respeite todas as regras.
   - Considere entradas vazias e casos extremos.
   - Não utilize resultados fixos.
   ========================================
   Q1 — CENTRAL DE COMANDOS
   ========================================
   ENUNCIADO:
   Uma central recebe comandos para controlar um
   dispositivo.
   Cada comando é uma string:
   "LIGAR"
   "DESLIGAR"
   "INVERTER"
   REGRAS:
   - O dispositivo começa desligado.
   - "LIGAR" liga o dispositivo.
   - "DESLIGAR" desliga o dispositivo.
   - "INVERTER" troca o estado atual.
   - Comandos desconhecidos são ignorados.
   - Retorne um objeto com:
     {
       estadoFinal: "ligado" ou "desligado",
       alteracoes: quantidade de vezes que o estado mudou
     }
   IMPORTANTE:
   Um comando que mantém o estado atual não conta
   como alteração.
*/


function executarComandos(comandos) {
    let ligado = false;
    let alteracoes = 0;

    for (let comando of comandos) {
        let estadoAnterior = ligado;

        if (comando === "LIGAR") {
            ligado = true;
        } else if (comando === "DESLIGAR") {
            ligado = false;
        } else if (comando === "INVERTER") {
            ligado = !ligado;
        }

        if (estadoAnterior !== ligado) {
            alteracoes++;
        }
    }

    return {
        estadoFinal: ligado ? "ligado" : "desligado",
        alteracoes: alteracoes
    };
}


console.log(executarComandos([
    "LIGAR",
    "LIGAR",
    "INVERTER",
    "DESLIGAR",
    "INVERTER"
]));

// {
//     estadoFinal: "ligado",
//     alteracoes: 3
// }

console.log(executarComandos([
    "DESLIGAR",
    "COMANDO_INVALIDO",
    "LIGAR"
]));

// {
//     estadoFinal: "ligado",
//     alteracoes: 1
// }

console.log(executarComandos([]));

// {
//     estadoFinal: "desligado",
//     alteracoes: 0
// }



/* ========================================
   Q2 — ANÁLISE DE DOCUMENTOS
   ========================================
   ENUNCIADO:
   Um sistema recebe uma lista de documentos.
   Cada documento possui:
   {
       nome: "relatorio.pdf",
       tamanho: 120,
       tipo: "pdf"
   }
   REGRAS:
   - Documentos com tamanho menor ou igual a zero
     devem ser ignorados.
   - Documentos do tipo "pdf" são considerados válidos.
   - Documentos do tipo "txt" também são válidos.
   - Outros tipos são considerados inválidos.
   - Considere somente documentos com tamanho positivo
     nos cálculos.
   - Retorne:
     {
       validos: quantidade de documentos válidos,
       invalidos: quantidade de documentos inválidos,
       tamanhoTotal: soma dos tamanhos considerados,
       maiorDocumento: nome do documento válido de maior tamanho
     }
   - Se não houver documento válido, maiorDocumento
     deve ser null.
   - Em caso de empate no maior tamanho, mantenha
     o primeiro documento encontrado.
*/


function analisarDocumentos(documentos) {
    let validos = 0;
    let invalidos = 0;
    let tamanhoTotal = 0;
    let maiorDocumento = null;
    let maiorTamanho = 0;

    for (let documento of documentos) {

        if (documento.tamanho <= 0) {
            continue;
        }

        tamanhoTotal += documento.tamanho;

        if (
            documento.tipo === "pdf" ||
            documento.tipo === "txt"
        ) {
            validos++;

            if (documento.tamanho > maiorTamanho) {
                maiorTamanho = documento.tamanho;
                maiorDocumento = documento.nome;
            }

        } else {
            invalidos++;
        }
    }

    return {
        validos: validos,
        invalidos: invalidos,
        tamanhoTotal: tamanhoTotal,
        maiorDocumento: maiorDocumento
    };
}


console.log(analisarDocumentos([
    { nome: "a.pdf", tamanho: 100, tipo: "pdf" },
    { nome: "b.exe", tamanho: 50, tipo: "exe" },
    { nome: "c.txt", tamanho: 150, tipo: "txt" },
    { nome: "d.pdf", tamanho: 0, tipo: "pdf" }
]));

// {
//     validos: 2,
//     invalidos: 1,
//     tamanhoTotal: 300,
//     maiorDocumento: "c.txt"
// }

console.log(analisarDocumentos([
    { nome: "a.exe", tamanho: 20, tipo: "exe" },
    { nome: "b.zip", tamanho: 30, tipo: "zip" }
]));

// {
//     validos: 0,
//     invalidos: 2,
//     tamanhoTotal: 50,
//     maiorDocumento: null
// }



/* ========================================
   Q3 — SIMULADOR DE CORRIDA
   ========================================
   ENUNCIADO:
   Dois corredores participam de uma corrida por etapas.
   Crie a função simularCorrida(corredorA, corredorB).
   Cada corredor possui:
   {
       nome: "Lia",
       tempos: [12, 10, 15]
   }
   REGRAS:
   - Cada posição do array representa o tempo gasto
     em uma etapa.
   - O tempo total é a soma dos tempos das etapas.
   - O corredor com menor tempo total vence.
   - Se os tempos totais forem iguais, ocorre empate.
   - Se um corredor tiver um array vazio, ele não
     pode ser considerado vencedor.
   - Se os dois arrays estiverem vazios, retorne "Sem corrida".
   - Retorne:
     {
       vencedor: nome ou "Empate",
       tempoA: tempo total do corredor A,
       tempoB: tempo total do corredor B
     }
   - Se apenas um corredor tiver etapas, ele vence
     automaticamente.
*/


function simularCorrida(corredorA, corredorB) {
    let tempoA = 0;
    let tempoB = 0;

    for (let tempo of corredorA.tempos) {
        tempoA += tempo;
    }

    for (let tempo of corredorB.tempos) {
        tempoB += tempo;
    }

    if (
        corredorA.tempos.length === 0 &&
        corredorB.tempos.length === 0
    ) {
        return "Sem corrida";
    }

    let vencedor;

    if (corredorA.tempos.length === 0) {
        vencedor = corredorB.nome;

    } else if (corredorB.tempos.length === 0) {
        vencedor = corredorA.nome;

    } else if (tempoA < tempoB) {
        vencedor = corredorA.nome;

    } else if (tempoB < tempoA) {
        vencedor = corredorB.nome;

    } else {
        vencedor = "Empate";
    }

    return {
        vencedor: vencedor,
        tempoA: tempoA,
        tempoB: tempoB
    };
}


console.log(simularCorrida(
    { nome: "Lia", tempos: [12, 10, 15] },
    { nome: "Noah", tempos: [14, 13, 12] }
));

// {
//     vencedor: "Lia",
//     tempoA: 37,
//     tempoB: 39
// }

console.log(simularCorrida(
    { nome: "Lia", tempos: [10, 10] },
    { nome: "Noah", tempos: [8, 12] }
));

// {
//     vencedor: "Empate",
//     tempoA: 20,
//     tempoB: 20
// }

console.log(simularCorrida(
    { nome: "Lia", tempos: [] },
    { nome: "Noah", tempos: [10, 12] }
));

// {
//     vencedor: "Noah",
//     tempoA: 0,
//     tempoB: 22
// }

console.log(simularCorrida(
    { nome: "Lia", tempos: [] },
    { nome: "Noah", tempos: [] }
));
// "Sem corrida"