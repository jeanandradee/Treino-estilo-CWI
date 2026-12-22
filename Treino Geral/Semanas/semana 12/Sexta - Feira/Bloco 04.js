/* ========================================
   B4 — INTERPRETAÇÃO E CONSTRUÇÃO | CWI
   ========================================
   Q1 — ORGANIZAÇÃO DE UMA LAVANDERIA
   Uma lavanderia registra as peças recebidas
   durante o dia.
   Cada registro possui:
   {
     cliente: "Marina",
     pecas: ["Camisa", "Calça"],
     valor: 35,
     retirada: false
   }
   A função deve retornar:
   - A quantidade total de peças recebidas.
   - O valor total dos serviços.
   - A quantidade de pedidos já retirados.
   - Um array com os nomes dos clientes que
     ainda não retiraram suas peças.*/
function organizarLavanderia(registros) {
  const totalPecas = registros.reduce((acc, p) => acc + p.pecas.length ,0);
  const valorTotal = registros.reduce((acc, p) => acc + p.valor ,0);
  const pedidosRetirados = registros.filter(p => p.retirada).length;
  const clientesPendentes = registros
    .filter(p => !p.retirada)
    .map(p => p.cliente);

  return {
    totalPecas,
    valorTotal,
    pedidosRetirados,
    clientesPendentes
  };
}

console.log(organizarLavanderia([
  {
    cliente: "Marina",
    pecas: ["Camisa", "Calça"],
    valor: 35,
    retirada: false
  },
  {
    cliente: "Carlos",
    pecas: ["Jaqueta", "Camisa", "Bermuda"],
    valor: 50,
    retirada: true
  },
  {
    cliente: "Julia",
    pecas: ["Vestido"],
    valor: 25,
    retirada: false
  }
]));

// Esperado: { totalPecas: 6, valorTotal: 110, pedidosRetirados: 1, clientesPendentes: ["Marina", "Julia"] }


/* Q2 — RESUMO DE ESTUDOS
   Um estudante registra suas sessões de estudo
   durante a semana.
   Cada sessão possui:
   {
     materia: "JavaScript",
     minutos: 60,
     assuntos: ["Arrays", "Funções"]
   }
   A função deve retornar:
   - O total de minutos estudados.
   - A quantidade de sessões realizadas.
   - Um objeto com o total de minutos por matéria.
   - Um array com os assuntos estudados, sem
     repetir nenhum assunto.
*/ 
function resumirEstudos(sessoes) {

  const totalMinutos = sessoes.reduce((acc, s) => acc + s.minutos ,0);
  const quantidadeSessoes = sessoes.length;
  const minutosPorMateria = sessoes.reduce((acc, s) => {
    acc[s.materia] = (acc[s.materia] || 0) + s.minutos;
    return acc;
  },{});

  const assuntos = [...new Set(
    sessoes.flatMap(s => s.assuntos)
  )];
  
  
  return {
    totalMinutos,
    quantidadeSessoes,
    minutosPorMateria,
    assuntos
  };
}

console.log(resumirEstudos([
  {
    materia: "JavaScript",
    minutos: 60,
    assuntos: ["Arrays", "Funções"]
  },
  {
    materia: "Lógica",
    minutos: 40,
    assuntos: ["Condicionais", "Laços"]
  },
  {
    materia: "JavaScript",
    minutos: 30,
    assuntos: ["Funções", "Objetos"]
  }
]));

// Esperado:
// {
//   totalMinutos: 130,
//   quantidadeSessoes: 3,
//   minutosPorMateria: {
//     JavaScript: 90,
//     Lógica: 40
//   },
//   assuntos: [
//     "Arrays",
//     "Funções",
//     "Condicionais",
//     "Laços",
//     "Objetos"
//   ]
// }