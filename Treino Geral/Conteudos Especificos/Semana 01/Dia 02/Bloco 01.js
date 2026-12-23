/* ========================================
   B1 — FUNDAMENTOS | CWI
   ========================================
   Q1 — CONTROLE DE DESPESAS (JSON)
   Uma pessoa registra suas despesas do mês
   em formato JSON.
   Cada despesa possui:
   {
     descricao: "Internet",
     valor: 100,
     pago: true
   }
   Crie a função que:
   - Converta o JSON em array.
   - Calcule o valor total das despesas.
   - Conte quantas despesas ainda não foram pagas.
   - Retorne:
     {
       total: valor total,
       pendentes: quantidade não paga
     }
*/

function resumirDespesas(dados) {
  const obj = JSON.parse(dados);
  const total = obj.reduce((acc, d) => acc + d.valor ,0);
  const pendentes = obj.filter(d => !d.pago).length;

  return {
    total,
    pendentes
  };
}

console.log(resumirDespesas(
  '[{"descricao":"Internet","valor":100,"pago":true},{"descricao":"Água","valor":60,"pago":false},{"descricao":"Luz","valor":90,"pago":false}]'
));  // { total: 250, pendentes: 2 }

console.log(resumirDespesas('[]'));
// { total: 0, pendentes: 0 }


/* ========================================
   Q2 — AGENDA DA SEMANA (MATRIZ)
   Uma pessoa organiza seus compromissos
   em uma matriz. Cada linha representa um dia.
   Exemplo:
   [
     ["Médico", "Mercado"],
     ["Academia"],
     ["Dentista", "Banco", "Farmácia"]
   ]
   Crie a função que:
   - Conte todos os compromissos.
   - Conte quantos compromissos existem no
     primeiro dia.
   - Retorne todos os compromissos em um array.
   Retorne:
   {
     total: quantidade total,
     primeiroDia: quantidade,
     compromissos: array completo
   }
*/

function resumirAgenda(matriz) {
  const compromissos = matriz.flat();
  const total = compromissos.length;
  const primeiroDia =  matriz[0]?.length ?? 0;

  return {
    total,
    primeiroDia,
    compromissos
  };
}

console.log(resumirAgenda([ ["Médico", "Mercado"], ["Academia"], ["Dentista", "Banco", "Farmácia"] ]));
// { total: 6, primeiroDia: 2, compromissos: ["Médico", "Mercado", "Academia", "Dentista", "Banco", "Farmácia"] }

console.log(resumirAgenda([]));
// { total: 0, primeiroDia: 0, compromissos: [] }



/* ========================================
   Q3 — LISTA DE FORNECEDORES (SET)
   Uma loja recebe uma lista com os nomes
   dos fornecedores que fizeram entregas.
   Alguns fornecedores aparecem mais de uma vez.
   Crie a função que:
   - Remova os nomes repetidos.
   - Preserve a ordem da primeira aparição.
   - Retorne a quantidade de fornecedores únicos
     e a lista sem repetições.
   Retorne:
   {
     total: quantidade de fornecedores únicos,
     fornecedores: array sem repetição
   }
*/

function organizarFornecedores(nomes) {
  const fornecedores = [...new Set(nomes)];
  return {
    total: fornecedores.length,
    fornecedores
  };
}

console.log(organizarFornecedores([ "Ana", "Carlos", "Ana", "Marina", "Carlos", "Pedro" ]));
// { total: 4, fornecedores: ["Ana", "Carlos", "Marina", "Pedro"] }

console.log(organizarFornecedores([]));
// { total: 0, fornecedores: [] }