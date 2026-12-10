/* ========================================
   B4 — SIMULAÇÃO CWI
   ========================================
   Q1 — A CENTRAL DE ENTREGAS
   Uma central recebeu uma lista de entregas.
   Cada entrega possui:
   { entregador: "Lia", distancia: 12 }
   A função deve:
   - Agrupar a distância total percorrida por cada entregador.
   - Identificar quem percorreu a maior distância.
   - Em caso de empate, manter quem apareceu primeiro.
   - Retornar um objeto com:
     {
       distancias: objeto com os totais,
       destaque: nome do entregador,
       maiorDistancia: valor
     }
   Se a lista estiver vazia, retorne:
   {
     distancias: {},
     destaque: null,
     maiorDistancia: 0
   }
======================================== */

function analisarEntregas(entregas) {
  const distancias =  entregas.reduce((acc, e) => {
    acc[e.entregador] = (acc[e.entregador] || 0) + e.distancia
    return acc;
  }, {});

  let destaque = null;
  let maiorDistancia = 0;

  for (let entregador in distancias) {
    if (distancias[entregador] > maiorDistancia) {
      maiorDistancia = distancias[entregador];
      destaque = entregador;
    }
  }
  return {
    distancias,
    destaque,
    maiorDistancia
  };
}

console.log(analisarEntregas([ { entregador: "Lia", distancia: 12 }, { entregador: "Ravi", distancia: 20 },
{ entregador: "Lia", distancia: 15 }, { entregador: "Noah", distancia: 10 },{ entregador: "Ravi", distancia: 7 }]));
// { distancias: { Lia: 27, Ravi: 27, Noah: 10 }, destaque: "Lia", maiorDistancia: 27 }

console.log(analisarEntregas([]));
// { distancias: {}, destaque: null, maiorDistancia: 0 }


/* ========================================
   Q2 — O DESAFIO DOS INGRESSOS
   Um evento possui uma lista de compras.
   Cada compra possui:
   { pessoa: "Ana", ingressos: 3 }
   A função deve:
   - Calcular quantos ingressos foram vendidos no total.
   - Contar quantas pessoas compraram ingressos.
   - Encontrar quem comprou mais ingressos.
   - Se houver empate, manter a primeira pessoa.
   - Retornar:
     {
       totalIngressos: número,
       compradores: número,
       maiorComprador: nome ou null
     }
   Se a lista estiver vazia, retorne:
   {
     totalIngressos: 0,
     compradores: 0,
     maiorComprador: null
   }
======================================== */

function analisarIngressos(compras) {
  const totalIngressos = compras.reduce((acc , c) => acc + c.ingressos ,0);
  const compradores = compras.length;

  const maiorComprador = compras.length === 0
    ? null
    : compras.reduce((atual, proxima) => {
        return proxima.ingressos > atual.ingressos
          ? proxima
          : atual;
      }).pessoa;

  return {
    totalIngressos,
    compradores,
    maiorComprador
  }
}

console.log(analisarIngressos([ { pessoa: "Ana", ingressos: 3 }, { pessoa: "Beto", ingressos: 5 },
 { pessoa: "Caio", ingressos: 2 }, { pessoa: "Duda", ingressos: 5 } ]));
// { totalIngressos: 15, compradores: 4, maiorComprador: "Beto" }

console.log(analisarIngressos([]));
// { totalIngressos: 0, compradores: 0, maiorComprador: null }


/* ========================================
   Q3 — O CAMPEONATO DE DRONES
   Cada drone possui:
   {
     nome: "Águia",
     rodadas: [10, 8, 9]
   }
   A função deve:
   - Calcular a pontuação total de cada drone.
   - Considerar classificado quem tiver total >= 25.
   - Ordenar os classificados da maior para a menor pontuação.
   - Em caso de empate, preservar a ordem original.
   - Identificar o campeão.
   - Retornar:
     {
       campeao: nome ou "Sem campeão",
       classificados: [
         { nome: "Águia", total: 27 }
       ]
     }
   Se ninguém atingir 25 pontos, retorne:
   {
     campeao: "Sem campeão",
     classificados: []
   }
======================================== */

function resultadoCampeonato(drones) {
  let campeao = "Sem campeão";
  let maiorPontuacao = 0;
  let classificados = [];

  for (let { nome, rodadas } of drones) {
    let total = rodadas.reduce((acc, r) => acc + r, 0);

    if (total >= 25) {
      classificados.push({ nome, total });

      if (total > maiorPontuacao) {
        maiorPontuacao = total;
        campeao = nome;
      }
    }
  }

  classificados.sort((a, b) => b.total - a.total);

  return {
    campeao,
    classificados
  };
}

console.log(resultadoCampeonato([ { nome: "Águia", rodadas: [10, 8, 9] }, { nome: "Falcão", rodadas: [10, 10, 10] },
 { nome: "Corvo", rodadas: [7, 8, 6] }, { nome: "Tubarão", rodadas: [9, 9, 9] } ]));
// { campeao: "Falcão", classificados: [{ nome: "Falcão", total: 30 },{ nome: "Águia", total: 27 },{ nome: "Tubarão", total: 27 }]}

console.log(resultadoCampeonato([{ nome: "Lobo", rodadas: [5, 8, 7] },{ nome: "Raposa", rodadas: [10, 5, 5] }]));
// { campeao: "Sem campeão", classificados: [] }