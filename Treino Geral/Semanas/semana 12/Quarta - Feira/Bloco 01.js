/* ========================================
   B1 — INTERPRETAÇÃO E LÓGICA | CWI
   ========================================
   Q1 — ORGANIZANDO A GELADEIRA
   Uma pessoa está organizando os alimentos
   que possui em casa.
   Cada alimento possui:
   {
     nome: "Leite",
     quantidade: 2,
     validadeDias: 5
   }
   A função deve gerar um resumo:
   - Contar quantos tipos diferentes de alimentos existem.
   - Somar a quantidade total de unidades.
   - Identificar os alimentos que vencem em até
     3 dias (incluindo o terceiro dia).
   - Preservar a ordem original dos alimentos.
   Retorne:
   {
     tiposAlimentos: número,
     totalUnidades: número,
     precisamAtencao: array
   }
*/

function organizarGeladeira(alimentos) {
  const totalUnidades = alimentos.reduce(
    (acc, a) => acc + a.quantidade, 0
  );

  const tiposAlimentos = alimentos.length;

  const precisamAtencao = alimentos
    .filter(a => a.validadeDias <= 3)
    .map(a => a.nome);

  return {
    tiposAlimentos,
    totalUnidades,
    precisamAtencao
  };
}

console.log(organizarGeladeira([
  { nome: "Leite", quantidade: 2, validadeDias: 5 },
  { nome: "Iogurte", quantidade: 4, validadeDias: 2 },
  { nome: "Queijo", quantidade: 1, validadeDias: 3 },
  { nome: "Ovos", quantidade: 12, validadeDias: 10 }
]));
// {
//   tiposAlimentos: 4,
//   totalUnidades: 19,
//   precisamAtencao: ["Iogurte", "Queijo"]
// }


/* ========================================
   Q2 — ACOMPANHANDO O TRANSPORTE
   Uma pessoa utiliza ônibus durante a semana
   e registra suas viagens.
   Cada viagem possui:
   {
     destino: "Trabalho",
     distanciaKm: 12,
     valorPassagem: 4.50
   }
   A função deve:
   - Somar a distância percorrida.
   - Calcular o total gasto com passagens.
   - Contar quantas viagens foram registradas.
   - Identificar o destino que apareceu mais vezes.
   - Em caso de empate, manter o primeiro destino
     que atingiu a maior quantidade.
   Retorne:
   {
     distanciaTotal: número,
     gastoTotal: número,
     quantidadeViagens: número,
     destinoFrequente: string ou null
   }
*/

function analisarViagens(viagens) {
  const distanciaTotal = viagens.reduce(
    (acc, v) => acc + v.distanciaKm, 0
  );

  const gastoTotal = viagens.reduce(
    (acc, v) => acc + v.valorPassagem, 0
  );

  const quantidadeViagens = viagens.length;

  const destinos = {};

  viagens.forEach(v => {
    destinos[v.destino] = (destinos[v.destino] || 0) + 1;
  });

  let destinoFrequente = null;
  let maiorQuantidade = 0;

  for (const destino in destinos) {
    if (destinos[destino] > maiorQuantidade) {
      maiorQuantidade = destinos[destino];
      destinoFrequente = destino;
    }
  }

  return {
    distanciaTotal,
    gastoTotal,
    quantidadeViagens,
    destinoFrequente
  };
}

console.log(analisarViagens([
  { destino: "Trabalho", distanciaKm: 12, valorPassagem: 4.50 },
  { destino: "Faculdade", distanciaKm: 8, valorPassagem: 4.50 },
  { destino: "Trabalho", distanciaKm: 12, valorPassagem: 4.50 },
  { destino: "Mercado", distanciaKm: 3, valorPassagem: 4.50 },
  { destino: "Trabalho", distanciaKm: 12, valorPassagem: 4.50 }
]));
// {
//   distanciaTotal: 47,
//   gastoTotal: 22.50,
//   quantidadeViagens: 5,
//   destinoFrequente: "Trabalho"
// }


/* ========================================
   Q3 — ORGANIZANDO OS ARQUIVOS
   Uma pessoa está organizando os arquivos
   salvos no computador.
   Cada arquivo possui:
   {
     nome: "relatorio",
     extensao: "pdf",
     tamanhoMB: 5
   }
   A função deve:
   - Somar o tamanho de todos os arquivos.
   - Contar quantos arquivos possuem extensão "pdf".
   - Criar uma lista com os nomes dos arquivos
     que ocupam mais de 10 MB.
   - Retornar os nomes sem a extensão.
   - Preservar a ordem original.
   Retorne:
   {
     tamanhoTotal: número,
     arquivosPdf: número,
     arquivosGrandes: array
   }
*/

function organizarArquivos(arquivos) {
  const tamanhoTotal = arquivos.reduce(
    (acc, a) => acc + a.tamanhoMB, 0
  );

  const arquivosPdf = arquivos.filter(
    a => a.extensao === "pdf"
  ).length;

  const arquivosGrandes = arquivos
    .filter(a => a.tamanhoMB > 10)
    .map(a => a.nome);

  return {
    tamanhoTotal,
    arquivosPdf,
    arquivosGrandes
  };
}

console.log(organizarArquivos([
  { nome: "relatorio", extensao: "pdf", tamanhoMB: 5 },
  { nome: "video", extensao: "mp4", tamanhoMB: 25 },
  { nome: "contrato", extensao: "pdf", tamanhoMB: 2 },
  { nome: "fotos", extensao: "zip", tamanhoMB: 15 }
]));
// {
//   tamanhoTotal: 47,
//   arquivosPdf: 2,
//   arquivosGrandes: ["video", "fotos"]
// }