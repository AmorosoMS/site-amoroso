/* Data, hora e horários de funcionamento no fuso America/Campo_Grande.
   Para testar outra data/hora, abra a página com ?agora=2026-12-25T10:00 */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.tempo = (function () {
  "use strict";

  var cfg = AMOROSO.horarios;
  var NOMES_DIA = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  var NOMES_DIA_LONGO = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Data/hora atual no fuso da loja: { data: "AAAA-MM-DD", minutos, diaSemana }
  function agora() {
    var teste = /[?&]agora=(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})/.exec(location.search);
    if (teste) {
      return { data: teste[1], minutos: (+teste[2]) * 60 + (+teste[3]), diaSemana: diaDaSemana(teste[1]) };
    }
    var partes = {};
    new Intl.DateTimeFormat("en-CA", {
      timeZone: cfg.fusoHorario, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).forEach(function (p) { partes[p.type] = p.value; });
    var data = partes.year + "-" + partes.month + "-" + partes.day;
    return { data: data, minutos: (+partes.hour) * 60 + (+partes.minute), diaSemana: diaDaSemana(data) };
  }

  function diaDaSemana(iso) {
    var p = iso.split("-");
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
  }

  function somarDias(iso, n) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
  }

  function dentro(iso, inicio, fim) {
    return (!inicio || iso >= inicio) && (!fim || iso <= fim);
  }

  function periodo(iso) {
    for (var i = 0; i < cfg.periodos.length; i++) {
      if (dentro(iso, cfg.periodos[i].inicio, cfg.periodos[i].fim)) return cfg.periodos[i];
    }
    return cfg.periodos[cfg.periodos.length - 1];
  }

  function buscar(lista, iso) {
    for (var i = 0; i < (lista || []).length; i++) if (lista[i].data === iso) return lista[i];
    return null;
  }

  function paraMin(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1]); }

  // "08:00" -> "08h"; "07:30" -> "07h30"
  function hora(hhmm) {
    var p = hhmm.split(":");
    return p[0] + "h" + (p[1] === "00" ? "" : p[1]);
  }

  function faixasTexto(faixas) {
    if (!faixas || !faixas.length) return "Fechado";
    return faixas.map(function (f) { return hora(f[0]) + " às " + hora(f[1]); }).join(" e ");
  }

  // Horário de um dia: { faixas, motivo }  (motivo = nome do feriado/exceção, se houver)
  function doDia(iso) {
    var exc = buscar(cfg.excecoes, iso);
    if (exc) return { faixas: exc.fechado ? [] : (exc.faixas || []), motivo: exc.nome || "Horário especial" };
    var per = periodo(iso);
    var fer = buscar(cfg.feriados, iso);
    if (fer && per.feriado) return { faixas: per.feriado, motivo: fer.nome || "Feriado" };
    return { faixas: per.semana[diaDaSemana(iso)] || [], motivo: null };
  }

  // Situação atual: { aberto, texto, hoje }
  function status() {
    var a = agora();
    var hoje = doDia(a.data);
    for (var i = 0; i < hoje.faixas.length; i++) {
      var ini = paraMin(hoje.faixas[i][0]), fim = paraMin(hoje.faixas[i][1]);
      if (a.minutos >= ini && a.minutos < fim) {
        return { aberto: true, texto: "Aberto agora · fecha às " + hora(hoje.faixas[i][1]), hoje: hoje };
      }
      if (a.minutos < ini) {
        return { aberto: false, texto: "Fechado agora · abre hoje às " + hora(hoje.faixas[i][0]), hoje: hoje };
      }
    }
    for (var d = 1; d <= 14; d++) {
      var iso = somarDias(a.data, d);
      var dia = doDia(iso);
      if (dia.faixas.length) {
        var quando = d === 1 ? "amanhã" : NOMES_DIA_LONGO[diaDaSemana(iso)].toLowerCase();
        return { aberto: false, texto: "Fechado agora · abre " + quando + " às " + hora(dia.faixas[0][0]), hoje: hoje };
      }
    }
    return { aberto: false, texto: "Fechado agora", hoje: hoje };
  }

  // Quadro de horários do período vigente, agrupando dias iguais.
  // Retorna [{ dias: "Segunda a sexta", horario: "08h às 20h" }, ...]
  function quadro() {
    var a = agora();
    var per = periodo(a.data);
    var ordem = [1, 2, 3, 4, 5, 6, 0];
    var grupos = [];
    ordem.forEach(function (d) {
      var txt = faixasTexto(per.semana[d]);
      var ult = grupos[grupos.length - 1];
      if (ult && ult.horario === txt) ult.dias.push(d);
      else grupos.push({ dias: [d], horario: txt });
    });
    var linhas = grupos.map(function (g) {
      var nome = g.dias.length === 1 ? NOMES_DIA[g.dias[0]]
        : NOMES_DIA[g.dias[0]] + " a " + NOMES_DIA[g.dias[g.dias.length - 1]].toLowerCase();
      return { dias: nome, horario: g.horario, domingo: g.dias.indexOf(0) >= 0 };
    });
    // "Domingos e feriados" quando o horário de feriado é igual ao de domingo
    if (per.feriado && faixasTexto(per.feriado) === faixasTexto(per.semana[0])) {
      linhas.forEach(function (l) { if (l.domingo && l.dias === "Domingo") l.dias = "Domingos e feriados"; });
    } else if (per.feriado) {
      linhas.push({ dias: "Feriados", horario: faixasTexto(per.feriado) });
    }
    return linhas;
  }

  // Próximas datas especiais (exceções) nos próximos N dias
  function avisos(dias) {
    var a = agora(), lim = somarDias(a.data, dias || 30);
    return (cfg.excecoes || []).filter(function (e) { return e.data >= a.data && e.data <= lim; })
      .sort(function (x, y) { return x.data < y.data ? -1 : 1; })
      .map(function (e) {
        var p = e.data.split("-");
        return { data: e.data, texto: p[2] + "/" + p[1] + " (" + e.nome + "): " + (e.fechado ? "fechado" : faixasTexto(e.faixas)) };
      });
  }

  // Vale para encartes, banners e campanhas: ativo e dentro do prazo
  function vigente(item) {
    if (!item || item.ativo === false) return false;
    return dentro(agora().data, item.inicio, item.fim);
  }

  return {
    agora: agora, doDia: doDia, status: status, quadro: quadro, avisos: avisos,
    vigente: vigente, faixasTexto: faixasTexto, hora: hora, somarDias: somarDias
  };
})();
