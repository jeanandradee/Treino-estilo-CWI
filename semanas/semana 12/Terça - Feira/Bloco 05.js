/* ========================================
   B5 — DESAFIO FINAL | CWI
   ========================================
   Q1 — ORGANIZANDO A ROTINA DA CASA
   Uma família utiliza um aplicativo para registrar
   as atividades realizadas durante a semana.
   Cada dia possui uma lista de atividades:
   {
     dia: "Segunda",
     atividades: [
       {
         nome: "Lavar roupa",
         responsavel: "Ana",
         minutos: 40,
         concluida: true
       },
       {
         nome: "Preparar almoço",
         responsavel: "Carlos",
         minutos: 60,
         concluida: false
       }
     ]
   }
   Você deve criar uma função que gere um relatório
   geral da rotina da família.
   REGRAS:
   1. Contar quantas atividades foram registradas
      durante a semana.
   2. Contar quantas atividades foram concluídas.
   3. Somar os minutos das atividades concluídas.
   4. Identificar o responsável que concluiu
      mais atividades.
      Se houver empate, mantenha o primeiro
      responsável que atingiu essa quantidade.
   5. Retornar os nomes das atividades pendentes,
      preservando a ordem original.
   RETORNE:
  {
     totalAtividades: número,
     atividadesConcluidas: número,
     minutosConcluidos: número,
     responsavelDestaque: string ou null,
     atividadesPendentes: array
   }
   OBSERVAÇÕES:
   - Considere somente atividades concluídas
     para definir o responsável destaque.
   - Se ninguém concluiu atividades, retorne null.
   - Não conte uma atividade duas vezes.
*/

function gerarRelatorio(semana) {
  let totalAtividades = 0;
  let atividadesConcluidas = 0;
  let minutosConcluidos = 0;
  let responsavelDestaque = null;
  let minDestaque = 0;
  let atividadesPendentes = [];

  const contagemResponsaveis = {};

  for (let { dia, atividades } of semana) {
    for (let { nome, responsavel, minutos, concluida } of atividades) {
      totalAtividades++;

      if (concluida) {
        atividadesConcluidas++;
        minutosConcluidos += minutos;

        contagemResponsaveis[responsavel] =
          (contagemResponsaveis[responsavel] || 0) + 1;

        if (
          responsavelDestaque === null ||
          contagemResponsaveis[responsavel] > minDestaque
        ) {
          minDestaque = contagemResponsaveis[responsavel];
          responsavelDestaque = responsavel;
        }
      } else {
        atividadesPendentes.push(nome);
      }
    }
  }

  return {
    totalAtividades,
    atividadesConcluidas,
    minutosConcluidos,
    responsavelDestaque,
    atividadesPendentes,
  };
}

console.log(
  gerarRelatorio([
    {
      dia: "Segunda",
      atividades: [
        {
          nome: "Lavar roupa",
          responsavel: "Ana",
          minutos: 40,
          concluida: true,
        },
        {
          nome: "Preparar almoço",
          responsavel: "Carlos",
          minutos: 60,
          concluida: false,
        },
      ],
    },
    {
      dia: "Terça",
      atividades: [
        {
          nome: "Limpar cozinha",
          responsavel: "Ana",
          minutos: 30,
          concluida: true,
        },
        {
          nome: "Fazer compras",
          responsavel: "Carlos",
          minutos: 50,
          concluida: true,
        },
      ],
    },
    {
      dia: "Quarta",
      atividades: [
        {
          nome: "Organizar quarto",
          responsavel: "Carlos",
          minutos: 35,
          concluida: true,
        },
        {
          nome: "Regar plantas",
          responsavel: "Ana",
          minutos: 15,
          concluida: false,
        },
      ],
    },
    {
      dia: "Quinta",
      atividades: [
        {
          nome: "Lavar louça",
          responsavel: "Ana",
          minutos: 20,
          concluida: true,
        },
      ],
    },
  ]),
);

// {
//   totalAtividades: 7,
//   atividadesConcluidas: 5,
//   minutosConcluidos: 175,
//   responsavelDestaque: "Ana",
//   atividadesPendentes: ["Preparar almoço", "Regar plantas"]
// }
