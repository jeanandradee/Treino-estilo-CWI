/* ========================================
   B5 — DESAFIO FINAL INTEGRADO | CWI
   ========================================
   Q1 — SISTEMA DE COMPETIÇÃO
   ========================================
   ENUNCIADO:
   Uma competição possui vários participantes.
   Cada participante começa com zero pontos.
   Cada evento possui o seguinte formato:
   {
       participante: "Lia",
       tipo: "vitoria",
       pontos: 20
   }
   TIPOS DE EVENTOS:
   - "vitoria"
   - "derrota"
   - "bonus"
   - "penalidade"
   REGRAS:
   1. PONTUAÇÃO:
   - Vitória: adiciona o valor de pontos informado.
   - Derrota: subtrai o valor de pontos informado.
   - Bônus: multiplica a pontuação atual por 2.
   - Penalidade: subtrai o valor de pontos informado.
   2. VALIDAÇÃO:
   - Eventos com participante vazio devem ser ignorados.
   - Eventos com pontos negativos ou iguais a zero devem ser ignorados.
   - Tipos desconhecidos devem ser ignorados.
   - Um participante só deve ser criado quando possuir
     um evento válido.
   3. PROTEÇÃO:
   - A pontuação nunca pode ficar abaixo de zero.
   - A proteção deve ser aplicada depois de cada evento.
   4. RESULTADO:
   Retorne um objeto contendo:
   {
       pontuacoes: {
           Lia: 40,
           Noah: 15
       },
       lider: "Lia",
       maiorPontuacao: 40
   }
   5. REGRAS DO LÍDER:
   - O participante com maior pontuação será o líder.
   - Se houver empate na maior pontuação, retorne "Empate".
   - Se nenhum evento válido for processado, retorne:
   {
       pontuacoes: {},
       lider: null,
       maiorPontuacao: 0
   }
   IMPORTANTE:
   - Os eventos devem ser processados na ordem recebida.
   - Não modifique o array original.
   - Não utilize resultados fixos.
*/


function processarCompeticao(eventos) {
    let pontuacoes = {};

    for (let evento of eventos) {

        let participante = evento.participante;
        let tipo = evento.tipo;
        let pontos = evento.pontos;

        if (
            typeof participante !== "string" ||
            participante.trim() === ""
        ) {
            continue;
        }

        if (
            typeof pontos !== "number" ||
            pontos <= 0 ||
            !Number.isFinite(pontos)
        ) {
            continue;
        }

        if (
            tipo !== "vitoria" &&
            tipo !== "derrota" &&
            tipo !== "bonus" &&
            tipo !== "penalidade"
        ) {
            continue;
        }

        if (pontuacoes[participante] === undefined) {
            pontuacoes[participante] = 0;
        }

        if (tipo === "vitoria") {
            pontuacoes[participante] += pontos;

        } else if (tipo === "derrota") {
            pontuacoes[participante] -= pontos;

        } else if (tipo === "bonus") {
            pontuacoes[participante] *= 2;

        } else if (tipo === "penalidade") {
            pontuacoes[participante] -= pontos;
        }

        if (pontuacoes[participante] < 0) {
            pontuacoes[participante] = 0;
        }
    }

    let participantes = Object.keys(pontuacoes);

    if (participantes.length === 0) {
        return {
            pontuacoes: {},
            lider: null,
            maiorPontuacao: 0
        };
    }

    let maiorPontuacao = 0;
    let lider = null;
    let empatado = false;

    for (let participante of participantes) {
        let pontos = pontuacoes[participante];

        if (pontos > maiorPontuacao) {
            maiorPontuacao = pontos;
            lider = participante;
            empatado = false;

        } else if (pontos === maiorPontuacao) {
            empatado = true;
        }
    }

    if (empatado) {
        lider = "Empate";
    }

    return {
        pontuacoes: pontuacoes,
        lider: lider,
        maiorPontuacao: maiorPontuacao
    };
}


console.log(processarCompeticao([
    { participante: "Lia", tipo: "vitoria", pontos: 30 },
    { participante: "Noah", tipo: "vitoria", pontos: 20 },
    { participante: "Lia", tipo: "bonus", pontos: 5 },
    { participante: "Noah", tipo: "derrota", pontos: 5 },
    { participante: "Lia", tipo: "penalidade", pontos: 15 }
]));

// {
//     pontuacoes: {
//         Lia: 45,
//         Noah: 15
//     },
//     lider: "Lia",
//     maiorPontuacao: 45
// }


console.log(processarCompeticao([
    { participante: "Lia", tipo: "vitoria", pontos: 20 },
    { participante: "Noah", tipo: "vitoria", pontos: 20 }
]));

// {
//     pontuacoes: {
//         Lia: 20,
//         Noah: 20
//     },
//     lider: "Empate",
//     maiorPontuacao: 20
// }


console.log(processarCompeticao([
    { participante: "Bia", tipo: "derrota", pontos: 50 },
    { participante: "Bia", tipo: "vitoria", pontos: 10 },
    { participante: "Bia", tipo: "bonus", pontos: 5 }
]));

// {
//     pontuacoes: {
//         Bia: 20
//     },
//     lider: "Bia",
//     maiorPontuacao: 20
// }


console.log(processarCompeticao([]));

// {
//     pontuacoes: {},
//     lider: null,
//     maiorPontuacao: 0
// }


console.log(processarCompeticao([
    { participante: "", tipo: "vitoria", pontos: 20 },
    { participante: "Lia", tipo: "vitoria", pontos: 0 },
    { participante: "Noah", tipo: "desconhecido", pontos: 50 },
    { participante: "Bia", tipo: "vitoria", pontos: 10 }
]));

// {
//     pontuacoes: {
//         Bia: 10
//     },
//     lider: "Bia",
//     maiorPontuacao: 10
// }