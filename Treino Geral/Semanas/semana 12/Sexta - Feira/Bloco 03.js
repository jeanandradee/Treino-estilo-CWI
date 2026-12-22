/* ========================================
   INSTRUÇÕES
   - Todos os códigos possuem erros.
   - Identifique e corrija os problemas.
   - Preserve a finalidade original.
   - Não reescreva tudo desnecessariamente.
   - Explique o motivo de cada correção.
   ======================================== */


/* ========================================
   Q1 — AGENDA DE COMPROMISSOS

   Uma pessoa registra seus compromissos.
   A função deve:
   - Somar a duração de todos os compromissos.
   - Contar quantos foram concluídos.
   - Retornar os nomes dos compromissos pendentes.
*/

function resumirAgenda(compromissos) {
  let minutos = 0;
  let concluidos = 0;
  let pendentes = [];

  compromissos.forEach(c => {
    // CORREÇÃO 1:
    // Antes: minutos = c.duracao;
    // O sinal de atribuição substituía o valor anterior.
    // Usamos += para acumular todas as durações.
    minutos += c.duracao;

    // CORREÇÃO 2:
    // Antes: c.concluido = true
    // O sinal = atribuía true, modificando o objeto.
    // Usamos === para comparar sem alterar o valor.
    if (c.concluido === true) {
      // CORREÇÃO 3:
      // Antes: concluidos++ estava correto,
      // mas dependia de uma condição que modificava o objeto.
      concluidos++;
    } else {
      pendentes.push(c.nome);
    }
  });

  return {
    minutos,
    concluidos,
    pendentes
  };
}

console.log(resumirAgenda([
  { nome: "Estudar", duracao: 60, concluido: true },
  { nome: "Mercado", duracao: 30, concluido: false },
  { nome: "Academia", duracao: 45, concluido: true }
]));

// Esperado:
// {
//   minutos: 135,
//   concluidos: 2,
//   pendentes: ["Mercado"]
// }


/* ========================================
   Q2 — HISTÓRICO DE COMPRAS

   Uma loja registra as compras dos clientes.
   A função deve:
   - Calcular o valor total das compras.
   - Contar quantas compras foram realizadas.
   - Retornar os nomes dos clientes que gastaram
     mais de R$ 100.
*/

function resumirCompras(compras) {
  let total = 0;
  let quantidade = 0;
  let clientes = [];

  compras.forEach(c => {
    total += c.valor;

    // CORREÇÃO 1:
    // Faltava contar a quantidade de compras.
    // Cada registro representa uma compra.
    quantidade++;

    if (c.valor > 100) {
      clientes.push(c.cliente);
    }
  });

  return {
    total,
    quantidade,
    clientes
  };
}

console.log(resumirCompras([
  { cliente: "Ana", valor: 80 },
  { cliente: "Bruno", valor: 150 },
  { cliente: "Carla", valor: 120 }
]));

// Esperado:
// {
//   total: 350,
//   quantidade: 3,
//   clientes: ["Bruno", "Carla"]
// }


/* ========================================
   Q3 — CONTROLE DE ENTREGAS

   Uma empresa acompanha suas entregas.
   A função deve:
   - Calcular a média de dias de todas as entregas.
   - Contar quantas entregas foram concluídas.
   - Retornar os códigos das entregas atrasadas
     (mais de 5 dias).
*/

function resumirEntregas(entregas) {
  let totalDias = 0;
  let concluidas = 0;
  let atrasadas = [];

  entregas.forEach(e => {
    totalDias += e.dias;

    if (e.status === "concluida") {
      // CORREÇÃO 1:
      // Antes: concluidas = true;
      // Isso transformava a variável em booleano.
      // Usamos ++ para contar cada entrega concluída.
      concluidas++;
    }

    // CORREÇÃO 2:
    // Antes: e.dias < 5
    // O enunciado pede entregas com MAIS de 5 dias.
    // Portanto, usamos > 5.
    if (e.dias > 5) {
      atrasadas.push(e.codigo);
    }
  });

  return {
    // CORREÇÃO 3:
    // Antes: mediaDias retornava apenas totalDias.
    // Para calcular a média, dividimos pelo número
    // total de entregas.
    // O operador || evita divisão por zero
    // quando o array está vazio.
    mediaDias: entregas.length > 0 ? totalDias / entregas.length : 0,
    concluidas,
    atrasadas
  };
}

console.log(resumirEntregas([
  { codigo: "A10", dias: 3, status: "concluida" },
  { codigo: "B20", dias: 7, status: "pendente" },
  { codigo: "C30", dias: 5, status: "concluida" }
]));

// Esperado:
// {
//   mediaDias: 5,
//   concluidas: 2,
//   atrasadas: ["B20"]
// }
