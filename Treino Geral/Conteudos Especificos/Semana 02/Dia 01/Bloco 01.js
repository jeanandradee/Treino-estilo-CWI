/* ========================================
   B1 — FUNDAMENTOS E LÓGICA
   ========================================
   Q1 — ORGANIZAÇÃO DE NOMES (STRINGS)
   Uma empresa recebeu uma lista com nomes
   de funcionários cadastrados.
   Alguns nomes possuem espaços extras no início
   ou no final e podem estar escritos com
   letras maiúsculas ou minúsculas.
   Crie uma função que:
   - Remova os espaços extras das extremidades.
   - Padronize todos os nomes com a primeira
     letra maiúscula e o restante minúsculo.
   - Ignore nomes vazios.
   - Retorne um array com os nomes organizados.
   Exemplo:
   ["  ANA ", "cARLOS", "", " marina "]
   Resultado:
   ["Ana", "Carlos", "Marina"]
*/

function organizarNomes(nomes) {
  let resultado = [];

  for (let nome of nomes) {
    nome = nome.trim().toLowerCase();

    if (nome !== "") {
      resultado.push(nome[0].toUpperCase() + nome.slice(1, nome.length));
    }
  }

  return resultado;
}

console.log(organizarNomes([ "  ANA ", "cARLOS", "", " marina ", "PEDRO" ]));
// ["Ana", "Carlos", "Marina", "Pedro"]

console.log(organizarNomes(["", "   ", "joÃO"]));
// ["João"]

/* ========================================
   Q2 — RESUMO DE FUNCIONÁRIOS (OBJETOS)
   Uma empresa mantém um cadastro de funcionários.
   Cada funcionário possui:
   {
     nome: "Ana",
     salario: 2500,
     ativo: true
   }
   Crie uma função que:
   - Conte quantos funcionários estão ativos.
   - Calcule a média salarial de todos os funcionários.
   - Identifique o funcionário com o maior salário.
   - Retorne:
     {
       ativos: quantidade,
       mediaSalarial: valor,
       maiorSalario: nome do funcionário
     }
   Se a lista estiver vazia, retorne:
   {
     ativos: 0,
     mediaSalarial: 0,
     maiorSalario: null
   }
*/

function resumirFuncionarios(funcionarios) {
  const ativos = funcionarios.filter(f => f.ativo).length;
  const soma = funcionarios.reduce((acc, f) => acc + f.salario ,0);
  const mediaSalarial = funcionarios.length === 0 ? 0 : soma / funcionarios.length;
  const maiorSalario = funcionarios.length === 0 ? null :
    funcionarios.reduce((atual, proximo) => {
      return atual.salario > proximo.salario
        ? atual
        : proximo;
    }).nome;

  return {
    ativos,
    mediaSalarial,
    maiorSalario
  };
}

console.log(resumirFuncionarios([ { nome: "Ana", salario: 2500, ativo: true },
 { nome: "Carlos", salario: 3000, ativo: false }, { nome: "Marina", salario: 3500, ativo: true } ]));
// { ativos: 2, mediaSalarial: 3000, maiorSalario: "Marina" }

console.log(resumirFuncionarios([]));
// { ativos: 0, mediaSalarial: 0, maiorSalario: null }


/* ========================================
   Q3 — COMPARAÇÃO DE ESTOQUE (ARRAYS)
   Uma loja possui duas listas:
   - estoqueAtual: produtos disponíveis.
   - estoqueMinimo: produtos que precisam
     ser repostos.
   Os nomes dos produtos podem aparecer
   nas duas listas.
   Crie uma função que:
   - Identifique os produtos que aparecem
     nas duas listas.
   - Identifique os produtos que estão no
     estoque atual, mas não estão na lista mínima.
   - Retorne:
     {
       repor: produtos presentes nas duas listas,
       disponiveis: produtos apenas no estoque atual
     }
*/

function compararEstoque(estoqueAtual, estoqueMinimo) {
  const repor = estoqueAtual.filter(produto => estoqueMinimo.includes(produto));
  const disponiveis = estoqueAtual.filter(produto => !estoqueMinimo.includes(produto));

  return {
    repor,
    disponiveis
  };
}

console.log(compararEstoque( ["Arroz", "Feijão", "Leite", "Café"], ["Arroz", "Leite", "Açúcar"] ));
// { repor: ["Arroz", "Leite"], disponiveis: ["Feijão", "Café"] }

console.log(compararEstoque([], ["Arroz"]));
// { repor: [], disponiveis: [] }