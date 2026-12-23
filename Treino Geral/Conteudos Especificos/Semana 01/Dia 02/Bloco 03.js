/* ========================================
   B3 — INTERPRETAÇÃO E CONSTRUÇÃO | CWI
   ========================================
   Q1 — RESUMO DO MÊS (JSON)
   Uma loja registra suas vendas em formato JSON.
   Cada venda possui:
   {
     produto: "Café",
     valor: 25,
     quantidade: 2,
     cancelada: false
   }
   Crie a função que:
   - Converta o JSON em array.
   - Calcule o valor total das vendas válidas
     (valor * quantidade).
   - Conte quantas vendas foram canceladas.
   - Retorne:
     {
       faturamento: valor total,
       canceladas: quantidade
     }
*/

function resumirVendas(dados) {
  const obj = JSON.parse(dados);
  const faturamento = obj
    .filter(d => !d.cancelada)
    .reduce((acc, d) => acc + d.valor * d.quantidade ,0);
  
  const canceladas = obj.filter(d => d.cancelada).length;

  return {
    faturamento,
    canceladas
  };
}


console.log(resumirVendas(
  '[{"produto":"Café","valor":25,"quantidade":2,"cancelada":false},{"produto":"Pão","valor":10,"quantidade":3,"cancelada":true},{"produto":"Leite","valor":8,"quantidade":4,"cancelada":false}]'
));
// { faturamento: 82, canceladas: 1 }

console.log(resumirVendas('[]'));
// { faturamento: 0, canceladas: 0 }


/* ========================================
   Q2 — CONTROLE DE ESTOQUE (MATRIZ)
   Um mercado registra a quantidade de produtos
   disponíveis em cada setor.
   Cada linha representa um setor.
   Exemplo:
   [
     [10, 5, 8],
     [4, 7],
     [12, 3, 6, 2]
   ]
   Crie a função que:
   - Calcule a quantidade total de produtos.
   - Identifique o maior estoque registrado.
   - Conte quantos setores possuem mais de
     dois produtos cadastrados.
   Retorne:
   {
     total: soma das quantidades,
     maiorEstoque: maior quantidade individual,
     setoresComMaisDeDois: quantidade de setores
   }
*/

function analisarEstoque(matriz) {
  const vetor = matriz.flat();
  const total = vetor.reduce((acc, n) => acc + n ,0);
  const maiorEstoque = matriz.length === 0 ? 0 : Math.max(...vetor);
  const setoresComMaisDeDois = matriz.filter(s => s.length > 2).length;

  return {
    total,
    maiorEstoque,
    setoresComMaisDeDois
  };
}

console.log(analisarEstoque([ [10, 5, 8], [4, 7], [12, 3, 6, 2] ]));
// { total: 57, maiorEstoque: 12, setoresComMaisDeDois: 2 }

console.log(analisarEstoque([ [5, 3], [], [8, 2, 1] ]));
// { total: 19, maiorEstoque: 8, setoresComMaisDeDois: 1 }

console.log(analisarEstoque([]));
// { total: 0, maiorEstoque: 0, setoresComMaisDeDois: 0 }


/* ========================================
   Q3 — RESUMO DE ATENDIMENTOS (MAP + SET)
   Uma clínica registra os atendimentos realizados.
   Cada registro possui:
   {
     profissional: "Marina",
     especialidade: "Dentista",
     paciente: "Ana"
   }
   Um profissional pode realizar vários atendimentos.
   Um paciente pode aparecer mais de uma vez.
   Crie a função que:
   - Use Map para contar quantos atendimentos
     cada profissional realizou.
   - Use Set para guardar os pacientes únicos.
   - Converta o Map em objeto.
   - Retorne:
     {
       atendimentos: objeto com o total por profissional,
       pacientesUnicos: array de pacientes sem repetição
     }
*/

function resumirAtendimentos(registros) {
  const atendimentos = new Map();
  const pacientesUnicos = new Set();

  registros.forEach(registro => {
    const { profissional, especialidade, paciente } = registro;

    if (atendimentos.has(profissional)) {
      atendimentos.set(
        profissional,
        atendimentos.get(profissional) +1
      );
    } else {
      atendimentos.set(profissional, 1);
    }

    pacientesUnicos.add(paciente);
  });

  return {
    atendimentos: Object.fromEntries(atendimentos),
    pacientesUnicos: [...pacientesUnicos]
  };
}


console.log(resumirAtendimentos([
  { profissional: "Marina", especialidade: "Dentista", paciente: "Ana" },
  { profissional: "Carlos", especialidade: "Clínico", paciente: "Pedro" },
  { profissional: "Marina", especialidade: "Dentista", paciente: "Ana" },
  { profissional: "João", especialidade: "Pediatra", paciente: "Lucas" },
  { profissional: "Carlos", especialidade: "Clínico", paciente: "Ana" }
]));
// {
//   atendimentos: { Marina: 2, Carlos: 2, João: 1 },
//   pacientesUnicos: ["Ana", "Pedro", "Lucas"]
// }

console.log(resumirAtendimentos([]));
// { atendimentos: {}, pacientesUnicos: [] }