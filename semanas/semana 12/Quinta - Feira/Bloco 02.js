/* ========================================
   B2 — SITUAÇÕES DO DIA A DIA | CWI
   ========================================
   Q1 — ORGANIZANDO UMA MUDANÇA
   Uma pessoa está organizando os objetos
   que serão transportados durante uma mudança.
   Cada caixa possui:
   {
     identificacao: "Caixa 1",
     peso: 12,
     fragil: true
   }
   A função deve retornar:
   - O peso total de todas as caixas.
   - A quantidade de caixas frágeis.
   - As identificações das caixas que pesam
     mais de 15 kg.
*/

function organizarMudanca(caixas) {
  const pesoTotal = caixas.reduce((acc, c) => acc + c.peso ,0);
  const caixasFrageis = caixas.filter(c => c.fragil).length;
  const caixasPesadas = caixas
    .filter(c => c.peso > 15)
    .map(c => c.identificacao);

  return {
    pesoTotal,
    caixasFrageis,
    caixasPesadas
  };
}

console.log(organizarMudanca([ { identificacao: "Caixa 1", peso: 12, fragil: true },
 { identificacao: "Caixa 2", peso: 18, fragil: false }, { identificacao: "Caixa 3", peso: 8, fragil: true },
 { identificacao: "Caixa 4", peso: 20, fragil: false } ]));

// Esperado: { pesoTotal: 58, caixasFrageis: 2, caixasPesadas: ["Caixa 2", "Caixa 4"] }


/* ========================================
   Q2 — HISTÓRICO DE CORRIDAS
   Um aplicativo registra as corridas realizadas
   por um motorista.
   Cada corrida possui:
   {
     destino: "Centro",
     distancia: 8,
     valor: 25
   }
   A função deve retornar:
   - A distância total percorrida.
   - O valor total recebido.
   - A lista dos destinos visitados, sem repetição,
     mantendo a ordem da primeira ocorrência.
*/

function analisarCorridas(corridas) {
  const distanciaTotal = corridas.reduce((acc, c) => acc + c.distancia ,0);
  const valorTotal = corridas.reduce((acc, c) => acc + c.valor ,0);
  const destinos = [...new Set(corridas.map(c => c.destino))];

  return {
    distanciaTotal,
    valorTotal,
    destinos
  };
}

console.log(analisarCorridas([ { destino: "Centro", distancia: 8, valor: 25 }, { destino: "Shopping", distancia: 12, valor: 35 },
 { destino: "Centro", distancia: 5, valor: 18 }, { destino: "Aeroporto", distancia: 20, valor: 60 } ]));
// Esperado: { distanciaTotal: 45, valorTotal: 138, destinos: ["Centro", "Shopping", "Aeroporto"] }


/* ========================================
   Q3 — ACOMPANHANDO UMA REFORMA
   Uma pessoa registra as etapas de uma reforma.
   Cada etapa possui:
   {
     nome: "Pintura",
     custo: 450,
     concluida: true
   }
   A função deve retornar:
   - O custo total de todas as etapas.
   - O custo das etapas ainda não concluídas.
   - Os nomes das etapas já concluídas.
   - Quantas etapas ainda estão pendentes.
*/

function analisarReforma(etapas) {
  const custoTotal = etapas.reduce((acc, e) => acc + e.custo ,0);
  const pendentes = etapas.filter(e => !e.concluida);
  const custoPendente = pendentes.reduce((acc, e) => acc + e.custo ,0);
  const etapasConcluidas = etapas
    .filter(e => e.concluida)
    .map(e => e.nome);
  const quantidadePendentes = pendentes.length;

  return {
    custoTotal,
    custoPendente,
    etapasConcluidas,
    quantidadePendentes
  };
}

console.log(analisarReforma([ { nome: "Pintura", custo: 450, concluida: true }, { nome: "Elétrica", custo: 700, concluida: false },
 { nome: "Piso", custo: 900, concluida: true }, { nome: "Hidráulica", custo: 350, concluida: false } ]));
// Esperado: { custoTotal: 2400, custoPendente: 1050, etapasConcluidas: ["Pintura", "Piso"], quantidadePendentes: 2 }