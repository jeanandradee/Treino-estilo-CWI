/* ========================================
   B2 — REFORÇO DE FUNDAMENTOS
   ========================================
   Q1 — HISTÓRICO DE COMPRAS | JSON
   Uma loja recebe uma lista de compras em
   formato JSON (string).
   Cada compra possui:
   {
     cliente: "Ana",
     produto: "Arroz",
     valor: 30
   }
   - Converta o JSON em um array de objetos.
   - Calcule o valor total das compras.
   - Retorne os nomes dos clientes que realizaram
     compras acima de R$ 50.
*/


function analisarCompras(dados) {
  const obj = JSON.parse(dados);
  const total = obj.reduce((acc, d) => acc + d.valor ,0);
  const clientes = obj
    .filter(n => n.valor > 50)
    .map(n => n.cliente);

  return {
    total,
    clientes
  };
}

console.log(analisarCompras(`[
  {"cliente":"Ana","produto":"Arroz","valor":30},
  {"cliente":"Bruno","produto":"Feijão","valor":65},
  {"cliente":"Carla","produto":"Leite","valor":20},
  {"cliente":"Marina","produto":"Café","valor":80}
]`));

// Esperado: { total: 195, clientes: ["Bruno", "Marina"] }


/* ========================================
   Q2 — ORGANIZAÇÃO DE NOTAS | MATRIZES
   Uma escola registra as notas dos alunos
   em uma matriz.
   Cada linha representa um aluno e cada
   posição representa uma nota.
   - Calcule a quantidade total de notas.
   - Encontre a maior nota registrada.
   - Retorne um array com as notas maiores
     ou iguais a 7.
*/


function analisarNotas(matriz) {
  const vetor = matriz.flat();
  const quantidade = vetor.length;
  const maiorNota = Math.max(...vetor);
  const aprovadas = vetor.filter(n => n >= 7);

  return {
    quantidade,
    maiorNota,
    aprovadas
  }
}

console.log(analisarNotas([ [8, 5, 9], [6, 7, 4], [10, 8, 6] ]));
// Esperado: { quantidade: 9, maiorNota: 10, aprovadas: [8, 9, 7, 10, 8] }


/* ========================================
   Q3 — REGISTRO DE HORAS | MAP
   Uma empresa registra as horas trabalhadas
   por seus funcionários.
   Cada registro possui:
   {
     funcionario: "Ana",
     horas: 5
   }
   - Utilize Map para agrupar as horas por funcionário.
   - Some as horas quando o funcionário aparecer
     mais de uma vez.
   - Retorne um objeto com o total de horas
     de cada funcionário.
*/

function resumirHoras(registros) {
  const horasPorFuncionario = new Map();

  registros.forEach(registro => {
    const nome = registro.funcionario;
    const horas = registro.horas;

    if (horasPorFuncionario.has(nome)) {
      horasPorFuncionario.set(
        nome,
        horasPorFuncionario.get(nome) + horas
      );
    } else {
      horasPorFuncionario.set(nome, horas);
    }
  });

  return Object.fromEntries(horasPorFuncionario);
}

console.log(resumirHoras([
  { funcionario: "Ana", horas: 5 },
  { funcionario: "Carlos", horas: 7 },
  { funcionario: "Ana", horas: 3 },
  { funcionario: "Marina", horas: 6 },
  { funcionario: "Carlos", horas: 2 }
]));

// Esperado:
// {
//   Ana: 8,
//   Carlos: 9,
//   Marina: 6
// }