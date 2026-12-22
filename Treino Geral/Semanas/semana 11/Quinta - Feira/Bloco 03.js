/* ========================================
   B3 — CAÇA-BUG | CWI
   INSTRUÇÕES:
   - Todos os códigos possuem erros.
   - Identifique e corrija os problemas.
   - Preserve a finalidade original.
   - Evite reescrever tudo desnecessariamente.
   - Explique o motivo das correções.
   ========================================
   Q1 — O RESTAURANTE DA ESTAÇÃO
   Um restaurante registra os pedidos recebidos.
   Cada pedido possui:
   { prato: "Pizza", preco: 30 }
   REGRAS:
   - Calcule o valor total de todos os pedidos.
   - Conte quantos pedidos foram realizados.
   - Retorne as duas informações em um objeto.
   CORREÇÃO:
   - O erro estava em utilizar total = pedido.preco.
   - Isso substituía o valor anterior a cada repetição.
   - O correto é utilizar += para acumular os valores.
======================================== */

function resumirPedidos(pedidos) {
  let total = 0;
  let quantidade = 0;

  for (let pedido of pedidos) {
    total += pedido.preco; // Soma cada pedido ao total.
    quantidade++; // Incrementa a quantidade de pedidos.
  }

  return {
    total,
    quantidade
  };
}

console.log(resumirPedidos([
  { prato: "Pizza", preco: 30 },
  { prato: "Suco", preco: 10 },
  { prato: "Hambúrguer", preco: 25 }
]));
// { total: 65, quantidade: 3 }


/* ========================================
   Q2 — O ROBÔ EXPLORADOR
   Um robô recebe uma sequência de comandos:
   "FRENTE", "TRÁS" e "PARAR".
   REGRAS:
   - Conte quantas vezes o robô avançou.
   - Conte quantas vezes o robô recuou.
   - Quando receber "PARAR", encerre imediatamente
     a leitura dos comandos.
   - Retorne as duas quantidades em um objeto.
   CORREÇÃO:
   - O erro estava em utilizar continue.
   - continue apenas pula para a próxima repetição.
   - O correto é utilizar break para encerrar
     completamente o laço.
======================================== */

function analisarComandos(comandos) {
  let frente = 0;
  let tras = 0;

  for (let comando of comandos) {
    if (comando === "PARAR") {
      break; // Encerra o laço imediatamente.
    }

    if (comando === "FRENTE") {
      frente++;
    } else if (comando === "TRÁS") {
      tras++;
    }
  }

  return {
    frente,
    tras
  };
}

console.log(analisarComandos([ "FRENTE", "TRÁS", "FRENTE", "PARAR", "TRÁS" ]));
// { frente: 2, tras: 1 }


/* ========================================
   Q3 — O RANKING DA CORRIDA
   Cada piloto possui:
   { nome: "Lia", tempo: 45 }
   REGRAS:
   - Encontre o piloto com o MENOR tempo.
   - Se houver empate, mantenha quem apareceu primeiro.
   - Retorne o objeto completo do piloto vencedor.
   CORREÇÃO:
   - O erro estava em utilizar > na comparação.
   - Isso encontrava o maior tempo, e não o menor.
   - O correto é utilizar <.
   - Utilizamos < em vez de <= para preservar
     o primeiro piloto em caso de empate.
======================================== */

function encontrarVencedor(pilotos) {
  let vencedor = null;

  for (let piloto of pilotos) {
    if (vencedor === null || piloto.tempo < vencedor.tempo) {
      vencedor = piloto; // Atualiza quando encontra um tempo menor.
    }
  }

  return vencedor;
}

console.log(encontrarVencedor([{ nome: "Lia", tempo: 45 },
 { nome: "Ravi", tempo: 38 }, { nome: "Noah", tempo: 42 } ]));
// { nome: "Ravi", tempo: 38 }

console.log(encontrarVencedor([ { nome: "Ana", tempo: 30 }, { nome: "Beto", tempo: 30 } ]));
// { nome: "Ana", tempo: 30 }


/* ========================================
   Q4 — A MOCHILA DO AVENTUREIRO
   Um aventureiro possui uma mochila com itens.
   Cada item possui:
   { nome: "Corda", peso: 3 }
   REGRAS:
   - Remova da mochila todos os itens que pesam
     mais de 5 kg.
   - Retorne a mochila apenas com os itens
     que podem ser carregados.
   CORREÇÃO:
   - O problema estava em remover elementos com
     splice() enquanto percorríamos o array do início.
   - Quando um elemento é removido, os índices
     seguintes mudam de posição.
   - Isso pode fazer com que alguns itens sejam pulados.
   - A solução é percorrer o array de trás para frente.
   - Assim, a remoção não interfere nos índices
     que ainda serão analisados.
======================================== */

function organizarMochila(itens) {
  for (let i = itens.length - 1; i >= 0; i--) {
    if (itens[i].peso > 5) {
      itens.splice(i, 1); // Remove o item que ultrapassa 5 kg.
    }
  }

  return itens;
}

console.log(organizarMochila([ { nome: "Corda", peso: 3 }, { nome: "Barraca", peso: 8 },
 { nome: "Água", peso: 2 }, { nome: "Equipamento", peso: 7 }, { nome: "Lanterna", peso: 1 } ]));
// [ { nome: "Corda", peso: 3 }, { nome: "Água", peso: 2 }, { nome: "Lanterna", peso: 1 } ]
