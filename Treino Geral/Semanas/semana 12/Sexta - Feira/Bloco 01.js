/* ========================================
   B1 — INTERPRETAÇÃO E LÓGICA | CWI
   ========================================
   Q1 — CONTROLE DE ESTACIONAMENTO
   Um estacionamento registra a entrada e saída
   dos veículos.
   Cada registro possui:
   {
     placa: "ABC1234",
     horas: 3,
     saiu: true
   }
   A função deve retornar:
   - O total de horas registradas.
   - A quantidade de veículos que já saíram.
   - As placas dos veículos que ainda estão
     no estacionamento.
*/

function analisarEstacionamento(registros) {
  const totalHoras = registros.reduce((acc, r) => acc + r.horas ,0);
  const veiculosQueSairam = registros.filter(r => r.saiu).length;
  const placasNoEstacionamento = registros
    .filter(r => !r.saiu)
    .map(r => r.placa);

  return {
    totalHoras,
    veiculosQueSairam,
    placasNoEstacionamento
  };
}

console.log(analisarEstacionamento([ { placa: "ABC1234", horas: 3, saiu: true }, { placa: "DEF5678", horas: 5, saiu: false },
 { placa: "GHI9012", horas: 2, saiu: true }, { placa: "JKL3456", horas: 4, saiu: false } ]));
// Esperado: { totalHoras: 14, veiculosQueSairam: 2, placasNoEstacionamento: ["DEF5678", "JKL3456"] }


/* ========================================
   Q2 — ORGANIZANDO UMA PLAYLIST
   Uma pessoa montou uma playlist com músicas.
   Cada música possui:
   {
     titulo: "Música A",
     duracao: 210,
     curtida: true
   }
   A função deve retornar:
   - A duração total da playlist em segundos.
   - A quantidade de músicas curtidas.
   - Os títulos das músicas com duração
     superior a 240 segundos.
*/

function analisarPlaylist(musicas) {
  const duracaoTotal = musicas.reduce((acc, m) => acc + m.duracao ,0);
  const musicasCurtidas = musicas.filter(m => m.curtida).length;
  const musicasLongas = musicas
    .filter(m => m.duracao > 240)
    .map(m => m.titulo);

  return {
    duracaoTotal,
    musicasCurtidas,
    musicasLongas
  };
}

console.log(analisarPlaylist([ { titulo: "Música A", duracao: 210, curtida: true },
 { titulo: "Música B", duracao: 280, curtida: false }, { titulo: "Música C", duracao: 190, curtida: true },
 { titulo: "Música D", duracao: 250, curtida: true } ]));
// Esperado: { duracaoTotal: 930, musicasCurtidas: 3, musicasLongas: ["Música B", "Música D"] }


/* ========================================
   Q3 — ACOMPANHANDO PEDIDOS DE UMA PADARIA
   Uma padaria registra os pedidos recebidos.
   Cada pedido possui:
   {
     produto: "Pão",
     quantidade: 10,
     valorUnitario: 1.5
   }
   A função deve retornar:
   - A quantidade total de unidades vendidas.
   - O valor total dos pedidos.
   - Um objeto com a quantidade vendida
     de cada produto.
   Caso um produto apareça mais de uma vez,
   suas quantidades devem ser somadas.
*/

function resumirPedidos(pedidos) {
  const totalUnidades = pedidos.reduce((acc, p) => acc + p.quantidade ,0);
  const valorTotal = pedidos.reduce((acc, p) => acc + (p.quantidade * p.valorUnitario) ,0);
  const quantidadePorProduto = pedidos.reduce((acc, p) => {
    acc[p.produto] = (acc[p.produto] || 0) + p.quantidade;
    return acc;
  },{});

  return {
    totalUnidades,
    valorTotal,
    quantidadePorProduto
  };
}

console.log(resumirPedidos([
  { produto: "Pão", quantidade: 10, valorUnitario: 1.5 },
  { produto: "Bolo", quantidade: 2, valorUnitario: 18 },
  { produto: "Pão", quantidade: 5, valorUnitario: 1.5 },
  { produto: "Café", quantidade: 3, valorUnitario: 8 }
]));

// Esperado:
// {
//   totalUnidades: 20,
//   valorTotal: 82.5,
//   quantidadePorProduto: {
//     Pão: 15,
//     Bolo: 2,
//     Café: 3
//   }
// }