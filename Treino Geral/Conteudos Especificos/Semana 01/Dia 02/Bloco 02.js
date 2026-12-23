/* ========================================
   B2 — FUNDAMENTOS | CWI
   ========================================
   Q1 — HISTÓRICO DE PAGAMENTOS (JSON)
   Uma empresa armazena os pagamentos recebidos
   durante o dia em formato JSON.
   Cada pagamento possui:
   {
     cliente: "Ana",
     valor: 80,
     confirmado: true
   }
   Crie a função que:
   - Converta o JSON em array.
   - Calcule o total dos pagamentos confirmados.
   - Conte quantos pagamentos não foram confirmados.
   - Retorne:
     {
       totalConfirmado: valor,
       naoConfirmados: quantidade
     }
*/

function analisarPagamentos(dados) {
  const obj = JSON.parse(dados);
  const totalConfirmado = obj
    .filter(d => d.confirmado)
    .reduce((acc, d) => acc + d.valor ,0);

  const naoConfirmados = obj.filter(d => !d.confirmado).length;

  return {
    totalConfirmado,
    naoConfirmados
  };
}

console.log(analisarPagamentos(
  '[{"cliente":"Ana","valor":80,"confirmado":true},{"cliente":"Bruno","valor":50,"confirmado":false},{"cliente":"Carlos","valor":30,"confirmado":true}]'
));
// { totalConfirmado: 110, naoConfirmados: 1 }

console.log(analisarPagamentos('[]'));
// { totalConfirmado: 0, naoConfirmados: 0 }



/* ========================================
   Q2 — ORGANIZAÇÃO DE PEDIDOS (MATRIZ)
   Uma padaria organiza os pedidos por turno.
   Cada linha representa um turno.
   Exemplo:
   [
     ["Pão", "Bolo"],
     ["Torta", "Café", "Suco"],
     ["Salgado"]
   ]
   Crie a função que:
   - Conte o total de pedidos.
   - Conte quantos pedidos existem no segundo turno.
   - Identifique quantos turnos possuem pelo menos
     um pedido.
   - Retorne:
     {
       total: quantidade,
       segundoTurno: quantidade,
       turnosComPedidos: quantidade
     }
*/

function analisarPedidos(matriz) {
  const total = matriz.flat().length;
  const segundoTurno = matriz[1]?.length ?? 0;
  const turnosComPedidos = matriz.filter(t => t.length > 0).length;

  return {
    total,
    segundoTurno,
    turnosComPedidos
  };
}

console.log(analisarPedidos([ ["Pão", "Bolo"], ["Torta", "Café", "Suco"], ["Salgado"] ]));
// { total: 6, segundoTurno: 3, turnosComPedidos: 3 }

console.log(analisarPedidos([ [], ["Pizza"], [], ["Refrigerante", "Água"] ]));
// { total: 3, segundoTurno: 1, turnosComPedidos: 2 }

console.log(analisarPedidos([]));
// { total: 0, segundoTurno: 0, turnosComPedidos: 0 }


/* ========================================
   Q3 — HORAS DE TRABALHO (MAP)
   Uma empresa registra as horas trabalhadas
   por seus funcionários.
   Cada registro possui:
   {
     funcionario: "Ana",
     horas: 4
   }
   Um funcionário pode aparecer várias vezes.
   Crie a função que:
   - Use Map para somar as horas de cada funcionário.
   - Converta o Map em objeto.
   - Retorne o objeto com o total de horas.
   Exemplo:
   {
     Ana: 8,
     Carlos: 5
   }
*/

function totalizarHoras(registros) {
  const resultado = new Map();

  registros.forEach(registro => {
    const horas = registro.horas;
    const funcionario = registro.funcionario;

    if (resultado.has(funcionario)) {
      resultado.set(
        funcionario,
        resultado.get(funcionario) + horas
      );
    } else {
      resultado.set(funcionario, horas);
    }
  });

  return  Object.fromEntries(resultado);
}

console.log(totalizarHoras([
  { funcionario: "Ana", horas: 4 },
  { funcionario: "Carlos", horas: 5 },
  { funcionario: "Ana", horas: 4 },
  { funcionario: "Marina", horas: 6 }
]));
// { Ana: 8, Carlos: 5, Marina: 6 }

console.log(totalizarHoras([]));
// {}