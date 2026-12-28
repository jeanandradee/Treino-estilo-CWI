/* ========================================
   B2 — SITUAÇÕES PRÁTICAS | CWI
   ========================================
   Q1 — VALIDAÇÃO DE CADASTROS (STRINGS)
   Uma empresa recebeu uma lista de e-mails
   para cadastrar novos clientes.
   REGRAS:
   - Remova espaços das extremidades.
   - Converta todos os e-mails para minúsculo.
   - Considere válido apenas o e-mail que:
     - Possua exatamente um "@"
     - Tenha pelo menos um caractere antes do "@"
     - Tenha pelo menos um caractere depois do "@"
     - Possua um ponto depois do "@"
   - Ignore os e-mails inválidos.
   - Não repita e-mails válidos.
   Retorne:
   {
     validos: array de e-mails válidos,
     quantidade: total de e-mails válidos únicos
   }
*/

function validarEmails(emails) {
  const validos = emails
    .map(email => email.trim().toLowerCase())
    .filter(email => {
      const partes = email.split("@");

      return partes.length === 2 &&
        partes[0] !== "" &&
        partes[1] !== "" &&
        partes[1].includes(".");
    });

  const unicos = [...new Set(validos)];

  return {
    validos: unicos,
    quantidade: unicos.length
  };
}

console.log(validarEmails([ " ANA@EMAIL.COM ", "joao@email.com", "ana@email.com",
 "marinaemail.com", "@email.com", "pedro@empresa.com", "carlos@empresa", " " ]));
// { validos: ["ana@email.com", "joao@email.com", "pedro@empresa.com"],  quantidade: 3 }

/* ========================================
   Q2 — ATUALIZAÇÃO DE CADASTRO (OBJETOS)
   Uma loja mantém o cadastro de seus produtos.
   Cada produto possui:
   {
     nome: "Teclado",
     preco: 100,
     estoque: 5
   }
   A loja recebeu uma lista de atualizações:
   {
     nome: "Teclado",
     preco: 120,
     estoque: 8
   }
   Crie uma função que:
   - Procure cada produto atualizado pelo nome.
   - Se já existir, atualize seu preço e estoque.
   - Se não existir, adicione o novo produto.
   - Não altere o array original.
   - Retorne o novo array atualizado.
   Atenção: produtos que não receberam atualização
   devem permanecer iguais.
*/

function atualizarProdutos(produtos, atualizacoes) {
 const resultado = produtos.map(produto => ({ ...produto }));

  for (let atualizacao of atualizacoes) {
    const indice = resultado.findIndex(
      produto => produto.nome === atualizacao.nome
    );

    if (indice !== -1) {
      resultado[indice] = {
        ...resultado[indice],
        preco: atualizacao.preco,
        estoque: atualizacao.estoque
      };
    } else {
      resultado.push({ ...atualizacao });
    }
  }

  return resultado;
}

console.log(atualizarProdutos(
  [
    { nome: "Teclado", preco: 100, estoque: 5 },
    { nome: "Mouse", preco: 50, estoque: 10 }
  ],
  [
    { nome: "Teclado", preco: 120, estoque: 8 },
    { nome: "Monitor", preco: 800, estoque: 3 }
  ]
));
// [
//   { nome: "Teclado", preco: 120, estoque: 8 },
//   { nome: "Mouse", preco: 50, estoque: 10 },
//   { nome: "Monitor", preco: 800, estoque: 3 }
// ]



/* ========================================
   Q3 — CONFERÊNCIA DE NOTAS (ARRAYS)
   Uma escola possui duas listas de notas:
   - notasAntes: notas registradas inicialmente.
   - notasDepois: notas após uma revisão.
   As posições representam o mesmo aluno.
   Crie uma função que:
   - Identifique quantas notas foram alteradas.
   - Calcule a diferença entre a soma das notas
     depois e a soma das notas antes.
   - Identifique a maior nota após a revisão.
   Retorne:
   {
     alteradas: quantidade de notas diferentes,
     diferencaTotal: diferença entre as somas,
     maiorNota: maior nota depois da revisão
   }
   Se os arrays estiverem vazios, retorne:
   {
     alteradas: 0,
     diferencaTotal: 0,
     maiorNota: null
   }
*/

function conferirNotas(notasAntes, notasDepois) {
  let alteradas = 0;
  const somaAntes = notasAntes.reduce((acc, n) => acc + n ,0);
  const somaDepois = notasDepois.reduce((acc, n) => acc + n ,0);
  let diferencaTotal = notasAntes.length === 0 ? 0 : Math.abs(somaDepois - somaAntes);
  let maiorNota = null;

  for (let i = 0; i < notasAntes.length; i++) {
    if (notasAntes[i] !== notasDepois[i]) {
      alteradas ++;
    }

    if (maiorNota === null || notasAntes[i] > maiorNota) {
      maiorNota = notasAntes[i];
    } 

    if (maiorNota === null || notasDepois[i] > maiorNota) {
    maiorNota = notasDepois[i];
    } 
  }

  return {
    alteradas,
    diferencaTotal,
    maiorNota
  };
}

console.log(conferirNotas(
  [7, 8, 6, 9],
  [7, 9, 6, 10]
));
// { alteradas: 2, diferencaTotal: 2, maiorNota: 10 }

console.log(conferirNotas([], []));
// { alteradas: 0, diferencaTotal: 0, maiorNota: null }