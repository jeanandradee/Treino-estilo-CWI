
/* ========================================
   B4 — DESAFIOS DE RACIOCÍNIO | CWI
   ========================================

   Q1 — O MAPA DA EXPEDIÇÃO

   Uma equipe percorreu um mapa dividido em etapas.
   Cada etapa registra:
   {
     local: "Caverna",
     encontrou: ["cristal", "chave"],
     perigo: 2
   }

   A função recebe um array de etapas.

   REGRAS:
   - Conte quantos locais foram visitados.
   - Conte quantos itens diferentes foram encontrados
     durante toda a expedição.
   - Some o nível de perigo de todas as etapas.
   - Identifique o local com maior nível de perigo.
   - Em caso de empate, mantenha o primeiro local.
   - Se não houver etapas, o local mais perigoso será null.
   - A comparação dos itens deve ignorar maiúsculas
     e minúsculas, preservando a escrita original
     da primeira ocorrência.

   Retorne:
   {
     locaisVisitados: número,
     itensEncontrados: array,
     perigoTotal: número,
     localMaisPerigoso: nome ou null
   }
*/

function analisarExpedicao(etapas) {
  let locaisVisitados = etapas.length;
  let itensEncontrados = [];
  let itensComparacao = [];
  let perigoTotal = 0;
  let localMaisPerigoso = null;
  let maiorPerigo = -1;

  for (let { local, encontrou, perigo } of etapas) {

    // Somar o perigo de todas as etapas
    perigoTotal += perigo;

    // Encontrar o local mais perigoso
    if (perigo > maiorPerigo) {
      maiorPerigo = perigo;
      localMaisPerigoso = local;
    }

    // Verificar os itens encontrados
    for (let item of encontrou) {
      let itemMinusculo = item.toLowerCase();

      // Evitar itens repetidos, ignorando maiúsculas
      if (!itensComparacao.includes(itemMinusculo)) {
        itensEncontrados.push(item);
        itensComparacao.push(itemMinusculo);
      }
    }
  }

  return {
    locaisVisitados,
    itensEncontrados,
    perigoTotal,
    localMaisPerigoso
  };
}

console.log(analisarExpedicao([
  {
    local: "Caverna",
    encontrou: ["Cristal", "chave"],
    perigo: 2
  },
  {
    local: "Floresta",
    encontrou: ["fruta", "cristal"],
    perigo: 5
  },
  {
    local: "Ruínas",
    encontrou: ["CHAVE", "mapa"],
    perigo: 5
  }
]));

// {
//   locaisVisitados: 3,
//   itensEncontrados: ["Cristal", "chave", "fruta", "mapa"],
//   perigoTotal: 12,
//   localMaisPerigoso: "Floresta"
// }

/* ========================================
   Q2 — A CENTRAL DE TRANSMISSÃO

   Uma central recebe registros de mensagens:
   {
     remetente: "Lia",
     mensagem: "Socorro na montanha",
     prioridade: 3
   }

   A função deve:
   - Contar quantas mensagens foram recebidas.
   - Contar quantas mensagens possuem prioridade
     maior ou igual a 3.
   - Identificar o remetente da mensagem com
     maior prioridade.
   - Em caso de empate na maior prioridade,
     manter o primeiro remetente.
   - Encontrar a quantidade total de palavras
     de todas as mensagens.
   - Considere palavras separadas por espaços.
   - Mensagens vazias ou com espaços extras devem
     ser tratadas corretamente.
   - Se não houver mensagens, remetenteUrgente será null.

   Retorne:
   {
     totalMensagens: número,
     mensagensUrgentes: número,
     remetenteUrgente: nome ou null,
     totalPalavras: número
   }
*/

function analisarTransmissao(mensagens) {
  let totalMensagens = mensagens.length;
  let mensagensUrgentes = 0;
  let remetenteUrgente = null;
  let maiorPrioridade = -1;
  let totalPalavras = 0;

  for (let { remetente, mensagem, prioridade } of mensagens) {

    if (prioridade >= 3) {
      mensagensUrgentes++;
    }

    if (prioridade > maiorPrioridade) {
      maiorPrioridade = prioridade;
      remetenteUrgente = remetente;
    }

    let palavras = mensagem.trim().split(/\s+/);

    if (mensagem.trim() !== "") {
      totalPalavras += palavras.length;
    }
  }

  return {
    totalMensagens,
    mensagensUrgentes,
    remetenteUrgente,
    totalPalavras
  };
}

console.log(analisarTransmissao([
  {
    remetente: "Lia",
    mensagem: "Socorro na montanha",
    prioridade: 3
  },
  {
    remetente: "Ravi",
    mensagem: "Equipe encontrada no vale",
    prioridade: 5
  },
  {
    remetente: "Noah",
    mensagem: "Preciso de ajuda",
    prioridade: 5
  },
  {
    remetente: "Bia",
    mensagem: "   ",
    prioridade: 1
  }
]));

// {
//   totalMensagens: 4,
//   mensagensUrgentes: 3,
//   remetenteUrgente: "Ravi",
//   totalPalavras: 10
// }

console.log(analisarTransmissao([]));

// {
//   totalMensagens: 0,
//   mensagensUrgentes: 0,
//   remetenteUrgente: null,
//   totalPalavras: 0
// }