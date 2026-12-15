/* ==========================================================================
   HORÁRIOS DE FUNCIONAMENTO
   Fuso horário: America/Campo_Grande (Mato Grosso do Sul).

   Como funciona:
   - "periodos": cada período vale de "inicio" até "fim" (datas no formato AAAA-MM-DD).
     Use null para "sem data". Para mudar o horário a partir de um dia, feche o período
     atual com "fim" e crie um novo período com "inicio".
   - "semana": dias da semana de 0 (domingo) a 6 (sábado). Cada dia tem uma lista de
     faixas ["abre", "fecha"]. Lista vazia [] = fechado.
   - "feriado": horário usado nas datas cadastradas em "feriados".
   - "feriados": datas de feriado (usam o horário de feriado do período).
   - "excecoes": datas com horário especial. fechado: true = não abre.
     Ou informe "faixas": [["07:30", "12:00"]] para um horário diferente.
   ========================================================================== */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.horarios = {
  fusoHorario: "America/Campo_Grande",

  periodos: [
    {
      // Horário do perfil do Instagram, válido até 13/12/2026
      inicio: null,
      fim: "2026-12-13",
      semana: {
        0: [["07:30", "13:00"]],
        1: [["07:30", "20:00"]],
        2: [["07:30", "20:00"]],
        3: [["07:30", "20:00"]],
        4: [["07:30", "20:00"]],
        5: [["07:30", "20:00"]],
        6: [["07:30", "20:00"]]
      },
      feriado: null
    },
    {
      // Comunicado oficial: a partir de 14/12/2026
      inicio: "2026-12-14",
      fim: null,
      semana: {
        0: [["07:30", "13:00"]],
        1: [["08:00", "20:00"]],
        2: [["08:00", "20:00"]],
        3: [["08:00", "20:00"]],
        4: [["08:00", "20:00"]],
        5: [["08:00", "20:00"]],
        6: [["07:30", "20:00"]]
      },
      feriado: [["07:30", "13:00"]]
    }
  ],

  // PENDENTE: cadastrar os feriados em que o mercado abre com horário de feriado.
  // Exemplo: { data: "2027-04-21", nome: "Tiradentes" },
  feriados: [],

  excecoes: [
    { data: "2026-12-25", nome: "Natal", fechado: true },
    { data: "2027-01-01", nome: "Confraternização Universal", fechado: true }
  ]
};
