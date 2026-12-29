/* Revisor ICMS-ST — interface */
(function (global) {
  'use strict';
  const U = global.RST_U, L = global.RST_LEGAL, E = global.RST_ENGINE, P = global.RST_PARSERS, ST = global.RST_STORE, R = global.RST_REPORTS;
  const $ = (s, el = document) => el.querySelector(s);
  const h = U.esc;

  /* ---------- Ícones ---------- */
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    upload: '<path d="M12 16V4m0 0l-4 4m4-4l4 4"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    checklist: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>',
    download: '<path d="M12 4v12m0 0l-4-4m4 4l4-4"/><path d="M4 20h16"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    alert: '<path d="M12 3l9.5 17H2.5z"/><path d="M12 10v4M12 17h.01"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h3"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    logo: '<path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4"/><path d="M13 3v5h5v2"/><circle cx="16.5" cy="16.5" r="3.5"/><path d="M19 19l2.5 2.5"/>',
    save: '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M8 3v5h7M8 21v-7h8v7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    chevrons: '<path d="M11 17l-5-5 5-5M18 17l-5-5 5-5"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'
  };
  const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  const VIEWS = [
    { id: 'painel', nome: 'Painel', icon: 'grid' },
    { id: 'importar', nome: 'Importar', icon: 'upload' },
    { id: 'revisao', nome: 'Revisão', icon: 'checklist' },
    { id: 'notas', nome: 'Notas e itens', icon: 'file' },
    { id: 'daems', nome: 'Recolhimentos (DAEMS)', icon: 'save' },
    { id: 'vendas', nome: 'Vendas × ST', icon: 'layers' },
    { id: 'empresas', nome: 'Empresas', icon: 'building' },
    { id: 'tabelas', nome: 'Tabelas e regras', icon: 'sliders' },
    { id: 'ajuda', nome: 'Como usar', icon: 'help' }
  ];
  const TIPO_DOC = { previa: 'Relatório de prévia', itens: 'Memória de cálculo', cnpj: 'Cartão CNPJ', nfe: 'XML da NF-e', saidas: 'Registro de Saídas', simples: 'Controle do Simples', entradas: 'Notas de entrada' };
  const MAKRO = ['saidas', 'simples', 'entradas'];
  const PAGE = 50;

  // sel: achados marcados na Revisão; selNotas, selItens e selEnt: notas, itens cobrados e itens escriturados marcados em Notas e itens.
  // pag, filtro e grp guardam os ids da página, do filtro e de cada grupo da última lista desenhada (para "selecionar todos").
  const App = { state: null, model: null, ui: null, sel: new Set(), selNotas: new Set(), selItens: new Set(), selEnt: new Set(), pag: {}, filtro: {}, grp: {}, destLote: 'uso_consumo', lastImport: null, reqOpts: null };

  function defaultUI() {
    return {
      view: 'painel', empresa: '', ref: '',
      rev: { q: '', termos: [], tipo: '', forca: ['forte', 'moderada', 'atencao'], regra: '', status: '', uf: '', min: '', page: 1, sort: 'forca' },
      notas: { q: '', termos: [], tipo: '', achados: false, page: 1, modo: 'notas', soSel: false },
      itens: { q: '', termos: [], tipo: '', revisao: '', esc: '', agrupar: '', ordem: 'az', page: 1, abertos: [], soSel: false },
      memoria: { tipo: 'ST', q: '', termos: [], revisao: '', agrupar: '', filtros: {}, sort: null, vazias: false, page: 1, fechados: [] },
      ent: { q: '', termos: [], classe: '', origem: '', cob: '', page: 1, soSel: false },
      docs: { kind: '' },
      vendas: { q: '', termos: [], sit: '' }
    };
  }

  /* ---------- Helpers ---------- */
  // "apelido" é o nome que o usuário dá à empresa dentro do app (para diferenciar empresas de mesmo nome fantasia)
  const nomeCurto = c => c ? (String(c.apelido || '').trim() || c.nomeFantasia || c.razaoSocial || 'Empresa sem nome') : 'Sem empresa';
  const inScope = x => (!App.ui.empresa || x.companyId === App.ui.empresa) && (!App.ui.ref || x.referencia === App.ui.ref);
  const tipoPill = (tipo, cod) => `<span class="pill ${tipo === 'ST' ? 'st' : tipo === 'EQ' ? 'eq' : 'neutro'}">${tipo === 'ST' ? 'ST' : tipo === 'EQ' ? 'EQ' : h(tipo)}${cod ? ' · ' + h(cod) : ''}</span>`;
  const forcaPill = f => `<span class="pill ${f}"><span class="dot ${f}"></span>${L.FORCAS[f].nome}</span>`;
  const statusPill = s => `<span class="pill ${s === 'deferido' ? 'ok' : s === 'indeferido' ? 'forte' : s === 'solicitado' || s === 'pedir' ? 'atencao' : 'neutro'}">${h(L.STATUS[s] || s)}</span>`;
  const ncmCest = (ncm, cest) => [ncm ? 'NCM ' + U.fmtNCM(ncm) : '', U.fmtCEST(cest) ? 'CEST ' + U.fmtCEST(cest) : ''].filter(Boolean).join(' · ');
  const opt = (v, label, cur) => `<option value="${h(v)}" ${String(cur) === String(v) ? 'selected' : ''}>${h(label)}</option>`;

  function toast(msg, type = '', ms = 4200) {
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.innerHTML = `${ic(type === 'err' ? 'alert' : type === 'ok' ? 'check' : 'info')}<div>${msg}</div>`;
    $('#toasts').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 320); }, ms);
  }

  const savePrefs = U.debounce(() => ST.prefSet('ui', { view: App.ui.view, empresa: App.ui.empresa, ref: App.ui.ref, rev: Object.assign({}, App.ui.rev, { page: 1 }), notas: Object.assign({}, App.ui.notas, { page: 1, soSel: false }), itens: Object.assign({}, App.ui.itens, { page: 1, abertos: [], soSel: false }), memoria: Object.assign({}, App.ui.memoria, { page: 1, fechados: [] }), ent: Object.assign({}, App.ui.ent, { page: 1, soSel: false }), vendas: App.ui.vendas }), 300);

  /* ---------- Busca com vários valores (multisseleção na barra de busca) ---------- */
  /** Termos da busca: as etiquetas fixadas e o que está digitado. Aparece o que tiver qualquer um deles. */
  const termosDe = f => U.uniq((f.termos || []).concat(U.termosBusca(f.q)));
  const buscaDe = f => U.buscaMulti(termosDe(f));
  function chipsHTML(grp) {
    const ts = App.ui[grp].termos || [];
    return ts.map((t, i) => `<span class="ms-chip" title="${h(t)}">${h(t)}<button type="button" data-act="ms-rm" data-g="${grp}" data-i="${i}" title="Remover" aria-label="Remover ${h(t)}">${ic('x')}</button></span>`).join('')
      + (ts.length > 1 ? `<button type="button" class="ms-limpar" data-act="ms-clear" data-g="${grp}">limpar</button>` : '');
  }
  /** Barra de busca que aceita vários valores: Enter fixa o valor digitado como etiqueta; ";" ou vírgula separam; uma lista colada vira várias etiquetas. */
  function buscaHTML(grp, placeholder, aria) {
    return `<div class="search ms" data-ms="${grp}">${ic('search')}<div class="ms-box"><span class="ms-chips">${chipsHTML(grp)}</span><input type="search" data-f="${grp}.q" value="${h(App.ui[grp].q)}" placeholder="${h(placeholder)}" aria-label="${h(aria)}" title="Vários valores de uma vez: tecle Enter depois de cada um, separe com ; ou vírgula, ou cole uma lista (ex.: números de NF copiados do Excel). Aparece o que tiver qualquer um deles."></div></div>`;
  }
  function atualizarChips(grp) { const el = document.querySelector(`.search.ms[data-ms="${grp}"] .ms-chips`); if (el) el.innerHTML = chipsHTML(grp); }
  /** Redesenha o resultado da lista do grupo de filtros. */
  function renderGrupo(grp) {
    if (grp === 'rev') renderRevResults();
    else if (grp === 'itens') { App.ui.itens.abertos = []; renderItensResults(); }
    else if (grp === 'memoria') { App.ui.memoria.fechados = []; renderMemoriaResults(); }
    else if (grp === 'ent') renderEntradasResults();
    else if (grp === 'vendas') renderVendasResults();
    else renderNotasResults();
  }
  /** Fixa como etiquetas os valores digitados ou colados na busca. */
  function fixarTermos(grp, texto) {
    const novos = U.termosBusca(texto);
    if (!novos.length) return false;
    const f = App.ui[grp];
    f.termos = U.uniq((f.termos || []).concat(novos));
    f.q = '';
    const inp = document.querySelector(`[data-f="${grp}.q"]`);
    if (inp) inp.value = '';
    f.page = 1; savePrefs(); atualizarChips(grp); renderGrupo(grp);
    return true;
  }

  /* ---------- Seleção de várias notas e itens ---------- */
  const selSet = t => t === 'notas' ? App.selNotas : t === 'itens' ? App.selItens : App.selEnt;
  function renderSel(t) { if (t === 'notas') renderNotasResults(); else if (t === 'itens') renderItensResults(); else renderEntradasResults(); }
  const ckCel = (t, id, on, label) => `<td class="ck"><label><input type="checkbox" data-mk="${t}" data-id="${h(id)}" ${on ? 'checked' : ''} aria-label="${h(label || 'Selecionar')}"></label></td>`;
  const ckTodos = (t, on) => `<th class="ck"><label><input type="checkbox" data-mkall="${t}" ${on ? 'checked' : ''} aria-label="Selecionar todos desta página" title="Selecionar todos desta página"></label></th>`;
  /** Caixa de um grupo (todas as linhas dele): marcada se todas estão selecionadas, "parcial" se só algumas. */
  const ckGrupo = (t, k, ids, label) => { const n = ids.filter(id => selSet(t).has(id)).length; return `<label><input type="checkbox" data-mkgrp="${t}" data-k="${h(k)}" ${n && n === ids.length ? 'checked' : ''} ${n && n < ids.length ? 'data-ind="1"' : ''} aria-label="${h(label)}" title="${h(label)}"></label>`; };
  const marcarParciais = box => box.querySelectorAll('input[data-ind]').forEach(cb => { cb.indeterminate = true; });
  const destOpts = () => Object.entries(L.DESTINACOES).map(([k, v]) => opt(k, k === '' ? 'Automático' : v, App.destLote)).join('');
  const persist = U.debounce(() => ST.save(App.state).then(updateStorageInfo), 350);

  function recompute() {
    try { App.model = E.build(App.state); }
    catch (e) { console.error(e); toast('Erro ao analisar os dados: ' + h(e.message), 'err', 8000); App.model = E.build(ST.estadoInicial()); }
    if (App.ui.empresa && !App.model.companies.has(App.ui.empresa)) App.ui.empresa = '';
  }
  function commit(opts = {}) {
    recompute();
    persist();
    if (opts.render !== false) renderAll();
  }

  /* ---------- Tema ---------- */
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  }
  /* ---------- Menu lateral retrátil ---------- */
  function aplicarMenu(recolhido) {
    const app = $('.app');
    if (app) app.classList.toggle('menu-recolhido', !!recolhido);
    const b = $('#menu-toggle');
    if (b) {
      b.setAttribute('aria-expanded', recolhido ? 'false' : 'true');
      b.title = recolhido ? 'Expandir menu' : 'Recolher menu';
      const lbl = b.querySelector('.lbl');
      if (lbl) lbl.textContent = recolhido ? 'Expandir menu' : 'Recolher menu';
    }
  }
  function effectiveTheme() {
    const t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  /* ============================================================
   * Renderização principal
   * ============================================================ */
  function renderAll() {
    renderNav();
    renderScope();
    const v = VIEWS.find(x => x.id === App.ui.view) || VIEWS[0];
    $('#view-title').textContent = v.nome;
    document.title = `${v.nome} · Revisor ICMS-ST`;
    const fn = { painel: viewPainel, importar: viewImportar, revisao: viewRevisao, notas: viewNotas, vendas: viewVendas, daems: viewDaems, empresas: viewEmpresas, tabelas: viewTabelas, ajuda: viewAjuda }[v.id];
    $('#view').innerHTML = fn();
    if (v.id === 'revisao') renderRevResults();
    if (v.id === 'notas') renderNotasView();
    if (v.id === 'vendas') renderVendasResults();
    updateStorageInfo();
  }

  /** Resultado da tela "Notas e itens" conforme o modo (notas, itens ou memória de cálculo). */
  function renderNotasView() {
    const modo = App.ui.notas.modo;
    if (modo === 'itens') renderItensResults();
    else if (modo === 'memoria') renderMemoriaResults();
    else if (modo === 'entradas') renderEntradasResults();
    else renderNotasResults();
  }

  function renderNav() {
    const n = App.model.findings.filter(f => inScope(f) && f.forca === 'forte' && f.status === 'novo' && f.valorRevisar > 0).length;
    $('#nav').innerHTML = VIEWS.map(v => `<button type="button" data-view="${v.id}" class="${App.ui.view === v.id ? 'active' : ''}" ${App.ui.view === v.id ? 'aria-current="page"' : ''} title="${h(v.nome)}">${ic(v.icon)}<span class="lbl">${h(v.nome)}</span>${v.id === 'revisao' && n ? `<span class="count" title="Achados fortes a analisar">${n}</span>` : ''}</button>`).join('');
  }

  function renderScope() {
    const comps = [...App.model.companies.values()].sort((a, b) => nomeCurto(a).localeCompare(nomeCurto(b)));
    $('#scope-empresa').innerHTML = opt('', 'Todas as empresas', App.ui.empresa) + comps.map(c => opt(c.id, nomeCurto(c), App.ui.empresa)).join('');
    const refsVendas = App.state.docs.filter(d => MAKRO.includes(d.kind) &&(!App.ui.empresa || (d.link && d.link.companyId === App.ui.empresa))).map(d => (d.link && d.link.referencia) || d.data.referencia);
    const refs = U.uniq(App.model.charges.filter(c => !App.ui.empresa || c.companyId === App.ui.empresa).map(c => c.referencia).concat(refsVendas).filter(Boolean)).sort().reverse();
    if (App.ui.ref && !refs.includes(App.ui.ref)) refs.unshift(App.ui.ref);
    $('#scope-ref').innerHTML = opt('', 'Todas as referências', App.ui.ref) + refs.map(r => opt(r, 'Ref. ' + U.refLabel(r), App.ui.ref)).join('');
  }

  function updateStorageInfo() {
    const el = $('#storage-info');
    if (!el || !App.state) return;
    const modo = { indexeddb: 'neste navegador', localstorage: 'neste navegador (modo simples)', memoria: 'somente nesta sessão — faça backup' }[ST.modo()] || '';
    el.innerHTML = `Dados salvos ${h(modo)} · ${App.state.docs.length} documento(s)${App.state.ultimoBackup ? `<br>Último backup: ${h(U.brDate(App.state.ultimoBackup))}` : ''}`;
  }

  function setView(view, extra = {}) {
    App.ui.view = view;
    if (('empresa' in extra && (extra.empresa || '') !== App.ui.empresa) || ('ref' in extra && (extra.ref || '') !== App.ui.ref)) limparSelecoes();
    if ('empresa' in extra) App.ui.empresa = extra.empresa || '';
    if ('ref' in extra) App.ui.ref = extra.ref || '';
    if (extra.regra !== undefined) { App.ui.rev.regra = extra.regra; App.ui.rev.page = 1; }
    if (extra.forca) { App.ui.rev.forca = [extra.forca]; App.ui.rev.page = 1; }
    savePrefs();
    closeDrawer();
    renderAll();
    global.scrollTo({ top: 0 });
  }

  /* ============================================================
   * Painel
   * ============================================================ */
  function emptyHome() {
    return `<div class="card empty">
      <div class="ico">${ic('logo')}</div>
      <h3>Revise as cobranças de ICMS-ST e de Equalização da SEFAZ/MS</h3>
      <p>Importe os relatórios de prévia, as memórias de cálculo e o cartão CNPJ das suas empresas. O sistema confere item a item, aponta duplicidades e erros e monta o pedido de revisão com base legal e fundamentação.</p>
      <div class="row" style="justify-content:center"><button class="btn primary" type="button" data-act="pick-files">${ic('upload')} Importar arquivos</button><button class="btn" type="button" data-go="ajuda">${ic('help')} Como usar</button></div>
      <div class="how">
        <div class="card"><span class="n">1</span><b>Importe</b><span class="muted small">Relatório de Prévia (PDF), tela "Dados da Nota" (Excel, PDF ou colagem), memória de cálculo do ST (planilha ou colagem), XML da NF-e e cartão CNPJ.</span></div>
        <div class="card"><span class="n">2</span><b>Revise</b><span class="muted small">Duplicidade ST × Equalização, cálculo, MVA, crédito, CEST, destinação dos produtos, isenção de ME e outras checagens.</span></div>
        <div class="card"><span class="n">3</span><b>Peça a revisão</b><span class="muted small">Relatório com base legal e fundamentação, requerimento em Word e lista das NFs para desvincular no e-Fazenda.</span></div>
      </div>
    </div>`;
  }

  function viewPainel() {
    const m = App.model;
    if (!App.state.docs.length && !App.state.companies.length) return emptyHome();
    const chs = m.charges.filter(inScope);
    const fs = m.findings.filter(inScope).filter(f => !['descartado', 'indeferido'].includes(f.status));
    const rev = { forte: 0, moderada: 0, atencao: 0 };
    chs.forEach(c => { rev.forte += c.revisao.forte; rev.moderada += c.revisao.moderada; rev.atencao += c.revisao.atencao; });
    rev.total = rev.forte + rev.moderada + rev.atencao;
    const cobST = U.sum(chs.filter(c => c.tipo === 'ST'), c => c.valorICMS);
    const cobEQ = U.sum(chs.filter(c => c.tipo === 'EQ'), c => c.valorICMS);
    const cobTot = U.sum(chs, c => c.valorICMS);
    const nfKeys = U.uniq(chs.map(c => c.nfKey));
    const ambos = nfKeys.filter(k => chs.some(c => c.nfKey === k && c.tipo === 'ST') && chs.some(c => c.nfKey === k && c.tipo === 'EQ'));
    const conferidas = chs.filter(c => c.itens.length).length;
    const dupSTEQ = fs.filter(f => f.ruleId === 'DUP_ST_EQ' || f.ruleId === 'DUP_BASES');
    const dupOutras = fs.filter(f => ['DUP_PERIODO', 'DUP_ITEM', 'ST_RETIDO'].includes(f.ruleId));
    const den = Math.max(cobTot, rev.total, 1);
    const w = k => (rev[k] / den * 100).toFixed(2);
    const stats = m.stats.filter(s => inScope(s)).sort((a, b) => String(b.referencia).localeCompare(String(a.referencia)) || nomeCurto(m.companies.get(a.companyId)).localeCompare(nomeCurto(m.companies.get(b.companyId))));
    const pend = m.pend.filter(p => (!App.ui.empresa || !p.companyId || p.companyId === App.ui.empresa) && (!App.ui.ref || !p.referencia || p.referencia === App.ui.ref));
    const porRegra = Object.entries(U.groupBy(fs, f => f.ruleId)).map(([rid, l]) => ({ rid, n: l.length, v: U.sum(l, f => f.valorRevisar), forca: L.REGRAS[rid].forca })).sort((a, b) => b.v - a.v);
    const sumBases = ambos.map(k => m.nfsByKey.get(k)).filter(Boolean);
    const okBases = sumBases.filter(nf => { const cs = nf.charges.filter(inScope); return cs.every(c => c.itens.length) && Math.abs(U.sum(cs, c => c.somaBase) - nf.valorNF) <= 1; }).length;

    return `<div class="stack">
      <div class="card hero">
        <div>
          <div class="muted small">Potencial de revisão no escopo selecionado</div>
          <div class="big">${U.brl(rev.total)}</div>
          <p class="lead">${cobTot ? U.fmt(rev.total / cobTot * 100, 1) + '% de ' + U.brl(cobTot) + ' cobrados' : 'Nenhuma cobrança importada'} · ${fs.length} achado(s) em ${nfKeys.length} nota(s)</p>
          <div class="stackbar" style="margin-top:14px" title="Proporção do valor cobrado"><span class="forte" style="width:${w('forte')}%"></span><span class="moderada" style="width:${w('moderada')}%"></span><span class="atencao" style="width:${w('atencao')}%"></span></div>
          <div class="legend"><span><i class="dot forte"></i>Forte ${U.brl(rev.forte)}</span><span><i class="dot moderada"></i>Moderada ${U.brl(rev.moderada)}</span><span><i class="dot atencao"></i>Atenção ${U.brl(rev.atencao)}</span></div>
        </div>
        <div class="stack">
          <div class="callout ${dupSTEQ.length ? 'warn' : 'ok'}"><b>Duplicidade ST × Equalização:</b> ${dupSTEQ.length ? `${dupSTEQ.length} ocorrência(s), ${U.brl(U.sum(dupSTEQ, f => f.valorRevisar))} a revisar.` : ambos.length ? `nenhuma encontrada. ${ambos.length} NF foram cobradas nos dois tributos e, em ${okBases}, a soma das bases bate com o valor da nota (itens distintos em cada cobrança).` : 'nenhuma NF foi cobrada nos dois tributos no escopo.'}${dupOutras.length ? `<br><b>Outras duplicidades:</b> ${dupOutras.length} (períodos, linhas repetidas ou ST já retido).` : ''}</div>
          <div class="row"><button class="btn primary" type="button" data-go="revisao">${ic('checklist')} Ver itens para revisão</button><button class="btn" type="button" data-act="open-req">${ic('doc')} Gerar requerimento</button></div>
        </div>
      </div>

      <div class="kpis">
        <div class="card kpi forte"><div class="lb"><i class="dot forte"></i>Indício forte</div><div class="vl">${U.brl(rev.forte)}</div><div class="sb">base legal direta · pedir revisão</div></div>
        <div class="card kpi moderada"><div class="lb"><i class="dot moderada"></i>Moderado</div><div class="vl">${U.brl(rev.moderada)}</div><div class="sb">depende de documento ou confirmação</div></div>
        <div class="card kpi neutro"><div class="lb">ICMS-ST cobrado (333)</div><div class="vl">${U.brl(cobST)}</div><div class="sb">${U.uniq(chs.filter(c => c.tipo === 'ST').map(c => c.nfKey)).length} NF</div></div>
        <div class="card kpi neutro"><div class="lb">Equalização cobrada (349)</div><div class="vl">${U.brl(cobEQ)}</div><div class="sb">${U.uniq(chs.filter(c => c.tipo === 'EQ').map(c => c.nfKey)).length} NF</div></div>
        <div class="card kpi ${conferidas === chs.length ? 'ok' : 'atencao'}"><div class="lb">Cobranças conferidas item a item</div><div class="vl">${conferidas}/${chs.length}</div><div class="sb">${chs.length - conferidas ? `${chs.length - conferidas} sem memória de cálculo` : 'todas com memória de cálculo'}</div></div>
      </div>

      <div class="card">
        <div class="card-head"><h3>Por empresa e referência</h3><div class="sp"><button class="btn sm" type="button" data-go="empresas">${ic('building')} Empresas</button></div></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Empresa</th><th>Ref.</th><th class="num">ICMS-ST</th><th class="num">Equalização</th><th class="num">Forte</th><th class="num">Moderada</th><th class="num">Atenção</th><th class="num">NF</th><th></th></tr></thead>
          <tbody>${stats.length ? stats.map(s => {
            const c = m.companies.get(s.companyId);
            return `<tr><td><b>${h(nomeCurto(c))}</b><div class="sub">${h(c ? U.fmtCNPJ(c.cnpj) || ('IE ' + (c.ie || '—')) : 'Defina a empresa')}</div></td><td>${h(U.refLabel(s.referencia))}</td>
              <td class="num">${U.brl(s.cobrado.ST)}</td><td class="num">${U.brl(s.cobrado.EQ)}</td>
              <td class="num" style="color:var(--forte)">${U.brl(s.revisar.forte)}</td><td class="num" style="color:var(--moderada)">${U.brl(s.revisar.moderada)}</td><td class="num" style="color:var(--atencao)">${U.brl(s.revisar.atencao)}</td>
              <td class="num">${s.notas.size}</td>
              <td class="nowrap"><button class="btn sm" type="button" data-go="revisao" data-empresa="${h(s.companyId || '')}" data-ref="${h(s.referencia)}">Revisar</button> <button class="btn sm ghost" type="button" data-act="open-req" data-cid="${h(s.companyId || '')}" data-ref="${h(s.referencia)}">${ic('doc')}</button></td></tr>`;
          }).join('') : '<tr class="empty-row"><td colspan="9">Nenhuma cobrança no escopo.</td></tr>'}</tbody>
        </table></div>
      </div>

      <div class="grid g2">
        <div class="card">
          <div class="card-head"><h3>Pendências</h3><span class="pill ${pend.length ? 'moderada' : 'ok'}">${pend.length}</span></div>
          <div class="list">${pend.length ? pend.slice(0, 14).map(p => `<div class="li"><span class="ic ${p.nivel}">${ic(p.nivel === 'info' ? 'info' : 'alert')}</span><div class="small">${h(p.texto)}</div></div>`).join('') + (pend.length > 14 ? `<div class="li small muted">e mais ${pend.length - 14}…</div>` : '') : `<div class="li"><span class="ic ok">${ic('check')}</span><div class="small">Tudo conferido: todas as cobranças têm memória de cálculo e as somas batem.</div></div>`}</div>
        </div>
        <div class="card">
          <div class="card-head"><h3>Achados por tipo</h3></div>
          <div class="list">${porRegra.length ? porRegra.map(r => `<div class="li" style="align-items:center"><i class="dot ${r.forca}"></i><a href="#" data-go="revisao" data-regra="${r.rid}" style="color:inherit;text-decoration:none" class="small"><b>${h(L.REGRAS[r.rid].nome)}</b> · ${r.n}</a><span class="num small" style="margin-left:auto">${U.brl(r.v)}</span></div>`).join('') : '<div class="li small muted">Nenhum achado ainda. Importe as memórias de cálculo para a conferência item a item.</div>'}</div>
        </div>
      </div>

      <div class="card card-pad">
        <h3>Rito da revisão na SEFAZ/MS (Res. SEFAZ nº 3.033/2019)</h3>
        <ul class="steps small">
          <li>Pedido eletrônico no e-Fazenda, módulo <b>Informações Fiscais</b> — <b>uma única solicitação por mês de referência e por tributo</b>: consolide tudo antes de enviar.</li>
          <li>Feito <b>até o vencimento</b>, as NFs contestadas ficam desvinculadas da cobrança até a decisão; o DAEMS do restante é gerado automaticamente.</li>
          <li>O pedido não suspende a cobrança; a decisão sai em até <b>15 dias úteis</b>. Novos pedidos ou reconsideração: <b>e-SAP</b> com documentos anexos.</li>
          <li>Valores já pagos: restituição do indébito pelo e-SAP (Res. SEFAZ nº 3.426/2025; CTN, art. 165).</li>
        </ul>
      </div>
    </div>`;
  }

  /* ============================================================
   * Importar
   * ============================================================ */
  function docInfo(d) {
    const m = App.model;
    let companyId = d.link && d.link.companyId, ref = '', tipo = '', nf = '', itens = '', valor = null, vinc = '', vincOk = true, partes = '';
    if (d.kind === 'previa') { ref = d.data.referencia; tipo = d.data.tipo; nf = `${d.data.notas.length} NF`; valor = d.data.totalValorICMS || U.sum(d.data.notas, n => n.valorICMS); vinc = 'Empresa'; }
    if (d.kind === 'itens') {
      const ch = m.chargesById.get(m.docCharge.get(d.id));
      tipo = (ch && ch.tipo) || d.data.tipo || '';
      nf = 'NF ' + ((ch && ch.numero) || d.data.nota.numero || '?');
      itens = d.data.linhas.length; valor = U.sum(d.data.linhas, l => l.icms);
      // itens da tela "Dados da Nota" presentes neste arquivo (pela numeração "Visualizando a - b de N"), em faixas contínuas
      const tot = d.data.totalLinhasDeclarado || 0;
      const ps = tot ? [...new Set(d.data.linhas.map(l => l.pos).filter(Boolean))].sort((a, b) => a - b) : [];
      if (ps.length) {
        const fx = [];
        ps.forEach(p => { const u = fx[fx.length - 1]; if (u && p === u.ate + 1) u.ate = p; else fx.push({ de: p, ate: p }); });
        partes = fx.length === 1 && fx[0].de === 1 && fx[0].ate >= tot ? `todos os ${tot} itens` : `itens ${fx.map(f => f.de === f.ate ? f.de : `${f.de}–${f.ate}`).join(', ')} de ${tot}`;
      }
      if (ch) { companyId = ch.companyId; ref = ch.referencia; vincOk = ch.origem === 'previa'; vinc = vincOk ? 'Prévia' : 'Sem prévia'; }
      else { vincOk = false; vinc = 'Não vinculado'; }
    }
    if (d.kind === 'nfe') { nf = 'NF ' + d.data.numero; itens = d.data.itens.length; valor = d.data.valorNF; const nfm = m.nfs.find(x => x.xml && x.xml.id === d.id); vincOk = !!nfm; vinc = nfm ? 'Cobrança' : 'Sem cobrança'; if (nfm) companyId = nfm.companyId; }
    if (d.kind === 'cnpj') { nf = U.fmtCNPJ(d.data.cnpj); vinc = 'Empresa'; }
    if (MAKRO.includes(d.kind)) {
      ref = (d.link && d.link.referencia) || d.data.referencia;
      if (d.kind === 'saidas') { itens = d.data.linhas.length; nf = `${d.data.nProdutos} produto(s)`; valor = d.data.total; }
      else if (d.kind === 'entradas') { itens = d.data.nItens; nf = `${d.data.nNotas} NF de entrada`; valor = d.data.total; }
      else { valor = d.data.receita; nf = `${d.data.notas} NF`; }
      vincOk = !!companyId; vinc = companyId ? 'Empresa' : 'Sem empresa';
    }
    return { companyId, ref, tipo, nf, itens, valor, vinc, vincOk, partes };
  }

  function viewImportar() {
    const m = App.model;
    const comps = [...m.companies.values()];
    const kind = App.ui.docs.kind;
    const docs = App.state.docs.filter(d => !kind || d.kind === kind).slice().sort((a, b) => String(b.importedAt).localeCompare(String(a.importedAt)));
    const counts = U.groupBy(App.state.docs, d => d.kind);
    const li = App.lastImport;
    const refDefault = App.ui.ref || (m.refs[0] || '');
    return `<div class="stack">
      ${li ? `<div class="callout ${li.erros.length ? 'warn' : 'ok'}"><b>Última importação:</b> ${li.ok.length} documento(s) lido(s)${li.dup.length ? `, ${li.dup.length} já importado(s)` : ''}${li.subst.length ? `, ${li.subst.length} relatório(s) substituído(s) pela versão nova` : ''}${li.erros.length ? `, ${li.erros.length} não reconhecido(s)` : ''}.
        ${li.erros.length || li.avisos.length ? `<ul class="steps tiny" style="margin-top:6px">${li.erros.concat(li.avisos).slice(0, 8).map(x => `<li>${h(x)}</li>`).join('')}</ul>` : ''}
        <div class="row" style="margin-top:6px"><button class="btn sm" type="button" data-go="revisao">Ver revisão</button><button class="btn sm ghost" type="button" data-act="dismiss-import">Fechar</button></div></div>` : ''}
      <div class="grid g2">
        <div class="dropzone" id="dropzone" data-act="pick-files" tabindex="0" role="button" aria-label="Selecionar arquivos para importar">
          <div class="ico">${ic('upload')}</div>
          <h3>Arraste e solte os arquivos aqui</h3>
          <div class="muted">ou clique para selecionar — vários de uma vez, de várias empresas</div>
          <div class="types"><span>Relatório de Prévia (PDF)</span><span>Dados da Nota (Excel ou PDF)</span><span>Memória ST (XLSX/CSV)</span><span>XML da NF-e</span><span>Cartão CNPJ (PDF)</span><span>Registro de Saídas e Controle do Simples (Makro, XLSX)</span><span>SPED Fiscal de entradas (TXT)</span><span>Relação de Produtos por Nota (Domínio, XLS)</span></div>
          <div class="progress hidden" id="imp-progress"><span></span></div>
          <div class="tiny muted" id="imp-status"></div>
        </div>
        <div class="card card-pad stack">
          <div><h3>Colar a tabela do portal</h3><div class="muted small">Selecione a tabela da memória de cálculo no portal da SEFAZ, copie (Ctrl+C) e cole abaixo — sem montar planilha. Copie também o cabeçalho. Na Equalização, cole as páginas da tela "Dados da Nota" uma depois da outra: o nº da NF e o tributo vêm da própria colagem.</div></div>
          <div class="grid g3">
            <label class="field"><span>Empresa</span><select id="paste-emp">${opt('', comps.length === 1 ? nomeCurto(comps[0]) : 'Pelo relatório de prévia', '')}${comps.map(c => opt(c.id, nomeCurto(c), App.ui.empresa)).join('')}</select></label>
            <label class="field"><span>Referência</span><input type="month" id="paste-ref" value="${h(refDefault)}"></label>
            <label class="field"><span>Tributo</span><select id="paste-tipo">${opt('ST', 'ICMS-ST (333)', 'ST')}${opt('EQ', 'Equalização (349)', '')}</select></label>
            <label class="field"><span>Nº da NF</span><input type="text" id="paste-nf" inputmode="numeric" placeholder="Se não vier na colagem"></label>
            <label class="field"><span>CNPJ do remetente</span><input type="text" id="paste-cnpj" placeholder="opcional"></label>
            <label class="field"><span>UF de origem</span><select id="paste-uf">${opt('', '—', '')}${U.UFS.map(u => opt(u, u, '')).join('')}</select></label>
          </div>
          <textarea id="paste-text" rows="5" placeholder="Cole aqui (Ctrl+V)…" aria-label="Tabela colada"></textarea>
          <div class="row"><button class="btn primary" type="button" data-act="import-paste">${ic('plus')} Importar colagem</button><span class="muted small">Se o relatório de prévia já foi importado, a empresa e a referência são identificadas pelo nº da NF.</span></div>
        </div>
      </div>
      <div class="card">
        <div class="card-head"><h3>Documentos importados</h3><span class="pill neutro">${App.state.docs.length}</span>
          <div class="sp chips">${[['', 'Todos'], ['previa', 'Prévias'], ['itens', 'Memórias'], ['nfe', 'XML'], ['cnpj', 'Cartões CNPJ'], ['saidas', 'Saídas'], ['simples', 'Controle Simples'], ['entradas', 'Entradas']].map(([k, n]) => `<button type="button" class="chip ${kind === k ? 'on' : ''}" data-act="doc-kind" data-v="${k}">${n}${k ? ` (${(counts[k] || []).length})` : ''}</button>`).join('')}</div></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Arquivo</th><th>Tipo</th><th>Empresa</th><th>Ref.</th><th>NF</th><th class="num">Itens</th><th class="num">ICMS / valor</th><th>Vínculo</th><th>Avisos</th><th></th></tr></thead>
          <tbody>${docs.length ? docs.map(d => {
            const i = docInfo(d);
            const c = m.companies.get(i.companyId);
            const warn = (d.warnings || []).length;
            return `<tr><td class="desc"><b class="small">${h(d.fileName)}</b>${d.data && d.data.planilha ? `<div class="sub">aba ${h(d.data.planilha)}</div>` : ''}<div class="sub">${h(U.brDate((d.importedAt || '').slice(0, 10)))}</div></td>
              <td><div class="small">${h(TIPO_DOC[d.kind] || d.kind)}</div>${i.tipo ? tipoPill(i.tipo, d.kind === 'previa' ? d.data.tributoCodigo : '') : ''}</td>
              <td class="small">${h(c ? nomeCurto(c) : '—')}</td><td class="small">${h(U.refLabel(i.ref))}</td><td class="small nowrap">${h(i.nf)}${i.partes ? `<div class="sub">${h(i.partes)}</div>` : ''}</td>
              <td class="num">${i.itens === '' ? '' : i.itens}</td><td class="num">${i.valor === null ? '' : U.brl(i.valor)}</td>
              <td>${i.vinc ? `<span class="pill ${i.vincOk ? 'ok' : 'moderada'}">${h(i.vinc)}</span>` : ''}</td>
              <td>${warn ? `<span class="pill moderada" title="${h(d.warnings.join('\n'))}">${warn} aviso(s)</span>` : '<span class="sub">—</span>'}</td>
              <td class="nowrap">${d.kind === 'entradas' ? `<button class="btn sm ghost" type="button" data-go="notas" data-modo="entradas"${i.companyId ? ` data-empresa="${h(i.companyId)}"` : ''}${i.companyId && i.ref ? ` data-ref="${h(i.ref)}"` : ''} title="Ver todos os itens escriturados">${ic('list')}</button>` : ''}${['itens', 'previa', 'saidas', 'simples', 'entradas'].includes(d.kind) ? `<button class="btn sm ghost" type="button" data-act="edit-link" data-doc="${h(d.id)}" title="Ajustar vínculo">${ic('edit')}</button>` : ''}<button class="btn sm ghost danger" type="button" data-act="rm-doc" data-doc="${h(d.id)}" title="Remover documento">${ic('trash')}</button></td></tr>`;
          }).join('') : '<tr class="empty-row"><td colspan="10">Nenhum documento importado.</td></tr>'}</tbody>
        </table></div>
      </div>
    </div>`;
  }

  /* ============================================================
   * Vendas × ST (Registro de Saídas + Controle do Simples)
   * ============================================================ */
  const V = () => global.RST_VENDAS;
  const relatoriosVendas = () => App.state.docs.filter(d => d.kind === 'saidas');
  const FILTROS_VENDAS = [['', 'Todos'], ['segregar', 'A segregar como ST'], ['st_conferir', 'Conferir entrada'], ['st_ja', 'Já como ST'], ['naost', 'Não ST']];
  const passaFiltroVendas = (p, f) => !f || (f === 'segregar' ? ['st_cobrado', 'st_retido', 'st_manual', 'st_conferir'].includes(p.sit) : f === 'naost' ? !V().SIT[p.sit].st : p.sit === f);

  function listaRelatoriosVendas(docs) {
    const m = App.model;
    const linhas = docs.slice().sort((a, b) => String((b.link && b.link.referencia) || b.data.referencia).localeCompare(String((a.link && a.link.referencia) || a.data.referencia)));
    return `<div class="table-wrap"><table class="data"><thead><tr><th>Empresa</th><th>Ref.</th><th class="num">Produtos</th><th class="num">Itens vendidos</th><th class="num">Receita</th><th>Controle do Simples</th><th></th></tr></thead><tbody>
      ${linhas.map(d => {
        const cid = d.link && d.link.companyId, ref = (d.link && d.link.referencia) || d.data.referencia, c = m.companies.get(cid);
        const temC = App.state.docs.some(x => x.kind === 'simples' && x.link && x.link.companyId === cid && (x.link.referencia || x.data.referencia) === ref);
        return `<tr><td class="small">${c ? h(nomeCurto(c)) : `<span class="pill moderada">Sem empresa</span> <span class="sub">${h(d.data.empresaNome || d.fileName)}</span>`}</td><td class="small">${h(U.refLabel(ref))}</td><td class="num">${d.data.nProdutos}</td><td class="num">${d.data.linhas.length}</td><td class="num">${U.brl(d.data.total)}</td>
          <td>${temC ? '<span class="pill ok">Importado</span>' : '<span class="pill neutro">Não importado</span>'}</td>
          <td class="nowrap">${c ? `<button class="btn sm primary" type="button" data-go="vendas" data-empresa="${h(cid)}" data-ref="${h(ref)}">Abrir</button>` : `<button class="btn sm" type="button" data-act="edit-link" data-doc="${h(d.id)}">${ic('edit')} Definir empresa</button>`}</td></tr>`;
      }).join('')}</tbody></table></div>`;
  }

  function viewVendas() {
    App.vendasAn = null;
    const docs = relatoriosVendas();
    const intro = `<div class="muted small">Importe o <b>Registro de Saídas Detalhado</b> e o <b>Controle de Cálculo do Simples Nacional</b> (Excel da Makro) de cada empresa e mês e, se tiver, o <b>SPED Fiscal</b> (TXT) com as notas de entrada. Quem usa a Domínio pode importar só a <b>Relação de Produtos por Nota</b> (XLS), que traz as vendas e as entradas. O app cruza as vendas com as memórias de ICMS-ST e de Equalização já importadas e com o Subanexo I, aponta os produtos que deveriam sair com CSOSN 500 e calcula o ICMS embutido no DAS pago a mais.</div>`;
    if (!docs.length) return `<div class="card empty"><div class="ico">${ic('layers')}</div><h3>Vendas que deveriam ser ST</h3>${intro}<div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" type="button" data-act="pick-files">${ic('upload')} Importar relatórios</button></div></div>`;
    const cid = App.ui.empresa, ref = App.ui.ref;
    const an = cid && ref ? V().analisar(App.state, App.model, cid, ref) : null;
    if (!an) {
      const doEscopo = docs.filter(d => (!cid || (d.link && d.link.companyId === cid)) && (!ref || ((d.link && d.link.referencia) || d.data.referencia) === ref));
      return `<div class="stack"><div class="card card-pad stack">${intro}<div class="callout">${cid && ref ? `Não há Registro de Saídas desta empresa em ${h(U.refLabel(ref))}.` : 'Escolha a empresa e a referência no topo da tela, ou abra um dos relatórios abaixo.'}</div></div>
        <div class="card"><div class="card-head"><h3>Relatórios de saídas importados</h3><span class="pill neutro">${doEscopo.length}</span></div>${listaRelatoriosVendas(doEscopo.length ? doEscopo : docs)}</div></div>`;
    }
    App.vendasAn = an;
    const p = an.param, t = an.tot, mn = p.manual;
    const vazio = v => v === undefined || v === null || v === '';
    return `<div class="stack">
      <div class="card hero">
        <div>
          <div class="muted small">ICMS do Simples pago a mais nas vendas de produtos com ST · ${h(nomeCurto(an.company))} · ${h(U.refLabel(an.ref))}</div>
          <div class="big">${U.brl(t.icms)}</div>
          <p class="lead">${U.brl(t.cobrado + t.conferir)} em vendas a segregar como ST (${t.receitaMes ? U.fmt((t.cobrado + t.conferir) / t.receitaMes * 100, 1) : '0'}% da receita de ${U.brl(t.receitaMes)}) · ICMS de ${U.pct(p.fator * 100, 4)} embutido no DAS</p>
          <div class="legend"><span><i class="dot forte"></i>ST cobrado ou retido na entrada ${U.brl(t.cobrado)} → ${U.brl(t.icmsCobrado)}</span><span><i class="dot moderada"></i>Conferir entrada ${U.brl(t.conferir)} → ${U.brl(t.icmsConferir)}</span><span><i class="dot ok"></i>Já emitido como ST ${U.brl(t.jaST)}</span></div>
        </div>
        <div class="stack">
          <div class="callout ${an.docC || an.docS.data.formato === 'dominio-produtos-nota' ? 'ok' : 'warn'}">${an.docC ? `<b>Controle do Simples:</b> receita de ${U.brl(an.docC.data.receita)}${an.docC.data.devolucoes ? `, devoluções ${U.brl(an.docC.data.devolucoes)}` : ''}${Math.abs(an.docC.data.receita - t.receitaSaidas) > 1 ? `. <b>Atenção:</b> difere do Registro de Saídas (${U.brl(t.receitaSaidas)}).` : ' — confere com o Registro de Saídas.'}` : (an.docS.data.formato === 'dominio-produtos-nota' ? '<b>Receita da Domínio:</b> vendas menos devoluções de venda (CFOP 1202/1411), como no PGDAS-D.' : '<b>Controle do Simples não importado:</b> usando a receita do Registro de Saídas.')}</div>
          ${calloutEntradas(an)}
          <div class="row"><button class="btn primary" type="button" data-act="export-vendas">${ic('download')} Relatório Excel para a empresa</button><button class="btn" type="button" data-go="vendas" data-empresa="" data-ref="">Outros relatórios</button></div>
        </div>
      </div>
      <div class="card card-pad stack">
        <div class="card-head" style="padding:0"><h3>Alíquota do DAS (Anexo I)</h3><span class="sp muted small">Deixe em branco para o cálculo automático; confira com o extrato do PGDAS-D.</span></div>
        <div class="grid g3">
          <label class="field"><span>RBT12 (R$)</span><input type="text" inputmode="decimal" data-vpar="rbt12" value="${vazio(mn.rbt12) ? '' : h(U.fmt(+mn.rbt12, 2))}" placeholder="${p.sug.valor === null ? 'informe' : h(U.fmt(p.sug.valor, 2))}"></label>
          <label class="field"><span>Alíquota efetiva (%)</span><input type="text" inputmode="decimal" data-vpar="aliq" value="${vazio(mn.aliq) ? '' : h(U.fmt(+mn.aliq, 4))}" placeholder="${h(U.fmt(p.calc.efetiva * 100, 4))}"></label>
          <label class="field"><span>ICMS na partilha (%)</span><input type="text" inputmode="decimal" data-vpar="pIcms" value="${vazio(mn.pIcms) ? '' : h(U.fmt(+mn.pIcms, 2))}" placeholder="${h(U.fmt(p.calc.pIcms * 100, 2))}"></label>
        </div>
        <div class="small muted">${h(p.sug.nota)} Faixa ${p.calc.faixa}: alíquota nominal ${U.fmt(p.calc.nominal * 100, 2)}%, dedução ${U.brl(p.calc.deducao)}. Em uso: efetiva ${U.pct(p.aliq * 100, 4)} × ICMS ${U.pct(p.pIcms * 100, 2)} = ${U.pct(p.fator * 100, 4)} sobre a receita.</div>
      </div>
      <div class="card">
        <div class="card-head"><h3>Produtos vendidos</h3><span class="pill neutro">${an.produtos.length}</span>
          <div class="sp chips">${FILTROS_VENDAS.map(([k, n]) => `<button type="button" class="chip ${App.ui.vendas.sit === k ? 'on' : ''}" data-act="vendas-filtro" data-v="${k}">${n} (${an.produtos.filter(x => passaFiltroVendas(x, k)).length})</button>`).join('')}</div></div>
        <div class="toolbar" style="padding-top:0">${buscaHTML('vendas', 'Buscar por produto, código, GTIN ou NCM…', 'Buscar produto')}</div>
        <div id="vendas-results"></div>
      </div>
      ${cardEntradas(an)}
    </div>`;
  }

  const cobTxtEnt = n => n.cobST && n.cobEQ ? ['ICMS-ST e Equalização', 'ok'] : n.cobST ? ['ICMS-ST', 'ok'] : n.cobEQ ? ['Equalização', 'ok'] : n.natureza === 'devolucao' ? ['Devolução de venda', 'neutro'] : n.natureza === 'outra' ? ['Não é compra', 'neutro'] : n.interna ? ['Compra interna', 'neutro'] : ['Não localizada', 'moderada'];
  function calloutEntradas(an) {
    const E = an.entradas;
    if (!E) return `<div class="callout warn"><b>Notas de entrada não importadas:</b> importe o SPED Fiscal (EFD ICMS/IPI, TXT) ou a Relação de Produtos por Nota da Domínio do mês para conferir as notas de entrada, resolver os "conferir" e indicar o CFOP de entrada correto.</div>`;
    const semCob = E.notas.filter(n => !n.cobST && !n.cobEQ && !n.interna && n.natureza === 'compra').length;
    return `<div class="callout ${semCob || E.semNota.length ? 'warn' : 'ok'}"><b>Notas de entrada (${h(E.docs.some(d => d.data.formato === 'dominio-produtos-nota') ? 'Domínio' : 'SPED')}, ${h(E.refs.map(U.refLabel).join(', '))}):</b> ${E.notas.length} nota(s), ${U.brl(U.sum(E.notas, n => n.valor))}${semCob ? ` · ${semCob} interestadual(is) sem cobrança da SEFAZ no app` : ''}${E.semNota.length ? ` · <b>${E.semNota.length} cobrança(s) sem nota escriturada</b>` : ''}. Detalhes no fim da tela.</div>`;
  }
  function cardEntradas(an) {
    const E = an.entradas;
    if (!E) return '';
    return `<div class="card">
      <div class="card-head"><h3>Notas de entrada</h3><span class="pill neutro">${E.notas.length}</span><span class="sp muted small">Cruzadas com as cobranças de ICMS-ST e Equalização importadas no app.</span></div>
      <div class="table-wrap"><table class="data"><thead><tr><th>NF</th><th>Emissão</th><th>Entrada</th><th>Fornecedor</th><th>UF</th><th class="num">Itens</th><th class="num">Valor</th><th>CFOP escriturado</th><th>Cobrança da SEFAZ</th></tr></thead><tbody>
        ${E.notas.map(n => { const [t, cls] = cobTxtEnt(n); return `<tr><td class="small nowrap">${h(n.nf)}${n.mod === '55' ? '' : `<div class="sub">mod. ${h(n.mod)}</div>`}</td><td class="small nowrap">${h(U.brDate(n.emissao))}</td><td class="small nowrap">${h(U.brDate(n.entrada))}</td><td class="small">${h(n.fornecedor)}<div class="sub">${h(U.fmtCNPJ(n.cnpj))}</div></td><td class="small">${h(n.uf)}</td><td class="num">${n.itens.length}</td><td class="num">${U.brl(n.valor)}</td><td class="small">${h(n.cfops.join(' / '))}</td><td><span class="pill ${cls}">${h(t)}</span></td></tr>`; }).join('')}
      </tbody></table></div>
      ${E.semNota.length ? `<div class="card-pad"><div class="callout warn"><b>Cobranças da SEFAZ sem nota de entrada escriturada no SPED:</b> ${E.semNota.map(c => `NF ${h(c.numero)} (${c.tipo === 'EQ' ? 'Equalização' : 'ICMS-ST'}${c.ufRemetente ? ', ' + h(c.ufRemetente) : ''}${+c.valorICMS ? ', ' + U.brl(+c.valorICMS) : ''})`).join('; ')}. Peça à empresa para conferir se essas notas foram lançadas no ERP.</div></div>` : ''}
    </div>`;
  }

  function renderVendasResults() {
    const box = $('#vendas-results'), an = App.vendasAn;
    if (!box || !an) return;
    const S = V().SIT, f = App.ui.vendas;
    // cada termo: palavras no nome ou código; número (4+ dígitos) também no GTIN ou no início do NCM
    const termos = termosDe(f).map(t => ({ ws: U.norm(t).split(' ').filter(Boolean), d: /^[\d\s./-]+$/.test(t) ? U.digits(t) : '' }));
    const casaP = p => { const txt = U.norm(p.nome + ' ' + p.cod); return termos.some(t => t.ws.every(w => txt.includes(w)) || (t.d.length >= 4 && (U.digits(p.ean).includes(t.d) || p.ncm.startsWith(t.d)))); };
    const rows = an.produtos.filter(p => passaFiltroVendas(p, f.sit) && (!termos.length || casaP(p)));
    const lim = 300;
    box.innerHTML = `<div class="table-wrap"><table class="data"><thead><tr><th>Situação</th><th>Produto</th><th>NCM</th><th>CEST</th><th>CSOSN</th><th class="num">Receita</th><th class="num">ICMS a mais</th><th>Ajuste</th></tr></thead><tbody>
      ${rows.slice(0, lim).map(p => {
        const s = S[p.sit], icms = (V().FORTES.includes(p.sit) || p.sit === 'st_conferir') ? U.round2((p.liq - p.liqJa) * an.param.fator) : 0;
        return `<tr><td><span class="pill ${s.cls}">${h(s.nome)}</span>${p.notas.length ? `<div class="sub">NF ${h(p.notas.slice(0, 6).join(', '))}${p.notas.length > 6 ? '…' : ''}</div>` : ''}</td>
          <td class="desc"><b class="small">${h(p.nome)}</b><div class="sub">Cód. ${h(p.cod)}${U.digits(p.ean).length >= 8 ? ' · GTIN ' + h(p.ean) : ''} · ${p.nNFs} NF</div>${p.entrada ? `<div class="sub">Entrada: NF ${h(p.entrada.txt)} · CFOP ${h(p.entrada.cfops.join('/'))}</div>` : ''}<div class="sub">${h(p.obs)}</div></td>
          <td class="small nowrap">${h(U.fmtNCM(p.ncm))}</td>
          <td class="small"><input type="text" class="sm" style="width:92px" data-vcest="${h(p.cod)}" value="${h(U.fmtCEST(p.cestAjuste))}" placeholder="${h(U.fmtCEST(p.cest) || (s.st ? 'conferir' : ''))}" title="${h(p.descCest || (p.cands.length ? p.cands.map(e => U.fmtCEST(e.cest) + ' ' + e.desc).slice(0, 6).join('\n') : ''))}" aria-label="CEST"></td>
          <td class="small nowrap">${h(p.csts.join(' / '))}${s.st && p.sit !== 'st_ja' ? '<div class="sub">→ 500</div>' : ''}</td>
          <td class="num">${U.brl(p.liq)}${p.liqJa ? `<div class="sub">já ST ${U.brl(p.liqJa)}</div>` : ''}</td>
          <td class="num">${icms ? U.brl(icms) : '<span class="sub">—</span>'}</td>
          <td><select data-vaj="${h(p.cod)}" aria-label="Ajuste da situação">${V().AJUSTES.map(([v, n]) => opt(v, n, p.ajuste)).join('')}</select></td></tr>`;
      }).join('') || '<tr class="empty-row"><td colspan="8">Nenhum produto no filtro.</td></tr>'}</tbody></table></div>
      ${rows.length > lim ? `<div class="card-pad small muted">Mostrando ${lim} de ${rows.length} produtos — use a busca ou os filtros. O Excel traz todos.</div>` : ''}`;
  }

  function setVendasParam(t) {
    const an = App.vendasAn; if (!an) return;
    const key = `${an.company.id}|${an.ref}`;
    const ps = App.state.vendas.params;
    const o = Object.assign({}, ps[key]);
    const raw = t.value.trim();
    const v = raw ? parseFloat(raw.replace(/\./g, '').replace(',', '.')) : NaN;
    if (isNaN(v)) delete o[t.dataset.vpar]; else o[t.dataset.vpar] = v;
    if (Object.keys(o).length) ps[key] = o; else delete ps[key];
    commit();
  }
  function setVendasAjuste(t, campo) {
    const an = App.vendasAn; if (!an) return;
    const aj = App.state.vendas.ajustes;
    const cid = an.company.id, cod = t.dataset[campo === 'sit' ? 'vaj' : 'vcest'];
    const porEmp = aj[cid] || (aj[cid] = {});
    const o = Object.assign({}, porEmp[cod]);
    const v = campo === 'cest' ? U.digits(t.value) : t.value;
    if (v) o[campo] = v; else delete o[campo];
    if (Object.keys(o).length) porEmp[cod] = o; else delete porEmp[cod];
    commit();
  }

  /* ============================================================
   * Recolhimentos (DAEMS) — DIFAL e Equalização que continuam devidos nos itens revisados
   * ============================================================ */
  const DA = () => global.RST_DAEMS;
  // sem lista própria (requerimento), valem os achados do pedido no e-Fazenda: "Atenção" só depois de marcado "Incluir no pedido"
  const gruposDaems = (findings) => DA().apurar(App.model, findings || App.model.findings.filter(inScope).filter(R.entraNoPedido), E.settingsOf(App.state), App.state.daems);
  /** Aviso dos DAEMS que faltam informar (para o requerimento e o 1º pedido). */
  function avisoDaems(grupos) {
    if (!grupos.length) return '';
    const falta = grupos.filter(g => !g.ok);
    return `<div class="callout ${falta.length ? 'warn' : 'ok'}"><b>Imposto que continua devido nos itens revisados:</b> ${grupos.map(g => `${h(DA().TIPOS[g.tipo].curto)} ${U.brl(g.total)}${g.ok ? ` — DAEMS ${h(g.daems.numero)}` : ' — <b>sem DAEMS</b>'}`).join(' · ')}.
      ${falta.length ? 'Emita o DAEMS e informe o número em <i>Recolhimentos</i>: ele entra na justificativa do pedido e no requerimento.' : 'Os números dos DAEMS já entram nas justificativas e no requerimento.'}
      <button class="btn sm" type="button" data-go="daems">${ic('save')} Recolhimentos (DAEMS)</button></div>`;
  }

  function viewDaems() {
    const grupos = gruposDaems();
    const D = DA();
    if (!grupos.length) return `<div class="card empty"><div class="ico">${ic('save')}</div><h3>Nenhum imposto a recolher em guia própria no escopo</h3>
      <p>Aparecem aqui os itens revisados que continuam com imposto devido: bens de uso e consumo, brinde ou degustação (DIFAL), insumos ou itens fora da ST (Equalização) e itens revisados só em parte, cujo ICMS-ST residual a alteração pode não gerar. Escolha a empresa e a referência no topo, ou marque a destinação dos itens na Revisão.</p></div>`;
    const tot = t => U.sum(grupos.filter(g => g.tipo === t), g => g.total);
    const ok = grupos.filter(g => g.ok).length;
    let eco = null;
    try { eco = D.analisarEconomia(App.model, App.model.findings.filter(inScope), E.settingsOf(App.state), App.state.daems); } catch (e) { console.error(e); }
    return `<div class="stack">
      <div class="card hero">
        <div>
          <div class="muted small">Imposto que continua devido nos itens revisados · ${h(App.ui.empresa ? nomeCurto(App.model.companies.get(App.ui.empresa)) : 'todas as empresas')}${App.ui.ref ? ' · ref. ' + h(U.refLabel(App.ui.ref)) : ''}</div>
          <div class="big">${U.brl(tot('DIFAL') + tot('EQ') + tot('ST'))}</div>
          <p class="lead">DIFAL ${U.brl(tot('DIFAL'))} · Equalização ${U.brl(tot('EQ'))} · ICMS-ST residual ${U.brl(tot('ST'))} · ${ok}/${grupos.length} DAEMS informado(s)</p>
          ${eco ? `<div class="callout ok" style="margin-top:10px"><b>Economia estimada para o cliente:</b> ${U.brl(eco.economia)}. Ele deixa de pagar ${U.brl(eco.cobrado)} de ICMS cobrado nos itens do pedido e passa a pagar ${U.brl(eco.devido)} (DIFAL, Equalização e residuais), em ${eco.notas} nota(s) e ${eco.linhas.length} item(ns). <button class="btn sm" type="button" data-act="export-economia">${ic('download')} Análise de economia (uso interno)</button></div>` : ''}
        </div>
        <div class="stack">
          <div class="callout">Emita o DAEMS de cada valor (empresa, referência e imposto) e informe o número no formato <b>01.170.776.181-49</b>. No 1º pedido, o ICMS-ST desses itens é excluído por inteiro, e o imposto devido (DIFAL, Equalização ou o ICMS-ST correto dos itens revisados só em parte) é recolhido no DAEMS, detalhado pela memória de cálculo. O número entra na <b>justificativa do 1º pedido</b> no e-Fazenda e no <b>requerimento</b>, com a memória de cálculo anexa.</div>
          <div class="row"><button class="btn primary" type="button" data-act="export-daems">${ic('download')} Memória de cálculo (Excel)</button><button class="btn" type="button" data-act="open-efazenda">${ic('list')} 1º pedido (e-Fazenda)</button></div>
        </div>
      </div>
      ${grupos.map(g => {
        const c = App.model.companies.get(g.companyId);
        const k = h(g.key), d = g.daems;
        const dif = d.valor !== '' && d.valor !== null && d.valor !== undefined ? U.round2(+d.valor - g.total) : null;
        return `<div class="card">
          <div class="card-head"><h3>${h(nomeCurto(c))} · Ref. ${h(U.refLabel(g.referencia))} · ${h(D.TIPOS[g.tipo].nome)}</h3>
            <span class="pill ${g.ok ? 'ok' : 'moderada'}">${g.ok ? 'DAEMS ' + h(d.numero) : 'Falta o DAEMS'}</span>
            <span class="sp"><b>${U.brl(g.total)}</b> <button class="btn sm ghost" type="button" data-act="copy-text" data-text="${h(U.fmt(g.total, 2))}" title="Copiar o valor">${ic('copy')}</button></span></div>
          <div class="card-pad stack">
            <div class="grid g3">
              <label class="field"><span>Nº do DAEMS</span><input type="text" data-dae="${k}" data-k="numero" value="${h(d.numero)}" placeholder="01.170.776.181-49" maxlength="17" inputmode="numeric"></label>
              <label class="field"><span>Valor do DAEMS (R$)</span><input type="text" data-dae="${k}" data-k="valor" value="${d.valor !== '' ? h(U.fmt(+d.valor, 2)) : ''}" placeholder="${h(U.fmt(g.total, 2))}" inputmode="decimal"></label>
              <label class="field"><span>Vencimento</span><input type="date" data-dae="${k}" data-k="vencimento" value="${h(d.vencimento)}"></label>
              <label class="field"><span>Pago em</span><input type="date" data-dae="${k}" data-k="pagoEm" value="${h(d.pagoEm)}"></label>
              <label class="field" style="grid-column:span 2"><span>Observação</span><input type="text" data-dae="${k}" data-k="obs" value="${h(d.obs)}" placeholder="opcional"></label>
            </div>
            ${dif !== null && Math.abs(dif) > 0.009 ? `<div class="callout warn">O valor do DAEMS difere da memória de cálculo em ${U.brl(dif)}.</div>` : ''}
            <div class="table-wrap"><table class="data"><thead><tr><th>NF</th><th>Item</th><th class="num">ICMS-ST excluído</th><th class="num">Valor da operação</th><th class="num">Alíq. inter.</th><th class="num">Alíq. interna</th><th class="num">ICMS origem</th><th class="num">Base</th><th class="num">Devido</th></tr></thead><tbody>
              ${g.linhas.map(l => `<tr><td class="nowrap"><b>${h(l.numero)}</b><div class="sub">${h(U.fmtCNPJ(l.cnpjRemetente || ''))}${l.ufRemetente ? '/' + h(l.ufRemetente) : ''}</div></td><td class="desc small"><b>${h(l.descricao)}</b><div class="sub">NCM ${h(U.fmtNCM(l.ncm))} · ${h(l.regra)}</div></td>
                <td class="num">${U.brl(l.icmsCobrado)}</td><td class="num">${U.brl(l.valorOperacao)}</td><td class="num">${U.fmt(l.aliqInter, 2)}%</td><td class="num">${U.fmt(l.aliqIntra, 2)}%</td><td class="num">${l.icmsOrigem !== null ? U.brl(l.icmsOrigem) : '—'}</td><td class="num">${U.brl(l.bc)}</td><td class="num"><b>${U.brl(l.devido)}</b></td></tr>`).join('')}
            </tbody><tfoot><tr><th colspan="2">Total</th><th class="num">${U.brl(U.sum(g.linhas, l => l.icmsCobrado))}</th><th colspan="5"></th><th class="num">${U.brl(g.total)}</th></tr></tfoot></table></div>
            <div class="small muted">No 1º pedido, o ICMS-ST desses itens é excluído por inteiro (${U.brl(U.sum(g.linhas, l => l.icmsCobrado))}); ${g.tipo === 'EQ' ? 'a' : 'o'} ${h(D.TIPOS[g.tipo].curto)} de ${U.brl(g.total)} é ${g.tipo === 'EQ' ? 'recolhida' : 'recolhido'} neste DAEMS, conforme a memória de cálculo.${g.tipo === 'ST' && !g.ok ? ' Enquanto o DAEMS não for informado, o pedido exclui só o excesso e o ICMS-ST correto fica na própria cobrança.' : ''}</div>
            <div class="small muted">Fundamento: ${h(D.TIPOS[g.tipo].base)}.</div>
          </div></div>`;
      }).join('')}
    </div>`;
  }

  function setDaems(t) {
    const key = t.dataset.dae, k = t.dataset.k;
    const o = Object.assign({}, App.state.daems[key]);
    let v = t.value.trim();
    if (k === 'numero' && v) {
      v = DA().fmtDaems(v);
      if (!DA().MASK.test(v)) toast('Número do DAEMS incompleto: use o formato 01.170.776.181-49 (13 dígitos).', 'err', 6000);
    }
    if (k === 'valor' && v) { const n = parseFloat(v.replace(/\./g, '').replace(',', '.')); v = isNaN(n) ? '' : U.round2(n); }
    if (v === '' || v === null) delete o[k]; else o[k] = v;
    o.atualizadoEm = new Date().toISOString();
    if (Object.keys(o).filter(x => x !== 'atualizadoEm').length) App.state.daems[key] = o; else delete App.state.daems[key];
    commit();
  }

  function newCompany(o = {}) {
    return Object.assign({
      id: U.uid(), cnpj: '', ie: '', razaoSocial: '', nomeFantasia: '', porte: '', porteManual: false, regime: 'SN', dataAbertura: '',
      cnaePrincipal: null, cnaesSecundarios: [], receitaAnoAnterior: '', beneficiarioME: '', industrial: null, signatario: { nome: '', cargo: '' },
      logradouro: '', numero: '', complemento: '', bairro: '', cep: '', municipio: '', uf: 'MS', fonte: 'manual', criadoEm: new Date().toISOString()
    }, o);
  }

  function upsertCompanyFromCartao(d) {
    let c = App.state.companies.find(x => x.cnpj && x.cnpj === d.cnpj) || App.state.companies.find(x => !x.cnpj && d.razaoSocial && U.normKey(x.razaoSocial) === U.normKey(d.razaoSocial));
    if (!c) { c = newCompany(); App.state.companies.push(c); }
    const porte = c.porteManual ? c.porte : (d.porte || c.porte);
    Object.assign(c, {
      cnpj: d.cnpj, razaoSocial: d.razaoSocial || c.razaoSocial, nomeFantasia: d.nomeFantasia || c.nomeFantasia, dataAbertura: d.dataAbertura || c.dataAbertura,
      cnaePrincipal: d.cnaePrincipal || c.cnaePrincipal, cnaesSecundarios: (d.cnaesSecundarios && d.cnaesSecundarios.length) ? d.cnaesSecundarios : c.cnaesSecundarios,
      naturezaJuridica: d.naturezaJuridica, tipoEstabelecimento: d.tipoEstabelecimento, logradouro: d.logradouro, numero: d.numero, complemento: d.complemento,
      bairro: d.bairro, cep: d.cep, municipio: d.municipio, uf: d.uf || c.uf, email: d.email, telefone: d.telefone, situacao: d.situacao, dataSituacao: d.dataSituacao,
      cartaoEmitidoEm: d.emitidoEm, fonte: 'cartao', atualizadoEm: new Date().toISOString(), porte
    });
    return c;
  }

  function companyForPrevia(p) {
    let c = App.state.companies.find(x => x.ie && p.ie && x.ie === p.ie) || App.state.companies.find(x => p.razaoSocial && U.normKey(x.razaoSocial) === U.normKey(p.razaoSocial));
    if (!c) { c = newCompany({ razaoSocial: p.razaoSocial, ie: p.ie, fonte: 'previa' }); App.state.companies.push(c); }
    if (!c.ie && p.ie) c.ie = p.ie;
    if (!c.razaoSocial && p.razaoSocial) c.razaoSocial = p.razaoSocial;
    return c;
  }

  /** Empresa dos relatórios da Makro: código do escritório, razão social/fantasia no nome do arquivo ou a empresa selecionada no escopo. */
  function companyForMakro(dt) {
    const cs = App.state.companies;
    if (dt.cnpj) { const c = cs.find(x => U.digits(x.cnpj) === dt.cnpj); if (c) return c; }
    if (dt.codEscritorio) { const c = cs.find(x => x.codEscritorio && x.codEscritorio === dt.codEscritorio); if (c) return c; }
    const n = U.normKey(dt.empresaNome);
    if (n) {
      const c = cs.find(x => [x.razaoSocial, x.nomeFantasia].some(s => { const k = U.normKey(s); return k && (k === n || (k.length >= 6 && (n.includes(k) || k.includes(n)))); }));
      if (c && !(dt.cnpj && U.digits(c.cnpj) && U.digits(c.cnpj) !== dt.cnpj)) return c;
    }
    // relatório com CNPJ de empresa não cadastrada: não vincula a outra empresa por engano
    if (dt.cnpj) return null;
    return cs.find(x => x.id === App.ui.empresa) || (cs.length === 1 ? cs[0] : null);
  }

  /** Igualdade profunda, sem depender da ordem dos campos (o documento gravado pode voltar com outra ordem). */
  function mesmoConteudo(a, b) {
    if (a === b) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return (a ?? null) === (b ?? null);
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const ka = Object.keys(a).filter(k => a[k] !== undefined), kb = Object.keys(b).filter(k => b[k] !== undefined);
    return ka.length === kb.length && ka.every(k => mesmoConteudo(a[k], b[k]));
  }

  function addDoc(d, res) {
    if (d.kind === 'desconhecido' || d.kind === 'erro') { res.erros.push(`${d.fileName}: ${(d.warnings || []).join(' ')}`); return null; }
    // mesmo arquivo já importado: se a leitura é igual, é repetido; se mudou (o app foi corrigido), substitui o documento antigo
    const prev = App.state.docs.find(x => x.hash === d.hash && (x.part || 0) === (d.part || 0));
    let linkManual = null;
    if (prev) {
      if (prev.kind === d.kind && mesmoConteudo(prev.data, d.data)) { res.dup.push(d.fileName); return null; }
      App.state.docs = App.state.docs.filter(x => x !== prev);
      if (prev.kind === d.kind && prev.link && prev.link.manual) linkManual = prev.link;
      res.relidos = (res.relidos || []).concat(d.fileName);
    }
    const doc = Object.assign({ id: U.uid(), importedAt: new Date().toISOString(), link: {} }, d);
    if (doc.kind === 'cnpj') {
      const c = upsertCompanyFromCartao(doc.data); doc.link = { companyId: c.id }; res.empresas.push(nomeCurto(c));
      // relatórios importados antes do cartão (com o CNPJ no conteúdo) ficam vinculados agora
      App.state.docs.filter(x => MAKRO.includes(x.kind) && x.link && !x.link.companyId && x.data.cnpj && x.data.cnpj === U.digits(c.cnpj)).forEach(x => { x.link.companyId = c.id; x.warnings = (x.warnings || []).filter(w => !/não cadastrada/.test(w)); });
    }
    if (doc.kind === 'previa') {
      const c = companyForPrevia(doc.data);
      doc.link = { companyId: c.id };
      const old = App.state.docs.filter(x => x.kind === 'previa' && x.link && x.link.companyId === c.id && x.data.referencia === doc.data.referencia && x.data.tributoCodigo === doc.data.tributoCodigo);
      if (old.length) { App.state.docs = App.state.docs.filter(x => !old.includes(x)); res.subst.push(doc.fileName); }
    }
    if (MAKRO.includes(doc.kind)) {
      const c = companyForMakro(doc.data);
      doc.link = { companyId: c ? c.id : '', referencia: doc.data.referencia || '' };
      if (!c) doc.warnings = (doc.warnings || []).concat(doc.data.cnpj ? `Empresa do CNPJ ${U.fmtCNPJ(doc.data.cnpj)} (${doc.data.empresaNome || 'sem nome'}) não cadastrada: importe o cartão CNPJ ou defina-a no vínculo do documento (ícone de lápis).` : 'Empresa não identificada pelo nome do arquivo: defina-a no vínculo do documento (ícone de lápis).');
      else if (doc.data.cnpj && U.digits(c.cnpj) && U.digits(c.cnpj) !== doc.data.cnpj) doc.warnings = (doc.warnings || []).concat(`O relatório é do CNPJ ${U.fmtCNPJ(doc.data.cnpj)}, diferente da empresa vinculada.`);
      else {
        if (doc.data.codEscritorio && !c.codEscritorio) c.codEscritorio = doc.data.codEscritorio;
        const old = App.state.docs.filter(x => x.kind === doc.kind && x.link && x.link.companyId === c.id && (x.link.referencia || x.data.referencia) === doc.link.referencia);
        if (old.length) { App.state.docs = App.state.docs.filter(x => !old.includes(x)); res.subst.push(doc.fileName); }
      }
    }
    if (linkManual) { doc.link = linkManual; doc.warnings = (doc.warnings || []).filter(w => !/não cadastrada|não identificada|diferente da empresa/.test(w)); }
    App.state.docs.push(doc);
    res.ok.push(doc.fileName);
    if (doc.warnings && doc.warnings.length) res.avisos.push(`${doc.fileName}: ${doc.warnings.join(' ')}`);
    return doc;
  }

  async function importFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (App.ui.view !== 'importar') setView('importar');
    const res = { ok: [], dup: [], subst: [], erros: [], avisos: [], empresas: [] };
    const prog = $('#imp-progress'), st = $('#imp-status');
    if (prog) prog.classList.remove('hidden');
    for (let i = 0; i < files.length; i++) {
      if (prog) prog.firstElementChild.style.width = `${(i / files.length) * 100}%`;
      if (st) st.textContent = `Lendo ${files[i].name} (${i + 1}/${files.length})…`;
      try {
        const docs = await P.parseFile(files[i]);
        docs.forEach(d => addDoc(d, res));
      } catch (e) { res.erros.push(`${files[i].name}: ${e.message}`); }
    }
    App.lastImport = res;
    commit();
    const msg = `${res.ok.length} documento(s) importado(s)${res.relidos && res.relidos.length ? ` · ${res.relidos.length} relido(s) com a versão nova do app` : ''}${res.dup.length ? ` · ${res.dup.length} repetido(s)` : ''}${res.erros.length ? ` · ${res.erros.length} não reconhecido(s)` : ''}.`;
    toast(msg, res.erros.length ? '' : 'ok');
  }

  function importPaste() {
    const text = $('#paste-text').value;
    const numero = U.digits($('#paste-nf').value);
    if (!text.trim()) return toast('Cole a tabela no campo de texto.', 'err');
    const tipoSel = $('#paste-tipo').value;
    const lidos = P.parseColagem(text, { tipo: tipoSel, numero, cnpjRemetente: $('#paste-cnpj').value, ufRemetente: $('#paste-uf').value });
    if (!lidos.length) return toast('Não reconheci a tabela. Copie também a linha de cabeçalho (DESCRIÇÃO, NCM/SH… ou NCM, Descrição, Percentual…).', 'err', 6000);
    if (lidos.some(d => !d.data.nota.numero)) return toast('Informe o número da NF.', 'err');
    const ref = U.refKey($('#paste-ref').value);
    const res = { ok: [], dup: [], subst: [], erros: [], avisos: [], empresas: [] };
    lidos.forEach((d, i) => {
      // o tributo reconhecido pelo cabeçalho da tabela prevalece sobre a seleção
      const tipo = d.data.tipo || tipoSel;
      const num = d.data.nota.numero;
      const doc = Object.assign(d, {
        fileName: `Colagem — NF ${num} (${tipo})`, hash: 'colagem-' + U.hashText(tipo + num + text), size: text.length, part: i,
        link: { companyId: $('#paste-emp').value || '', referencia: '', tipo, numero: num, cnpjRemetente: U.digits($('#paste-cnpj').value) }
      });
      // usa a referência só se não houver prévia com esse número
      const temPrevia = App.model.charges.some(c => c.origem === 'previa' && c.numero === String(+num) && c.tipo === tipo);
      if (!temPrevia) doc.link.referencia = ref;
      addDoc(doc, res);
    });
    App.lastImport = res;
    commit();
    const nItens = U.sum(lidos, d => d.data.linhas.length);
    const outroTipo = lidos.find(d => d.data.tipo && d.data.tipo !== tipoSel);
    toast(res.ok.length ? `Colagem importada: ${nItens} item(ns) da NF ${U.uniq(lidos.map(d => d.data.nota.numero)).join(', ')}${outroTipo ? ` (reconhecida como ${outroTipo.data.tipo === 'EQ' ? 'Equalização' : 'ICMS-ST'})` : ''}.` : 'Essa colagem já havia sido importada.', res.ok.length ? 'ok' : '', 6000);
  }

  function openEditLink(docId) {
    const d = App.state.docs.find(x => x.id === docId);
    if (!d) return;
    const m = App.model;
    const comps = [...m.companies.values()];
    const ch = d.kind === 'itens' ? m.chargesById.get(m.docCharge.get(d.id)) : null;
    const lk = d.link || {};
    const body = d.kind === 'previa' ? `
      <label class="field"><span>Empresa</span><select id="lk-emp">${comps.map(c => opt(c.id, nomeCurto(c), lk.companyId)).join('')}</select></label>` : MAKRO.includes(d.kind) ? `
      <div class="grid g2">
        <label class="field"><span>Empresa</span><select id="lk-emp">${opt('', '—', lk.companyId || '')}${comps.map(c => opt(c.id, nomeCurto(c), lk.companyId)).join('')}</select></label>
        <label class="field"><span>Referência</span><input type="month" id="lk-ref" value="${h(lk.referencia || d.data.referencia || '')}"></label>
      </div>
      <div class="small muted">Nome no arquivo: ${h(d.data.empresaNome || '—')}${d.data.cnpj ? ` · CNPJ ${h(U.fmtCNPJ(d.data.cnpj))}` : ''}${d.data.codEscritorio ? ` · código ${h(d.data.codEscritorio)} no sistema contábil` : ''}</div>` : `
      <div class="callout">Normalmente o vínculo é automático pelo número da NF e pelo relatório de prévia. Ajuste só se o documento ficou sem prévia ou em outra empresa.</div>
      <div class="grid g2">
        <label class="field"><span>Empresa</span><select id="lk-emp">${opt('', 'Automático', '')}${comps.map(c => opt(c.id, nomeCurto(c), lk.companyId)).join('')}</select></label>
        <label class="field"><span>Referência</span><input type="month" id="lk-ref" value="${h(lk.referencia || '')}"></label>
        <label class="field"><span>Tributo</span><select id="lk-tipo">${opt('', 'Automático', lk.tipo || '')}${opt('ST', 'ICMS-ST (333)', lk.tipo || '')}${opt('EQ', 'Equalização (349)', lk.tipo || '')}</select></label>
        <label class="field"><span>Nº da NF</span><input type="text" id="lk-nf" value="${h(lk.numero || d.data.nota.numero || '')}"></label>
        <label class="field"><span>CNPJ do remetente</span><input type="text" id="lk-cnpj" value="${h(U.fmtCNPJ(lk.cnpjRemetente || d.data.nota.cnpjRemetente || ''))}"></label>
      </div>
      <div class="small muted">Vínculo atual: ${ch ? `NF ${h(ch.numero)} · ${ch.tipo} · ref. ${h(U.refLabel(ch.referencia))} · ${ch.origem === 'previa' ? 'com relatório de prévia' : 'sem relatório de prévia'}` : 'não vinculado'}</div>`;
    openDrawer(`<div class="dh"><div><h3>Vínculo do documento</h3><div class="sub">${h(d.fileName)}</div></div><button class="btn icon ghost close" type="button" data-act="close-drawer" aria-label="Fechar">${ic('x')}</button></div>
      <div class="db">${body}<div class="row"><button class="btn primary" type="button" data-act="save-link" data-doc="${h(d.id)}">${ic('save')} Salvar vínculo</button><button class="btn" type="button" data-act="close-drawer">Cancelar</button></div></div>`);
  }

  function saveLink(docId) {
    const d = App.state.docs.find(x => x.id === docId);
    if (!d) return;
    if (d.kind === 'previa') d.link = { companyId: $('#lk-emp').value };
    else if (MAKRO.includes(d.kind)) {
      d.link ={ companyId: $('#lk-emp').value, referencia: U.refKey($('#lk-ref').value) || d.data.referencia };
      const c = App.state.companies.find(x => x.id === d.link.companyId);
      if (c && d.data.codEscritorio && !c.codEscritorio) c.codEscritorio = d.data.codEscritorio;
    }
    else d.link = { companyId: $('#lk-emp').value, referencia: U.refKey($('#lk-ref').value), tipo: $('#lk-tipo').value, numero: U.digits($('#lk-nf').value), cnpjRemetente: U.digits($('#lk-cnpj').value) };
    d.link.manual = true; // ajustado pelo usuário: preservado se o arquivo for reimportado
    closeDrawer();
    commit();
    toast('Vínculo atualizado.', 'ok');
  }

  /* ============================================================
   * Revisão
   * ============================================================ */
  function filteredFindings() {
    const f = App.ui.rev;
    const casa = buscaDe(f);
    const min = f.min ? U.num(f.min) : 0;
    let list = App.model.findings.filter(x => inScope(x)
      && (!f.tipo || x.tipo === f.tipo)
      && f.forca.includes(x.forca)
      && (!f.regra || x.ruleId === f.regra)
      && (f.status === 'todos' ? true : f.status ? x.status === f.status : x.status !== 'descartado')
      && (!f.uf || x.ufRemetente === f.uf)
      && (!min || x.valorRevisar >= min)
      && casa([x.numero, x.descricao, x.ncm, U.fmtNCM(x.ncm), x.cest, U.fmtCEST(x.cest), x.regra, x.resumo, x.cnpjRemetente, U.fmtCNPJ(x.cnpjRemetente), x.chave, x.gtin].join(' ')));
    if (f.sort === 'valor') list = list.slice().sort((a, b) => b.valorRevisar - a.valorRevisar);
    else if (f.sort === 'nf') list = list.slice().sort((a, b) => String(a.referencia).localeCompare(String(b.referencia)) || (+a.numero - +b.numero) || (b.valorRevisar - a.valorRevisar));
    return list;
  }

  function viewRevisao() {
    const f = App.ui.rev;
    const all = App.model.findings.filter(inScope);
    const regras = U.uniq(all.map(x => x.ruleId));
    const ufs = U.uniq(all.map(x => x.ufRemetente).filter(Boolean)).sort();
    return `<div class="stack">
      <div class="card">
        <div class="toolbar">
          ${buscaHTML('rev', 'Buscar NF, produto, NCM, CEST, CNPJ, chave…', 'Buscar')}
          <select data-f="rev.tipo" aria-label="Tributo">${opt('', 'ST e Equalização', f.tipo)}${opt('ST', 'Somente ICMS-ST', f.tipo)}${opt('EQ', 'Somente Equalização', f.tipo)}</select>
          <select data-f="rev.regra" aria-label="Tipo de achado">${opt('', 'Todos os achados', f.regra)}${regras.map(r => opt(r, L.REGRAS[r].nome, f.regra)).join('')}</select>
          <select data-f="rev.status" aria-label="Status">${opt('', 'Ativos (exceto descartados)', f.status)}${Object.entries(L.STATUS).map(([k, v]) => opt(k, v, f.status)).join('')}${opt('todos', 'Todos os status', f.status)}</select>
          <select data-f="rev.uf" aria-label="UF de origem">${opt('', 'Todas as UF', f.uf)}${ufs.map(u => opt(u, u, f.uf)).join('')}</select>
          <input type="text" data-f="rev.min" value="${h(f.min)}" placeholder="Valor mín. R$" style="width:120px" inputmode="decimal" aria-label="Valor mínimo">
          <select data-f="rev.sort" aria-label="Ordenar">${opt('forca', 'Ordenar: força e valor', f.sort)}${opt('valor', 'Ordenar: maior valor', f.sort)}${opt('nf', 'Ordenar: NF', f.sort)}</select>
        </div>
        <div class="toolbar" style="padding-top:0">
          <span class="small muted">Força:</span>
          <div class="chips">${['forte', 'moderada', 'atencao'].map(k => `<button type="button" class="chip ${f.forca.includes(k) ? 'on ' + k : ''}" data-act="toggle-forca" data-v="${k}" title="${h(L.FORCAS[k].desc)}"><i class="dot ${k}"></i>${L.FORCAS[k].nome}</button>`).join('')}</div>
          <button class="btn sm ghost" type="button" data-act="clear-filters">${ic('x')} Limpar filtros</button>
        </div>
        <div id="rev-results"></div>
      </div>
    </div>`;
  }

  function renderRevResults() {
    const box = $('#rev-results');
    if (!box) return;
    const list = filteredFindings();
    const f = App.ui.rev;
    const pages = Math.max(1, Math.ceil(list.length / PAGE));
    if (f.page > pages) f.page = pages;
    const slice = list.slice((f.page - 1) * PAGE, f.page * PAGE);
    const cons = R.consolidar(App.model, list.filter(x => !['descartado', 'indeferido'].includes(x.status)));
    const totCons = U.sum(cons, x => x.total);
    const byF = { forte: 0, moderada: 0, atencao: 0 };
    list.forEach(x => { byF[x.forca] += x.valorRevisar; });
    const selN = [...App.sel].filter(id => App.model.findingsById.has(id)).length;
    const allSel = slice.length && slice.every(x => App.sel.has(x.id));
    box.innerHTML = `
      <div class="sumline"><b>${list.length} achado(s)</b><span>· a revisar (consolidado, sem dupla contagem): <b>${U.brl(totCons)}</b></span>
        <span class="muted small">forte ${U.brl(byF.forte)} · moderada ${U.brl(byF.moderada)} · atenção ${U.brl(byF.atencao)}</span>
        <div class="sp">
          <button class="btn sm" type="button" data-act="export-xlsx" title="Planilha com base legal e fundamentação">${ic('download')} Excel</button>
          <button class="btn sm" type="button" data-act="open-req">${ic('doc')} Requerimento</button>
          <button class="btn sm" type="button" data-act="open-efazenda" title="Lista das NFs para o pedido no e-Fazenda">${ic('list')} Lista e-Fazenda</button>
          <button class="btn sm" type="button" data-act="export-produtos" title="Produtos com ICMS-ST para segregar no PGDAS-D">${ic('download')} Produtos c/ ST</button>
          <button class="btn sm" type="button" data-act="export-sos" title="Relação dos itens no modelo do SOS Reforma (CNPJ, NCM, Descrição, GTIN, Código do Produto)">${ic('download')} SOS Reforma</button>
          <button class="btn sm ghost" type="button" data-act="print" title="Imprimir esta lista">${ic('printer')}</button>
        </div></div>
      ${selN ? `<div class="bulk"><b>${selN} selecionado(s)</b> — marcar como:
        ${['pedir', 'solicitado', 'deferido', 'indeferido', 'descartado', 'novo'].map(s => `<button class="btn sm" type="button" data-act="bulk-status" data-v="${s}">${h(L.STATUS[s])}</button>`).join('')}
        <button class="btn sm ghost" type="button" data-act="clear-sel">Limpar seleção</button></div>` : ''}
      <div class="table-wrap"><table class="data">
        <thead><tr><th><input type="checkbox" data-selall ${allSel ? 'checked' : ''} aria-label="Selecionar página"></th><th>Força</th><th>NF</th><th>Tributo</th><th>Item</th><th class="num">ICMS cobrado</th><th class="num">A revisar</th><th>Achado</th><th>Base legal</th><th>Fundamentação</th><th>Status</th></tr></thead>
        <tbody>${slice.length ? slice.map(x => `<tr class="click ${App.sel.has(x.id) ? 'sel' : ''}" data-fid="${h(x.id)}" tabindex="0">
          <td><input type="checkbox" data-sel="${h(x.id)}" ${App.sel.has(x.id) ? 'checked' : ''} aria-label="Selecionar"></td>
          <td>${forcaPill(x.forca)}</td>
          <td class="nowrap"><b>${h(x.numero)}</b><div class="sub">${h(U.refLabel(x.referencia))}${x.ufRemetente ? ' · ' + h(x.ufRemetente) : ''}</div></td>
          <td>${tipoPill(x.tipo, x.tributoCodigo)}</td>
          <td class="desc"><div class="clamp2">${x.descricao ? h(x.descricao) : '<i class="muted">NF inteira</i>'}</div><div class="sub">${h(ncmCest(x.ncm, x.cest))}</div></td>
          <td class="num">${U.brl(x.icmsCobrado)}</td>
          <td class="num strong">${U.brl(x.valorRevisar)}</td>
          <td style="min-width:200px"><div class="strong small">${h(x.regra)}</div><div class="sub clamp2">${h(x.resumo)}</div></td>
          <td class="small" style="min-width:190px;max-width:260px">${h(L.citacoes(x.baseLegal).slice(0, 3).join('; '))}${x.baseLegal.length > 3 ? '…' : ''}</td>
          <td class="fund"><div class="clamp3">${h(x.fundamentacao)}</div></td>
          <td>${statusPill(x.status)}${x.protocolo ? `<div class="sub">${h(x.protocolo)}</div>` : ''}</td></tr>`).join('') : `<tr class="empty-row"><td colspan="11">${App.model.findings.length ? 'Nenhum achado com esses filtros.' : 'Nenhum achado ainda. Importe os relatórios de prévia e as memórias de cálculo.'}</td></tr>`}</tbody>
      </table></div>
      ${pages > 1 ? `<div class="pager">Página ${f.page} de ${pages}<button class="btn sm" type="button" data-act="page" data-t="rev" data-p="${f.page - 1}" ${f.page <= 1 ? 'disabled' : ''}>Anterior</button><button class="btn sm" type="button" data-act="page" data-t="rev" data-p="${f.page + 1}" ${f.page >= pages ? 'disabled' : ''}>Próxima</button></div>` : ''}`;
  }

  /** Itens da relação oficial (Subanexo I) correspondentes ao item de ST. */
  function oficialHTML(it) {
    const o = it.oficial;
    if (!o) return '';
    if (!o.cands.length) return `<div class="sec"><h4>Relação oficial (Subanexo I do Anexo III do RICMS/MS)</h4><div class="callout warn small">Nem o CEST${U.digits(it.cest) ? ` ${h(U.fmtCEST(it.cest))}` : ''} nem o NCM ${h(U.fmtNCM(it.ncm))} constam da relação de mercadorias sujeitas à ST em MS.</div></div>`;
    const mv = v => v === undefined || v === null ? '—' : U.fmt(v, 2);
    return `<div class="sec"><h4>Relação oficial (Subanexo I do Anexo III do RICMS/MS)</h4>
      <div class="muted small" style="margin-bottom:6px">${o.por === 'cest' ? `Encontrado pelo CEST ${h(U.fmtCEST(it.cest || it.cestXml))}.` : `Sem CEST na relação: itens que abrangem o NCM ${h(U.fmtNCM(it.ncm))} — confira qual descrição corresponde ao produto.`}</div>
      <div class="table-wrap"><table class="data"><thead><tr><th>Item / CEST</th><th>Descrição oficial</th><th class="num">MVA orig.</th><th class="num">4%</th><th class="num">7%</th><th class="num">12%</th></tr></thead><tbody>
      ${o.cands.slice(0, 6).map(c => `<tr><td class="small nowrap">${h(c.item)}<div class="sub">${h(U.fmtCEST(c.cest))}</div></td><td class="small">${h(c.desc)}${c.cond ? `<div class="sub">${h(c.cond)}</div>` : ''}${c.mvaTxt ? `<div class="sub">MVA: ${h(c.mvaTxt)}</div>` : ''}<div class="sub">NCM ${h((c.ncm || []).map(U.fmtNCM).join(', ') || '—')}</div></td><td class="num">${mv(c.mva)}</td><td class="num">${mv(c.mva4)}</td><td class="num">${mv(c.mva7)}</td><td class="num">${mv(c.mva12)}</td></tr>`).join('')}
      ${o.cands.length > 6 ? `<tr><td colspan="6" class="small muted">e mais ${o.cands.length - 6} item(ns)</td></tr>` : ''}
      </tbody></table></div></div>`;
  }

  function itemKV(it) {
    if (!it) return '';
    const kv = (lb, v) => `<div><span>${h(lb)}</span><b>${v}</b></div>`;
    if (it.tipo === 'ST') {
      return `<div class="sec"><h4>Dados do item (memória ST)</h4><div class="kv card card-pad">
        ${kv('NCM / CEST', h(ncmCest(it.ncm, it.cest) || '—'))}${kv('GTIN', h(it.gtin || '—'))}${kv('CST / CFOP', h(`${it.cst || '—'} / ${it.cfop || '—'}`))}
        ${kv('Quantidade', h(`${U.fmt(it.qtd || 0, 2)} ${it.un || ''}`))}${kv('Valor da mercadoria', U.brl(it.valorTotal))}${kv('IPI', U.brl(it.ipi))}
        ${kv('Frete / outros', `${U.brl(it.frete)} / ${U.brl(it.outros)}`)}${kv('Custo final', U.brl(it.custoFinal))}${kv('MVA ajustada aplicada', it.mvaAj === null ? (it.temPauta ? 'pauta (PMPF)' : '—') : U.pct(it.mvaAj))}
        ${kv('MVA original equivalente', it.mvaOrig === null ? '—' : U.pct(it.mvaOrig))}${kv('MVA de referência', it.mvaTab === null || it.mvaTab === undefined ? (it.oficial && it.oficial.cands.length ? 'sem MVA na relação' : 'não encontrada') : `${U.pct(it.mvaTab)} <span class="sub">(${it.mvaRef && it.mvaRef.oficial ? 'Subanexo I' : 'sua tabela'})</span>`)}${kv('Base ST', U.brl(it.bcST))}
        ${kv('Alíquota interna', U.pct(it.aliqIntra))}${kv('Alíq. interestadual', `${U.pct(it.aliqInter || 0)} <span class="sub">(${h(it.aliqInterFonte || '')})</span>`)}${kv('Crédito admitido', U.brl(it.credito))}
        ${kv('ICMS cobrado', U.brl(it.icms))}${kv('ICMS recalculado', U.brl(it.icmsCalc))}${it.xmlItem ? kv('XML: ICMS-ST retido', U.brl(it.xmlItem.vICMSST || 0)) : ''}
      </div></div>${oficialHTML(it)}`;
    }
    return `<div class="sec"><h4>Dados do item (memória Equalização)</h4><div class="kv card card-pad">
      ${kv('NCM', h(U.fmtNCM(it.ncm) + (it.ncmTruncado ? ' (truncado)' : '')))}${kv('Valor da mercadoria', U.brl(it.valorTotal))}${kv('Frete / seguro', `${U.brl(it.frete)} / ${U.brl(it.seguro)}`)}
      ${kv('IPI / outros', `${U.brl(it.ipi)} / ${U.brl(it.outros)}`)}${kv('Desconto', U.brl(it.desconto))}${kv('Base', U.brl(it.base))}
      ${kv('Percentual', U.pct(it.percentual || 0))}${kv('ICMS cobrado', U.brl(it.icms))}${kv('ICMS recalculado', U.brl(it.icmsCalc))}
    </div></div>`;
  }

  function destSelect(it) {
    const d = it.dest || { valor: '', origem: '' };
    const cur = d.origem === 'usuario' ? d.valor : '';
    const sug = d.origem === 'sugestao' ? ` (sugestão: ${L.DESTINACOES[d.valor]})` : '';
    return `<select data-dest="${h(it.id)}" aria-label="Destinação do produto">${Object.entries(L.DESTINACOES).map(([k, v]) => opt(k, k === '' ? 'Automático' + sug : v, cur)).join('')}</select>`;
  }

  function openFinding(id) {
    const m = App.model;
    const f = m.findingsById.get(id);
    if (!f) return;
    const it = f.itemId ? m.itemsById.get(f.itemId) : null;
    const c = m.companies.get(f.companyId);
    const R_ = L.REGRAS[f.ruleId];
    openDrawer(`<div class="dh"><div>
        <div class="row">${forcaPill(f.forca)}${tipoPill(f.tipo, f.tributoCodigo)}<span class="pill neutro">${h(f.categoria)}</span></div>
        <h3 style="margin-top:8px">${h(f.regra)}</h3>
        <div class="sub">NF ${h(f.numero)} · ${h(U.fmtCNPJ(f.cnpjRemetente))}${f.ufRemetente ? '/' + h(f.ufRemetente) : ''} · ref. ${h(U.refLabel(f.referencia))} · ${h(nomeCurto(c))}</div>
      </div><button class="btn icon ghost close" type="button" data-act="close-drawer" aria-label="Fechar">${ic('x')}</button></div>
      <div class="db">
        <div class="kv card card-pad">
          <div><span>ICMS cobrado</span><b>${U.brl(f.icmsCobrado)}</b></div>
          <div><span>Valor a revisar</span><b style="color:var(--${f.forca})">${U.brl(f.valorRevisar)}</b></div>
          <div><span>Devido estimado</span><b>${f.valorDevido === null ? '—' : U.brl(f.valorDevido)}</b></div>
          <div><span>Ação sugerida</span><b>${h(f.acao)}</b></div>
        </div>
        <div class="sec"><h4>Resumo</h4><div>${h(f.resumo)}</div>${f.descricao ? `<div class="small" style="margin-top:4px"><b>${h(f.descricao)}</b> <span class="sub">${h(ncmCest(f.ncm, f.cest))}</span></div>` : ''}</div>
        ${itemKV(it)}
        ${it && it.tipo === 'ST' ? `<div class="sec"><h4>Destinação do produto</h4><div class="row">${destSelect(it)}<span class="small muted">Vale para as próximas análises desta empresa (por GTIN ou descrição).</span></div></div>` : ''}
        <div class="sec"><h4>Fundamentação</h4><div class="fundbox">${h(f.fundamentacao)}</div>
          <div class="row" style="margin-top:8px"><button class="btn sm" type="button" data-act="copy-fund" data-fid="${h(f.id)}">${ic('copy')} Copiar fundamentação</button></div></div>
        <div class="sec"><h4>Base legal</h4><div class="lawlist">${f.baseLegal.map(id2 => { const n = L.NORMAS[id2]; return n ? `<div class="law"><b>${h(n.cit)}${n.url ? ` <a href="${h(n.url)}" target="_blank" rel="noopener" title="Abrir a norma">${ic('external')}</a>` : ''}</b><span>${h(n.texto)}</span></div>` : ''; }).join('')}</div></div>
        <div class="sec"><h4>Documentos para anexar</h4><ul class="steps small">${(f.documentos || []).map(d => `<li>${h(d)}</li>`).join('')}</ul></div>
        <div class="sec card card-pad"><h4>Acompanhamento do pedido</h4>
          <div class="grid g2">
            <label class="field"><span>Status</span><select data-dec="status" data-fid="${h(f.id)}">${Object.entries(L.STATUS).map(([k, v]) => opt(k, v, f.status)).join('')}</select></label>
            <label class="field"><span>Protocolo</span><input type="text" data-dec="protocolo" data-fid="${h(f.id)}" value="${h(f.protocolo)}" placeholder="nº do pedido"></label>
            <label class="field"><span>Data do pedido</span><input type="date" data-dec="data" data-fid="${h(f.id)}" value="${h(f.dataPedido)}"></label>
            <label class="field"><span>Observações</span><input type="text" data-dec="obs" data-fid="${h(f.id)}" value="${h(f.obs)}"></label>
          </div>
        </div>
        <div class="row"><button class="btn" type="button" data-act="open-nf" data-nf="${h(f.nfKey)}">${ic('file')} Ver a NF completa</button><span class="sub">${h(R_.categoria)} · ${h(L.FORCAS[f.forca].desc)}</span></div>
      </div>`);
  }

  function saveDecision(el) {
    const id = el.dataset.fid, k = el.dataset.dec;
    const dec = App.state.decisions[id] || {};
    dec[k] = el.value;
    if (k === 'status' && el.value === 'solicitado' && !dec.data) dec.data = U.today();
    dec.atualizadoEm = new Date().toISOString();
    App.state.decisions[id] = dec;
    recompute(); persist();
    renderNav();
    if (App.ui.view === 'revisao') renderRevResults();
    if (k === 'status' && el.value === 'solicitado') { const inp = document.querySelector(`[data-dec="data"][data-fid="${CSS.escape(id)}"]`); if (inp && !inp.value) inp.value = dec.data; }
  }

  /** Grava a destinação de cada produto (pelo GTIN ou pela descrição) para a empresa; '' volta ao automático. Devolve quantos produtos. */
  function gravarDestinacao(itens, valor) {
    const chaves = new Set();
    itens.forEach(it => {
      const g = U.digits(it.gtin);
      const key = g.length >= 8 ? `${it.companyId}|G${g}` : `${it.companyId}|D${U.normKey(it.descricao).slice(0, 50)}`;
      E.catKeys(it.companyId, it).filter(k => !k.startsWith('*|')).forEach(k => { delete App.state.catalog[k]; });
      if (valor) App.state.catalog[key] = { destinacao: valor, descricao: it.descricao, ncm: it.ncm, gtin: g, companyId: it.companyId, atualizadoEm: new Date().toISOString() };
      chaves.add(key);
    });
    return chaves.size;
  }

  function setDestinacao(el) {
    const it = App.model.itemsById.get(el.dataset.dest);
    if (!it) return;
    gravarDestinacao([it], el.value);
    commit({ render: false });
    renderNav();
    if (App.ui.view === 'revisao') renderRevResults();
    if (App.ui.view === 'notas') renderNotasView();
    toast(el.value ? `Destinação "${L.DESTINACOES[el.value]}" registrada para este produto.` : 'Destinação voltou para automático.', 'ok');
    const dr = $('#drawer');
    if (dr.classList.contains('open') && dr.dataset.nf) openNF(dr.dataset.nf);
  }

  /* ============================================================
   * Notas e itens
   * ============================================================ */
  function nfRows() {
    const m = App.model;
    const f = App.ui.notas;
    const casa = buscaDe(f);
    return m.nfs.map(nf => {
      const chs = nf.charges.filter(inScope);
      if (!chs.length) return null;
      const st = chs.filter(c => c.tipo === 'ST'), eq = chs.filter(c => c.tipo === 'EQ');
      const fs = m.findings.filter(x => x.nfKey === nf.key && inScope(x) && !['descartado', 'indeferido'].includes(x.status));
      return {
        nf, chs, st, eq, stICMS: U.sum(st, c => c.valorICMS), eqICMS: U.sum(eq, c => c.valorICMS),
        baseST: U.sum(st, c => c.somaBase), baseEQ: U.sum(eq, c => c.somaBase), semItens: chs.some(c => !c.itens.length),
        rev: U.sum(chs, c => c.revisao.total), fs, flag: (App.state.noteFlags || {})[nf.key]
      };
    }).filter(Boolean).filter(r => (!f.tipo || (f.tipo === 'AMBOS' ? r.st.length && r.eq.length : f.tipo === 'ST' ? r.st.length : r.eq.length))
      && (!f.achados || r.rev > 0)
      && (!f.soSel || App.selNotas.has(r.nf.key))
      && casa([r.nf.numero, r.nf.cnpjRemetente, U.fmtCNPJ(r.nf.cnpjRemetente), r.nf.chave, r.nf.remetenteNome, r.nf.ufRemetente].concat(r.chs.flatMap(c => c.itens.map(i => i.descricao + ' ' + i.ncm + ' ' + (i.cest || '')))).join(' ')))
      .sort((a, b) => b.rev - a.rev || (+a.nf.numero - +b.nf.numero));
  }

  function viewNotas() {
    const modo = ['itens', 'memoria', 'entradas'].includes(App.ui.notas.modo) ? App.ui.notas.modo : 'notas';
    const seletor = `<div class="chips" role="group" aria-label="Ver por">${[['notas', 'Notas', 'Notas cobradas pela SEFAZ'], ['itens', 'Itens', 'Itens cobrados pela SEFAZ'], ['memoria', 'Memória de cálculo', 'Memória de cálculo da SEFAZ, linha a linha'], ['entradas', 'Entradas escrituradas', 'Todos os itens das notas de entrada da escrituração (Domínio ou SPED), com ou sem cobrança da SEFAZ']].map(([k, n, t]) => `<button type="button" class="chip ${modo === k ? 'on' : ''}" aria-pressed="${modo === k}" data-act="modo-notas" data-v="${k}" title="${h(t)}">${n}</button>`).join('')}</div>`;
    if (modo === 'itens') return viewItens(seletor);
    if (modo === 'memoria') return viewMemoria(seletor);
    if (modo === 'entradas') return viewEntradas(seletor);
    const f = App.ui.notas;
    return `<div class="card">
      <div class="toolbar">
        ${seletor}
        ${buscaHTML('notas', 'Buscar NF, CNPJ, chave, produto, NCM…', 'Buscar notas')}
        <select data-f="notas.tipo" aria-label="Tributo">${opt('', 'Todas as cobranças', f.tipo)}${opt('ST', 'Com ICMS-ST', f.tipo)}${opt('EQ', 'Com Equalização', f.tipo)}${opt('AMBOS', 'Cobradas nos dois (ST e EQ)', f.tipo)}</select>
        <label class="check small"><input type="checkbox" data-f="notas.achados" ${f.achados ? 'checked' : ''}> Somente com valor a revisar</label>
      </div>
      <div id="notas-results"></div>
    </div>`;
  }

  /* ---------- Itens: lista para conferência (filtro de revisão, agrupamento e exportação) ---------- */
  const gtinDe = it => { const d = U.digits(it.gtin || (it.xmlItem && it.xmlItem.gtin)); return [8, 12, 13, 14].includes(d.length) && !/^0+$/.test(d) ? d : ''; };
  /** Itens da relação oficial (Subanexo I) para o item: o do motor (ST) ou, na Equalização, uma busca pelo NCM. */
  function oficialDe(it) {
    if (it.oficial) return it.oficial;
    const sub = App.model.subanexo;
    if (!sub || !global.RST_SUB) return null;
    if (!('_oficial' in it)) Object.defineProperty(it, '_oficial', { value: global.RST_SUB.buscarItem(sub, it.cest || it.cestXml, it.ncm), enumerable: false });
    return it._oficial;
  }
  const subPrincipal = it => { const o = oficialDe(it); if (!o || !o.cands.length) return null; return ((o.especificos && o.especificos.length) ? o.especificos : o.cands)[0]; };
  const lst = (a, n = 3) => a.slice(0, n).join(', ') + (a.length > n ? ` +${a.length - n}` : '');
  /** Primeira letra minúscula, preservando siglas ("NCM", "GTIN", "CEST"). */
  const inicialMin = s => /^[A-ZÀ-Ý]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);

  const AGRUPAR = {
    descricao: { nome: 'Descrição', chave: r => U.normKey(r.it.descricao), rot: r => r.it.descricao },
    ncm: { nome: 'NCM', chave: r => U.digits(r.it.ncm), rot: r => r.it.ncm ? 'NCM ' + U.fmtNCM(r.it.ncm) : 'Sem NCM' },
    cest: { nome: 'CEST', chave: r => U.digits(r.it.cest), rot: r => U.fmtCEST(r.it.cest) ? 'CEST ' + U.fmtCEST(r.it.cest) : 'Sem CEST' },
    ncmcest: { nome: 'NCM e CEST', chave: r => `${U.digits(r.it.ncm)}|${U.digits(r.it.cest)}`, rot: r => ncmCest(r.it.ncm, r.it.cest) || 'Sem NCM e CEST' },
    gtin: { nome: 'GTIN', chave: r => gtinDe(r.it), rot: r => gtinDe(r.it) ? 'GTIN ' + gtinDe(r.it) : 'Sem GTIN' },
    fornecedor: { nome: 'Fornecedor', chave: r => r.it.cnpjRemetente || '', rot: r => [(r.nf && r.nf.remetenteNome) || '', U.fmtCNPJ(r.it.cnpjRemetente) || 'Sem CNPJ', r.it.ufRemetente].filter(Boolean).join(' · ') },
    nf: { nome: 'Nota fiscal', chave: r => r.it.nfKey, rot: r => `NF ${r.it.numero}${r.it.cnpjRemetente ? ' · ' + U.fmtCNPJ(r.it.cnpjRemetente) : ''}` },
    tributo: { nome: 'Tributo', chave: r => r.it.tipo, rot: r => r.it.tipo === 'ST' ? 'ICMS-ST (333)' : 'Equalização (349)' },
    referencia: { nome: 'Referência', chave: r => r.it.referencia || '', rot: r => 'Ref. ' + U.refLabel(r.it.referencia), sk: r => String(r.it.referencia || '') },
    // na Equalização, o item da relação vem só pelo NCM: fica em grupo separado, para não se misturar com o que foi cobrado como ST
    segmento: { nome: 'Segmento da ST', chave: r => { const e = subPrincipal(r.it); return `${r.it.tipo}:${e ? e.seg : '-'}`; }, rot: r => { const e = subPrincipal(r.it), sub = App.model.subanexo, nomeSeg = e ? `segmento ${e.seg} — ${(sub && sub.segmentos[e.seg]) || ''}` : ''; return r.it.tipo === 'EQ' ? (e ? `Equalização — NCM também aparece no ${nomeSeg}` : 'Equalização — NCM fora da relação de ST') : (e ? nomeSeg.charAt(0).toUpperCase() + nomeSeg.slice(1) : 'ICMS-ST — fora da relação de ST'); }, sk: r => { const e = subPrincipal(r.it); return `${r.it.tipo === 'EQ' ? 'Z' : 'A'}${e ? e.seg : '99'}`; } },
    itemsub: { nome: 'Item do Subanexo I', chave: r => { const e = subPrincipal(r.it); return `${r.it.tipo}:${e ? e.cest : '-'}`; }, rot: r => { const e = subPrincipal(r.it), txt = e ? `item ${e.item} · CEST ${U.fmtCEST(e.cest)} — ${e.desc}` : ''; return r.it.tipo === 'EQ' ? (e ? `Equalização — NCM também aparece no ${txt}` : 'Equalização — NCM fora da relação de ST') : (e ? txt.charAt(0).toUpperCase() + txt.slice(1) : 'ICMS-ST — fora da relação de ST'); }, sk: r => { const e = subPrincipal(r.it); return `${r.it.tipo === 'EQ' ? 'Z' : 'A'}${e ? e.cest : '9999999'}`; } },
    mva: { nome: 'MVA aplicada', chave: r => r.it.tipo === 'ST' && r.it.mvaAj !== null && r.it.mvaAj !== undefined ? U.fmt(r.it.mvaAj, 1) : 'x', rot: r => r.it.tipo === 'ST' ? (r.it.mvaAj === null || r.it.mvaAj === undefined ? 'MVA não calculada (pauta)' : 'MVA ' + U.fmt(r.it.mvaAj, 1) + '%') : 'Equalização (sem MVA)', sk: r => r.it.tipo === 'ST' && r.it.mvaAj !== null && r.it.mvaAj !== undefined ? r.it.mvaAj : 1e9 },
    percentual: { nome: 'Percentual da Equalização', chave: r => r.it.tipo === 'EQ' ? String(r.it.percentual || 0) : 'x', rot: r => r.it.tipo === 'EQ' ? 'Percentual ' + U.pct(r.it.percentual || 0) : 'ICMS-ST (sem percentual)', sk: r => r.it.tipo === 'EQ' ? (r.it.percentual || 0) : 1e9 },
    situacao: { nome: 'Situação na revisão', chave: r => r.forca || 'sem', rot: r => r.forca ? L.FORCAS[r.forca].nome : 'Sem apontamento', sk: r => r.forca ? L.FORCAS[r.forca].ordem : 9 },
    cfopesc: { nome: 'CFOP escriturado', chave: r => r.esc ? (r.esc.cfop || 'sem') : 'nao', rot: r => r.esc ? (r.esc.cfop ? `CFOP ${r.esc.cfop} — ${CLASSE(r.esc.classe).nome}` : 'Escriturado sem CFOP') : 'Não localizado na escrituração', sk: r => r.esc ? (r.esc.cfop || '0') : '9999' }
  };
  /** Opções de agrupamento (o CFOP escriturado só aparece com a escrituração importada). */
  const agruparOpts = cur => Object.entries(AGRUPAR).filter(([k]) => k !== 'cfopesc' || cruzEnt().docs.length).map(([k, a]) => opt(k, 'Agrupar por ' + inicialMin(a.nome), cur)).join('');

  /** Filtro pela classificação da escrituração do item cobrado. */
  const passaEsc = (r, v) => v === 'nao' ? !r.esc : !!r.esc && (v === 'uso' ? USO.includes(r.esc.classe) : v === 'revenda' ? ['revenda', 'revenda_st'].includes(r.esc.classe) : !USO.concat('revenda', 'revenda_st').includes(r.esc.classe));

  /** Itens no escopo (empresa e referência do topo) com os achados ativos, o valor a revisar e a escrituração de cada um. */
  function itemRows(f = App.ui.itens) {
    const m = App.model, casa = buscaDe(f), X = cruzEnt();
    const ativos = m.findings.filter(x => inScope(x) && !['descartado', 'indeferido'].includes(x.status));
    const porItem = U.groupBy(ativos.filter(x => x.itemId), x => x.itemId);
    const porCobranca = U.groupBy(ativos.filter(x => !x.itemId), x => x.chargeId);
    const filtrarEsc = f.esc && X.docs.length;
    return m.items.filter(inScope).map(it => {
      const fsI = porItem[it.id] || [], fsN = porCobranca[it.chargeId] || [];
      const fs = fsI.concat(fsN); // achado da NF inteira (ex.: devolução, ME isenta) vale para todos os itens dela
      const forca = fs.length ? fs.map(x => x.forca).sort((a, b) => L.FORCAS[a].ordem - L.FORCAS[b].ordem)[0] : '';
      const icms = it.icms || 0;
      const rev = U.round2(fsN.some(x => x.integral) ? icms : Math.min(icms, U.sum(fsI, x => x.valorRevisar)));
      return { it, fs, forca, rev, nf: m.nfsByKey.get(it.nfKey), esc: X.porItemSefaz.get(it.id) || null };
    }).filter(r => (!f.tipo || r.it.tipo === f.tipo)
      && (!f.revisao || (f.revisao === 'com' ? r.fs.length > 0 : f.revisao === 'valor' ? r.rev > 0 : r.fs.length === 0))
      && (!f.soSel || App.selItens.has(r.it.id))
      && (!filtrarEsc || passaEsc(r, f.esc))
      && casa([r.it.descricao, r.it.ncm, U.fmtNCM(r.it.ncm), r.it.cest, U.fmtCEST(r.it.cest), gtinDe(r.it), 'NF ' + r.it.numero, r.it.cnpjRemetente, U.fmtCNPJ(r.it.cnpjRemetente), r.nf && r.nf.remetenteNome, r.esc && 'CFOP ' + r.esc.cfop].filter(Boolean).join(' ')));
  }

  const ordenar = (lista, ordem, rotulo, icms, rev, sk) => lista.sort((a, b) => ordem === 'icms' ? icms(b) - icms(a)
    : ordem === 'rev' ? (rev(b) - rev(a)) || (icms(b) - icms(a))
      : (sk && typeof sk(a) === 'number' ? sk(a) - sk(b) : String(sk ? sk(a) : rotulo(a)).localeCompare(String(sk ? sk(b) : rotulo(b)), 'pt-BR', { numeric: true })));

  function agruparItens(rows, crit) {
    const A = AGRUPAR[crit];
    const mapa = new Map();
    rows.forEach(r => { const k = A.chave(r); let g = mapa.get(k); if (!g) { g = { k: `${crit}:${k}`, rot: A.rot(r), sk: A.sk ? A.sk(r) : null, rows: [] }; mapa.set(k, g); } g.rows.push(r); });
    const lista = [...mapa.values()].map(g => Object.assign(g, {
      itens: g.rows.length, nfs: U.uniq(g.rows.map(r => r.it.nfKey)).length,
      valor: U.round2(U.sum(g.rows, r => r.it.valorTotal)), icms: U.round2(U.sum(g.rows, r => r.it.icms)), rev: U.round2(U.sum(g.rows, r => r.rev)),
      comAchado: g.rows.filter(r => r.fs.length).length,
      ncms: U.uniq(g.rows.map(r => U.fmtNCM(r.it.ncm)).filter(Boolean)), cests: U.uniq(g.rows.map(r => U.fmtCEST(r.it.cest)).filter(Boolean)),
      descs: U.uniq(g.rows.map(r => r.it.descricao)),
      mvas: U.uniq(g.rows.filter(r => r.it.tipo === 'ST' && r.it.mvaAj !== null && r.it.mvaAj !== undefined).map(r => U.fmt(r.it.mvaAj, 2) + '%')),
      tipos: U.uniq(g.rows.map(r => r.it.tipo))
    }));
    return ordenar(lista, App.ui.itens.ordem, g => g.rot, g => g.icms, g => g.rev, A.sk ? g => g.sk : null);
  }

  function viewItens(seletor) {
    const f = App.ui.itens;
    const temEsc = cruzEnt().docs.length > 0;
    return `<div class="card">
      <div class="toolbar">
        ${seletor}
        ${buscaHTML('itens', 'Buscar produto, NCM, CEST, GTIN, NF, fornecedor…', 'Buscar itens')}
        <select data-f="itens.tipo" aria-label="Tributo">${opt('', 'ST e Equalização', f.tipo)}${opt('ST', 'ICMS-ST', f.tipo)}${opt('EQ', 'Equalização', f.tipo)}</select>
        <select data-f="itens.revisao" aria-label="Revisão">${opt('', 'Todos os itens', f.revisao)}${opt('com', 'Para revisão (com achado)', f.revisao)}${opt('valor', 'Com valor a revisar', f.revisao)}${opt('sem', 'Sem apontamento', f.revisao)}</select>
        ${temEsc ? `<select data-f="itens.esc" aria-label="Escrituração">${opt('', 'Escrituração: todos', f.esc)}${opt('uso', 'Escriturados como uso e consumo ou ativo', f.esc)}${opt('revenda', 'Escriturados como revenda', f.esc)}${opt('outra', 'Escriturados com outro CFOP', f.esc)}${opt('nao', 'Não localizados na escrituração', f.esc)}</select>` : ''}
        <select data-f="itens.agrupar" aria-label="Agrupar">${opt('', 'Sem agrupar', f.agrupar)}${agruparOpts(f.agrupar)}</select>
        <select data-f="itens.ordem" aria-label="Ordenar">${opt('az', 'Ordem alfabética', f.ordem)}${opt('icms', 'Maior ICMS cobrado', f.ordem)}${opt('rev', 'Maior valor a revisar', f.ordem)}</select>
      </div>
      <div id="itens-results"></div>
    </div>`;
  }

  function revisaoCel(r) {
    if (!r.fs.length) return '<span class="sub">—</span>';
    const regras = U.uniq(r.fs.map(x => L.REGRAS[x.ruleId].nome));
    return `<span title="${h(regras.join('\n'))}">${forcaPill(r.forca)}${regras.length > 1 ? ` <span class="sub">+${regras.length - 1}</span>` : ''}</span><div class="sub">${h(regras[0])}</div>`;
  }
  const mvaOuPerc = it => it.tipo === 'ST' ? (it.mvaAj === null || it.mvaAj === undefined ? '—' : U.pct(it.mvaAj)) : U.pct(it.percentual || 0);

  /** Linha "Escriturado com CFOP …" do item cobrado e, se foi escriturado como uso e consumo ou ativo e o app ainda o trata como revenda, o aviso. */
  function escLinha(it, esc) {
    if (!esc) return '';
    const cl = CLASSE(esc.classe), uso = USO.includes(esc.classe);
    const dv = it.dest && it.dest.valor;
    const aviso = uso && it.tipo === 'ST' && (!dv || dv === 'revenda') ? ` · <span class="aviso-esc">no app está como ${dv ? 'revenda' : 'revenda (automático)'}</span>` : '';
    return `<div class="sub">Escriturado: CFOP <b class="${uso ? 'cfop-uso' : ''}">${h(esc.cfop || '—')}</b> · ${h(cl.nome)}${aviso}</div>`;
  }

  function tabelaItens(slice) {
    const allSel = slice.length && slice.every(r => App.selItens.has(r.it.id));
    return `<thead><tr>${ckTodos('itens', allSel)}<th>NF</th><th>Item</th><th>Fornecedor</th><th class="num">Mercadoria</th><th class="num">Base</th><th class="num">MVA / %</th><th class="num">ICMS cobrado</th><th class="num">A revisar</th><th>Revisão</th></tr></thead>
      <tbody>${slice.length ? slice.map(r => { const it = r.it, sel = App.selItens.has(it.id); return `<tr class="click ${sel ? 'sel' : ''}" data-nf="${h(it.nfKey)}" tabindex="0">
        ${ckCel('itens', it.id, sel, 'Selecionar o item')}
        <td class="nowrap"><b>${h(it.numero)}</b><div class="sub">${tipoPill(it.tipo)} ${h(U.refLabel(it.referencia))}</div></td>
        <td class="desc"><div class="small strong">${h(it.descricao)}</div><div class="sub">${h([ncmCest(it.ncm, it.cest), gtinDe(it) ? 'GTIN ' + gtinDe(it) : ''].filter(Boolean).join(' · ') || 'sem NCM')}</div>${escLinha(it, r.esc)}</td>
        <td class="small">${h((r.nf && r.nf.remetenteNome) || U.fmtCNPJ(it.cnpjRemetente) || '—')}<div class="sub">${h(it.ufRemetente || '')}</div></td>
        <td class="num">${U.brl(it.valorTotal)}</td><td class="num">${U.brl(it.base)}</td><td class="num">${mvaOuPerc(it)}</td>
        <td class="num strong">${U.brl(it.icms)}</td><td class="num">${r.rev ? U.brl(r.rev) : '<span class="sub">—</span>'}</td><td>${revisaoCel(r)}</td></tr>`; }).join('')
      : '<tr class="empty-row"><td colspan="10">Nenhum item no filtro.</td></tr>'}</tbody>`;
  }

  function tabelaGrupos(slice, crit) {
    const abertos = new Set(App.ui.itens.abertos);
    const nome = AGRUPAR[crit].nome;
    const allSel = slice.length && slice.every(g => g.rows.every(r => App.selItens.has(r.it.id)));
    return `<thead><tr>${ckTodos('itens', allSel)}<th>${h(nome)}</th><th class="num">Itens</th><th class="num">NFs</th><th>Detalhe</th><th class="num">Mercadoria</th><th class="num">ICMS cobrado</th><th class="num">A revisar</th><th>Revisão</th></tr></thead>
      <tbody>${slice.length ? slice.map(g => {
        const aberto = abertos.has(g.k);
        const det = [!['ncm', 'ncmcest'].includes(crit) && g.ncms.length ? 'NCM ' + lst(g.ncms) : '', !['cest', 'ncmcest'].includes(crit) && g.cests.length ? 'CEST ' + lst(g.cests) : '', crit !== 'mva' && g.mvas.length ? 'MVA ' + lst(g.mvas) : ''].filter(Boolean).join(' · ');
        const descs = crit !== 'descricao' ? g.descs.slice(0, 2).join(' | ') + (g.descs.length > 2 ? ` +${g.descs.length - 2}` : '') : '';
        return `<tr class="grp">
          <td class="ck">${ckGrupo('itens', g.k, g.rows.map(r => r.it.id), `Selecionar os ${g.itens} itens do grupo`)}</td>
          <td class="desc"><button type="button" class="btn sm ghost icon-toggle" data-act="toggle-grupo" data-k="${h(g.k)}" aria-expanded="${aberto}" title="${aberto ? 'Ocultar' : 'Mostrar'} os itens">${ic('chevron', aberto ? 'rot90' : '')}</button><b class="small">${h(g.rot)}</b> ${g.tipos.map(t => tipoPill(t)).join(' ')}</td>
          <td class="num">${g.itens}</td><td class="num">${g.nfs}</td>
          <td class="small">${h(det)}${descs ? `<div class="sub">${h(descs)}</div>` : ''}</td>
          <td class="num">${U.brl(g.valor)}</td><td class="num strong">${U.brl(g.icms)}</td><td class="num">${g.rev ? U.brl(g.rev) : '<span class="sub">—</span>'}</td>
          <td class="nowrap">${g.comAchado ? `<span class="pill moderada">${g.comAchado} com achado</span>` : '<span class="sub">—</span>'}</td></tr>
          ${aberto ? g.rows.map(r => { const it = r.it, sel = App.selItens.has(it.id); return `<tr class="click sub-row ${sel ? 'sel' : ''}" data-nf="${h(it.nfKey)}" tabindex="0">
            ${ckCel('itens', it.id, sel, 'Selecionar o item')}
            <td class="desc"><div class="small">${h(it.descricao)}</div><div class="sub">NF ${h(it.numero)} · ${h(U.refLabel(it.referencia))} · ${h([ncmCest(it.ncm, it.cest), gtinDe(it) ? 'GTIN ' + gtinDe(it) : ''].filter(Boolean).join(' · '))}</div>${escLinha(it, r.esc)}</td>
            <td class="num">${tipoPill(it.tipo)}</td><td></td><td class="small">${h((r.nf && r.nf.remetenteNome) || U.fmtCNPJ(it.cnpjRemetente) || '')}<div class="sub">${it.tipo === 'ST' ? 'MVA' : 'Percentual'} ${mvaOuPerc(it)}</div></td>
            <td class="num">${U.brl(it.valorTotal)}</td><td class="num">${U.brl(it.icms)}</td><td class="num">${r.rev ? U.brl(r.rev) : '<span class="sub">—</span>'}</td><td>${revisaoCel(r)}</td></tr>`; }).join('') : ''}`;
      }).join('') : '<tr class="empty-row"><td colspan="9">Nenhum item no filtro.</td></tr>'}</tbody>`;
  }

  /** Faixa de ações dos itens selecionados: destinação em lote e "mostrar só os selecionados". */
  function bulkItens(nSel) {
    const f = App.ui.itens;
    if (!nSel && !f.soSel) return '';
    return `<div class="bulk"><b>${nSel} item(ns) selecionado(s)</b>
      <span class="small">Destinação do produto:</span><select data-bulk-dest="itens" aria-label="Destinação dos itens selecionados">${destOpts()}</select>
      <button class="btn sm" type="button" data-act="aplicar-dest" data-t="itens" ${nSel ? '' : 'disabled'}>Aplicar</button>
      <label class="check small"><input type="checkbox" data-sonly="itens" ${f.soSel ? 'checked' : ''}> Mostrar só os selecionados</label>
      <button class="btn sm ghost" type="button" data-act="sel-clear" data-t="itens">Limpar seleção</button></div>`;
  }

  function renderItensResults() {
    const box = $('#itens-results');
    if (!box) return;
    const f = App.ui.itens;
    if (f.agrupar && !AGRUPAR[f.agrupar]) f.agrupar = '';
    const crit = f.agrupar;
    const rows = itemRows();
    const unidades = crit ? agruparItens(rows, crit) : ordenar(rows.slice(), f.ordem, r => r.it.descricao, r => r.it.icms || 0, r => r.rev);
    const pages = Math.max(1, Math.ceil(unidades.length / PAGE));
    if (f.page > pages) f.page = pages;
    const slice = unidades.slice((f.page - 1) * PAGE, f.page * PAGE);
    App.pag.itens = crit ? slice.flatMap(g => g.rows.map(r => r.it.id)) : slice.map(r => r.it.id);
    App.filtro.itens = rows.map(r => r.it.id);
    App.grp.itens = new Map(crit ? slice.map(g => [g.k, g.rows.map(r => r.it.id)]) : []);
    const com = rows.filter(r => r.fs.length).length;
    const nSel = [...App.selItens].filter(id => App.model.itemsById.has(id)).length;
    box.innerHTML = `<div class="sumline"><b>${crit ? `${unidades.length} grupo(s)` : `${rows.length} item(ns)`}</b><span class="muted small">· ${crit ? `${rows.length} itens · ` : ''}${com} com achado · ICMS cobrado ${U.brl(U.sum(rows, r => r.it.icms))} · a revisar ${U.brl(U.sum(rows, r => r.rev))}</span>
        <div class="sp">${rows.length ? `<button class="btn sm ghost" type="button" data-act="sel-todos" data-t="itens" title="Seleciona todos os itens deste filtro, em todas as páginas">${ic('check')} Selecionar os ${rows.length}</button>` : ''}<button class="btn sm" type="button" data-act="export-itens" title="Planilha com ${crit ? 'o agrupamento e ' : ''}os itens desta lista">${ic('download')} Excel</button></div></div>
      ${bulkItens(nSel)}
      <div class="table-wrap"><table class="data">${crit ? tabelaGrupos(slice, crit) : tabelaItens(slice)}</table></div>
      ${pages > 1 ? `<div class="pager">Página ${f.page} de ${pages}<button class="btn sm" type="button" data-act="page" data-t="itens" data-p="${f.page - 1}" ${f.page <= 1 ? 'disabled' : ''}>Anterior</button><button class="btn sm" type="button" data-act="page" data-t="itens" data-p="${f.page + 1}" ${f.page >= pages ? 'disabled' : ''}>Próxima</button></div>` : ''}`;
    marcarParciais(box);
  }

  /* ---------- Entradas escrituradas: todos os itens das notas de entrada (Domínio ou SPED), com ou sem cobrança da SEFAZ ---------- */
  let cacheEnt = { model: null, val: null };
  /** Itens escriturados cruzados com as cobranças da SEFAZ (refeito a cada nova análise). */
  function cruzEnt() {
    if (cacheEnt.model !== App.model) {
      let val;
      try { val = V().itensEntradas(App.state, App.model); }
      catch (e) { console.error(e); val = { docs: [], notas: [], linhas: [], porItemSefaz: new Map(), porNfKey: new Map(), semNota: [], cobertas: new Set() }; }
      val.porId = new Map(val.linhas.map(r => [r.id, r]));
      cacheEnt = { model: App.model, val };
    }
    return cacheEnt.val;
  }
  const CLASSE = k => V().CLASSES_ENT[k] || V().CLASSES_ENT.outra;
  const USO = ['uso', 'uso_st', 'ativo'];
  const FILTROS_ENT = [['', 'Todos'], ['difal', 'Com DIFAL'], ['uso_inter', 'Uso e consumo ou ativo de outro estado'], ['uso', 'Uso e consumo ou ativo'], ['revenda', 'Revenda ou industrialização'], ['bonif', 'Bonificação ou brinde'], ['devolucao', 'Devoluções'], ['outra', 'Outras']];
  /** Filtro de classificação: vale a destinação marcada no produto; sem ela, a do CFOP escriturado. */
  function passaClasse(r, k) {
    const c = r.classeEf || r.classe;
    if (!k) return true;
    if (k === 'difal') return !!r.difal;
    if (k === 'uso_inter') return USO.includes(c) && r.inter;
    if (k === 'uso') return USO.includes(c);
    if (k === 'revenda') return c === 'revenda' || c === 'revenda_st';
    if (k === 'outra') return ['servico', 'outra', 'sem'].includes(c);
    return c === k;
  }
  const emEscopoEnt = N => (!App.ui.empresa || N.companyId === App.ui.empresa) && (!App.ui.ref || N.ref === App.ui.ref);
  const hayEnt = r => [r.nota.nf, 'NF ' + r.nota.nf, r.nota.fornecedor, r.nota.cnpj, U.fmtCNPJ(r.nota.cnpj), r.nota.uf, r.nota.chave, r.cod, r.nome, r.ncm, U.fmtNCM(r.ncm), 'CFOP ' + r.cfop, CLASSE(r.classe).nome, CLASSE(r.classeEf).nome, r.dest && r.dest.valor ? L.DESTINACOES[r.dest.valor] : '', r.difal ? 'DIFAL' : '', r.gtin, r.sefaz.map(s => `${s.descricao} ${s.cest || ''}`).join(' ')].join(' ');
  const pc = v => U.fmt(+v || 0, Number.isInteger(+v) ? 0 : 2) + '%';
  const CLASSE_CURTA = { uso: 'uso e consumo', uso_st: 'uso e consumo', ativo: 'ativo', revenda: 'revenda', revenda_st: 'revenda', bonif: 'bonificação', devolucao: 'devolução', servico: 'serviço', outra: 'outra entrada', sem: 'sem CFOP' };

  /** Grava a destinação nos produtos dos itens escriturados e nos itens cobrados pela SEFAZ que correspondem a eles ('' volta ao CFOP). */
  function gravarDestEnt(rows, valor) {
    const itens = [];
    rows.forEach(r => {
      itens.push({ companyId: r.nota.companyId, gtin: r.gtin, descricao: r.nome, ncm: r.ncm });
      r.sefaz.forEach(s => itens.push(s));
    });
    return gravarDestinacao(itens, valor);
  }
  /** Depois de gravar: refaz a análise, redesenha e devolve os itens escriturados recalculados. */
  function aposDestEnt(ids) {
    commit({ render: false });
    renderNav(); renderNotasView();
    const X = cruzEnt();
    return ids.map(id => X.porId.get(id)).filter(Boolean);
  }
  const difalTxt = rows => { const c = rows.filter(r => r.difal); return c.length ? ` DIFAL calculado: ${U.brl(U.sum(c, r => r.difal.devido))} em ${c.length} item(ns).` : ''; };

  function setDestEnt(el) {
    const r = cruzEnt().porId.get(el.dataset.destEnt);
    if (!r) return;
    if (!r.nota.companyId) return toast('Esta nota não tem empresa vinculada: vincule a empresa em Importar (ícone de lápis) para gravar a destinação.', 'err', 6000);
    gravarDestEnt([r], el.value);
    const novos = aposDestEnt([r.id]);
    toast(`${el.value ? `Destinação "${L.DESTINACOES[el.value]}" gravada para o produto.` : 'O produto voltou para a destinação pelo CFOP.'}${difalTxt(novos)}`, 'ok', 5000);
    refocar(`select[data-dest-ent="${CSS.escape(r.id)}"]`);
  }

  /** DIFAL do item escriturado: devido, conta e comparação com o que a SEFAZ cobrou no item. */
  function difalCel(r) {
    const D = r.difal;
    if (!D) return '<span class="sub">—</span>';
    const esc = D.fonte.startsWith('escrituração');
    const tit = [`Valor da operação: ${U.brl(D.valor)}${esc && r.acessorios ? ` (inclui ${U.brl(r.acessorios)} de frete, IPI e despesas da NF, rateados)` : ''}`,
      `Alíquota interestadual: ${pc(D.aliqInter)} (${D.aliqInterFonte}) · interna: ${pc(D.aliqIntra)}`,
      D.metodo === 'simples' ? 'Diferença simples de alíquotas sobre o valor da operação' : `ICMS da origem: ${U.brl(D.icmsOrigem)} · base "por dentro": (${U.brl(D.valor)} − ${U.brl(D.icmsOrigem)}) ÷ (1 − ${pc(D.aliqIntra)}) = ${U.brl(D.base)}`,
      `DIFAL: ${D.metodo === 'simples' ? `${U.brl(D.valor)} × (${pc(D.aliqIntra)} − ${pc(D.aliqInter)})` : `${U.brl(D.base)} × ${pc(D.aliqIntra)} − ${U.brl(D.icmsOrigem)}`} = ${U.brl(D.difal)}`,
      D.retido ? `ICMS-ST retido na NF: ${U.brl(D.retido)} (abatido)` : '', D.isento ? `Nada a recolher: ${D.motivoIsencao}` : '', `Dados: ${D.fonte}`].filter(Boolean).join('\n');
    const tc = D.dif === null ? '' : `A SEFAZ cobrou ${U.brl(D.cobrado)} no item (${U.uniq(r.sefaz.map(s => s.tipo === 'EQ' ? 'Equalização' : 'ICMS-ST')).join(' e ')}); o DIFAL devido é ${U.brl(D.devido)}`;
    const cmp = D.dif === null ? '' : D.dif > 0.009 ? `<div class="sub" title="${h(tc)}">cobrou ${U.brl(D.dif)} a mais</div>` : D.dif < -0.009 ? `<div class="sub aviso-esc" title="${h(tc)}">cobrou ${U.brl(-D.dif)} a menos</div>` : `<div class="sub" title="${h(tc)}">cobrou o mesmo</div>`;
    return `<div title="${h(tit)}"><b class="small">${D.isento ? 'Isento' : U.brl(D.devido)}</b>
      ${D.isento ? `<div class="sub nw">calculado ${U.brl(D.difal)}</div>` : `<div class="sub nw">${pc(D.aliqIntra)} − ${pc(D.aliqInter)}</div><div class="sub nw">base ${U.brl(D.base)}</div>`}${D.retido ? `<div class="sub">retido na NF ${U.brl(D.retido)}</div>` : ''}${cmp}</div>`;
  }

  /** Destinação do item escriturado: grava no produto (e nos itens cobrados que correspondem a ele); "Automático" segue o CFOP. */
  function destEntSelect(r) {
    const d = r.dest || {}, cur = d.origem === 'usuario' ? d.valor : '';
    const dis = r.nota.companyId ? '' : 'disabled title="Nota sem empresa vinculada"';
    return `<select data-dest-ent="${h(r.id)}" aria-label="Destinação do item ${h(r.nome)}" ${dis}>${Object.entries(L.DESTINACOES).map(([k, v]) => opt(k, v, cur)).join('')}</select>`;
  }
  /** Itens escriturados no escopo, com os filtros da tela (sem o de classificação, quando "semClasse"). */
  function entRows(semClasse) {
    const f = App.ui.ent, casa = buscaDe(f);
    const out = [];
    cruzEnt().notas.filter(emEscopoEnt).forEach(N => N.itens.forEach(r => {
      if (!semClasse && !passaClasse(r, f.classe)) return;
      if ((f.origem === 'inter' && !r.inter) || (f.origem === 'interna' && r.inter)) return;
      if ((f.cob === 'com' && !N.cobrancas.length) || (f.cob === 'sem' && N.cobrancas.length) || (f.cob === 'item' && !r.sefaz.length)) return;
      if ((f.cob === 'ST' || f.cob === 'EQ') && !r.sefaz.some(s => s.tipo === f.cob)) return;
      if (f.soSel && !App.selEnt.has(r.id)) return;
      if (casa(hayEnt(r))) out.push(r);
    }));
    return out;
  }
  /** Itens cobrados pela SEFAZ que correspondem aos itens escriturados selecionados. */
  const itensSefazSel = () => { const X = cruzEnt(); return U.uniq([...App.selEnt].map(id => X.porId.get(id)).filter(Boolean).flatMap(r => r.sefaz)); };

  function viewEntradas(seletor) {
    const f = App.ui.ent;
    return `<div class="card">
      <div class="toolbar">
        ${seletor}
        ${buscaHTML('ent', 'Buscar NF, produto, NCM, CFOP, fornecedor, CNPJ…', 'Buscar nas entradas')}
        <select data-f="ent.origem" aria-label="Origem">${opt('', 'Todas as origens', f.origem)}${opt('inter', 'De outro estado', f.origem)}${opt('interna', 'Do próprio estado', f.origem)}</select>
        <select data-f="ent.cob" aria-label="Cobrança da SEFAZ">${opt('', 'Com e sem cobrança da SEFAZ', f.cob)}${opt('com', 'NF com cobrança da SEFAZ', f.cob)}${opt('item', 'Item com cobrança localizada', f.cob)}${opt('ST', 'Item cobrado no ICMS-ST', f.cob)}${opt('EQ', 'Item cobrado na Equalização', f.cob)}${opt('sem', 'NF sem cobrança da SEFAZ', f.cob)}</select>
      </div>
      <div id="ent-results"></div>
    </div>`;
  }

  function bulkEnt(nSel) {
    const f = App.ui.ent;
    if (!nSel && !f.soSel) return '';
    const sefaz = itensSefazSel();
    const X = cruzEnt(), sel = [...App.selEnt].map(id => X.porId.get(id)).filter(Boolean), comD = sel.filter(r => r.difal);
    return `<div class="bulk"><b>${nSel} item(ns) selecionado(s)</b><span class="small">· ${sefaz.length} com cobrança da SEFAZ localizada${comD.length ? ` · DIFAL ${U.brl(U.sum(comD, r => r.difal.devido))} em ${comD.length}` : ''}</span>
      <span class="small">Destinação do produto:</span><select data-bulk-dest="ent" aria-label="Destinação dos itens selecionados">${Object.entries(L.DESTINACOES).map(([k, v]) => opt(k, k === '' ? 'Automático (pelo CFOP)' : v, App.destLote)).join('')}</select>
      <button class="btn sm" type="button" data-act="aplicar-dest" data-t="ent" ${nSel ? '' : 'disabled'} title="Grava a destinação nos produtos selecionados e nos itens cobrados pela SEFAZ que correspondem a eles">Aplicar</button>
      <button class="btn sm" type="button" data-act="ent-ver-itens" ${sefaz.length ? '' : 'disabled'}>${ic('list')} Ver nos itens cobrados</button>
      <label class="check small"><input type="checkbox" data-sonly="ent" ${f.soSel ? 'checked' : ''}> Mostrar só os selecionados</label>
      <button class="btn sm ghost" type="button" data-act="sel-clear" data-t="ent">Limpar seleção</button></div>`;
  }

  function itemEntHTML(r, fsPorItem) {
    const N = r.nota, sel = App.selEnt.has(r.id), cl = CLASSE(r.classeEf || r.classe), uso = USO.includes(r.classe), d = r.dest || {};
    const cob = r.sefaz.length ? r.sefaz.map(s => {
      const fs = fsPorItem[s.id] || [];
      const forca = fs.length ? fs.map(y => y.forca).sort((a, b) => L.FORCAS[a].ordem - L.FORCAS[b].ordem)[0] : '';
      return `<div>${tipoPill(s.tipo)} <b class="small">${U.brl(s.icms)}</b> <span class="sub">ref. ${h(U.refLabel(s.referencia))}</span>${forca ? ' ' + forcaPill(forca) : ''}${s.descricao && U.normKey(s.descricao) !== U.normKey(r.nome) ? `<div class="sub clamp2" title="${h(s.descricao)}">na memória: ${h(s.descricao)}</div>` : ''}</div>`;
    }).join('') : N.cobrancas.length ? `<span class="sub">${N.cobrancas.some(c => c.itens.length) ? 'Item não localizado na memória da NF' : 'NF cobrada; memória de cálculo não importada'}</span>` : '<span class="sub">—</span>';
    // item cobrado no ICMS-ST que a revisão ainda trata como revenda, embora o item escriturado tenha DIFAL
    const stRev = r.difal ? r.sefaz.filter(s => s.tipo === 'ST' && !V().DEST_DIFAL.includes((s.dest || {}).valor)) : [];
    const outraUF = USO.includes(r.classeEf || r.classe) || r.difal;
    return `<tr class="${sel ? 'sel' : ''}">
      ${ckCel('ent', r.id, sel, 'Selecionar o item')}
      <td class="desc"><div class="small strong">${h(r.nome)}</div><div class="sub">Cód. ${h(r.cod)} · item ${h(r.item)}${r.ncm ? ' · NCM ' + h(U.fmtNCM(r.ncm)) : ''}${r.qtd ? ' · qtd ' + h(fmtQtd(r.qtd)) : ''}${r.cst ? ' · CST/CSOSN ' + h(r.cst) : ''}</div></td>
      <td><b class="${uso ? 'cfop-uso' : ''}">${h(r.cfop || '—')}</b>${r.cfopIncoerente ? `<div class="sub aviso-esc" title="CFOP ${r.cfop.charAt(0) === '1' ? 'de entrada do estado' : 'interestadual'} com fornecedor ${N.interestadual ? 'de outro estado' : 'do estado'}">não confere com a UF</div>` : ''}</td>
      <td class="cls"><span class="pill ${cl.cls}">${h(cl.nome)}</span><div class="sub">${d.origem === 'usuario' ? `marcada por você${d.viaSefaz ? ' no item cobrado' : ''}${(r.classeEf || r.classe) !== r.classe ? ` · pelo CFOP seria ${h(CLASSE_CURTA[r.classe] || CLASSE(r.classe).nome)}` : ''}` : 'pelo CFOP'}${outraUF && !r.inter ? ' · do próprio estado' : ''}</div></td>
      <td class="num">${U.brl(r.valor)}${r.icmsST ? `<div class="sub">ICMS-ST ${U.brl(r.icmsST)}</div>` : ''}</td>
      <td class="cob">${cob}</td>
      <td class="difal">${difalCel(r)}</td>
      <td class="dst">${destEntSelect(r)}${stRev.length ? `<div class="sub aviso-esc" title="O item cobrado no ICMS-ST correspondente ainda está como ${h(L.DESTINACOES[(stRev[0].dest || {}).valor] || 'revenda (automático)')} na revisão. Gravar a destinação nele faz a revisão pedir o DIFAL no lugar do ICMS-ST.">na revisão do ST está como revenda</div><button class="btn sm ghost" type="button" data-act="ent-gravar" data-id="${h(r.id)}">Gravar no item cobrado</button>` : ''}</td></tr>`;
  }

  function notaEntHTML(N, l, fsPorItem) {
    const c = App.model.companies.get(N.companyId);
    const cfops = N.cfops.length ? N.cfops : U.uniq(N.itens.map(r => r.cfop).filter(Boolean));
    const cob = N.cobrancas.length ? N.cobrancas.map(ch => `<span class="nowrap">${tipoPill(ch.tipo, ch.tributoCodigo)} <span class="small">${U.brl(ch.valorICMS)}</span> <span class="sub">ref. ${h(U.refLabel(ch.referencia))}${ch.itens.length ? '' : ' · sem memória'}</span></span>`).join(' ') : '<span class="sub">Sem cobrança da SEFAZ</span>';
    return `<tr class="grp ent-grp">
      <td class="ck">${ckGrupo('ent', N.id, l.map(r => r.id), `Selecionar os itens da NF ${N.nf}`)}</td>
      <td colspan="7"><div class="ent-nf"><b>NF ${h(N.nf)}</b>${N.serie ? `<span class="sub">série ${h(N.serie)}</span>` : ''}<span class="small strong">${h(N.fornecedor || 'Fornecedor sem nome')}</span><span class="sub">${h([U.fmtCNPJ(N.cnpj), N.uf].filter(Boolean).join(' · '))}</span>${N.interestadual ? '<span class="pill atencao">outro estado</span>' : ''}<span class="sub">emissão ${h(U.brDate(N.emissao) || '—')}${N.entrada ? ' · entrada ' + h(U.brDate(N.entrada)) : ''}</span><span class="small">${U.brl(N.valor)}</span>${cfops.length ? `<span class="sub">CFOP ${h(cfops.join(' / '))}</span>` : ''}${l.length < N.itens.length ? `<span class="sub">${l.length} de ${N.itens.length} itens no filtro</span>` : ''}${!App.ui.empresa && (App.model.companies.size > 1 || !c) ? `<span class="sub">${h(c ? nomeCurto(c) : 'sem empresa vinculada')}</span>` : ''}</div>
        <div class="ent-cob">${cob}${N.nDifal ? `<span class="nowrap"><span class="pill moderada">DIFAL calculado</span> <b class="small">${U.brl(N.difal)}</b> <span class="sub">${N.nDifal} item(ns)${N.difalCobrado ? ` · a SEFAZ cobrou ${U.brl(N.difalCobrado)} de DIFAL na NF (${N.difalCobrado > N.difal ? `${U.brl(N.difalCobrado - N.difal)} acima` : N.difalCobrado < N.difal ? `${U.brl(N.difal - N.difalCobrado)} abaixo` : 'igual'})` : ''}</span></span>` : ''}${N.nfKeys.length ? `<button class="btn sm ghost" type="button" data-act="open-nf" data-nf="${h(N.nfKeys[0])}">${ic('file')} Abrir a NF cobrada</button>` : ''}</div></td></tr>
      ${l.map(r => itemEntHTML(r, fsPorItem)).join('')}`;
  }

  function renderEntradasResults() {
    const box = $('#ent-results');
    if (!box) return;
    const X = cruzEnt(), f = App.ui.ent;
    const base = X.notas.filter(emEscopoEnt);
    const semEmpresa = X.docs.filter(d => !d.link || !d.link.companyId).length;
    if (!base.length) {
      App.pag.ent = []; App.filtro.ent = []; App.grp.ent = new Map();
      box.innerHTML = `<div class="card-pad"><div class="callout"><b>Nenhuma nota de entrada escriturada${App.ui.empresa || App.ui.ref ? ' nesta empresa e referência' : ''}.</b> Importe a <b>Relação de Produtos por Nota</b> da Domínio (XLS com as entradas) ou o <b>SPED Fiscal</b> (EFD ICMS/IPI, TXT) do mês. Aqui aparecem todos os itens das notas de entrada — inclusive os que a SEFAZ não cobrou —, com o CFOP escriturado, a classificação (uso e consumo, ativo, revenda…), a origem e a cobrança da SEFAZ de cada um.${semEmpresa ? ` Há ${semEmpresa} documento(s) de entradas sem empresa vinculada: importe o cartão CNPJ ou ajuste o vínculo em Importar (ícone de lápis).` : ''}</div></div>`;
      return;
    }
    const todos = entRows(true);
    const rows = todos.filter(r => passaClasse(r, f.classe));
    const porNota = new Map();
    rows.forEach(r => { const l = porNota.get(r.nota); if (l) l.push(r); else porNota.set(r.nota, [r]); });
    const grupos = [...porNota.entries()];
    const GP = 30;
    const pages = Math.max(1, Math.ceil(grupos.length / GP));
    if (f.page > pages) f.page = pages;
    const slice = grupos.slice((f.page - 1) * GP, f.page * GP);
    App.pag.ent = slice.flatMap(([, l]) => l.map(r => r.id));
    App.filtro.ent = rows.map(r => r.id);
    App.grp.ent = new Map(slice.map(([N, l]) => [N.id, l.map(r => r.id)]));
    const fsPorItem = U.groupBy(App.model.findings.filter(x => x.itemId && !['descartado', 'indeferido'].includes(x.status)), x => x.itemId);
    const usoInter = rows.filter(r => USO.includes(r.classeEf || r.classe) && r.inter);
    const comD = rows.filter(r => r.difal), S = E.settingsOf(App.state);
    const nSel = [...App.selEnt].filter(id => X.porId.has(id)).length;
    const allSel = App.pag.ent.length && App.pag.ent.every(id => App.selEnt.has(id));
    const semNota = X.semNota.filter(c => (!App.ui.empresa || c.companyId === App.ui.empresa) && (!App.ui.ref || c.referencia === App.ui.ref));
    const semVinc = base.filter(N => !N.companyId).length;
    box.innerHTML = `
      <div class="toolbar" style="padding-top:0"><div class="chips" role="group" aria-label="Classificação (a destinação marcada; sem ela, o CFOP)">${FILTROS_ENT.map(([k, n]) => `<button type="button" class="chip ${f.classe === k ? 'on' : ''}" aria-pressed="${f.classe === k}" data-act="ent-classe" data-v="${k}">${n} (${todos.filter(r => passaClasse(r, k)).length})</button>`).join('')}</div></div>
      ${semVinc ? `<div class="card-pad" style="padding-top:0"><div class="callout warn">${semVinc} nota(s) de entrada sem empresa vinculada: sem a empresa, não dá para cruzar com as cobranças da SEFAZ. Importe o cartão CNPJ ou ajuste o vínculo em Importar (ícone de lápis).</div></div>` : ''}
      <div class="sumline"><b>${grupos.length} nota(s) · ${rows.length} item(ns)</b><span class="muted small">· ${U.brl(U.sum(rows, r => r.valor))} · uso e consumo ou ativo de outro estado: ${usoInter.length} item(ns), ${U.brl(U.sum(usoInter, r => r.valor))} · ${rows.filter(r => r.sefaz.length).length} com cobrança da SEFAZ localizada</span>
        ${comD.length ? `<span class="small" title="Uso e consumo, ativo ou brinde vindo de outro estado (pela destinação marcada ou, sem ela, pelo CFOP). Cálculo: ${S.difalMetodo === 'simples' ? 'diferença simples de alíquotas' : 'base dupla, “por dentro”'}, alíquota interna de ${pc(S.aliqInterna)} quando a memória da SEFAZ não traz outra (Tabelas e regras).">· <b>DIFAL calculado: ${U.brl(U.sum(comD, r => r.difal.devido))}</b> em ${comD.length} item(ns)</span>` : ''}
        <div class="sp">${rows.length ? `<button class="btn sm ghost" type="button" data-act="sel-todos" data-t="ent" title="Seleciona todos os itens deste filtro, em todas as páginas">${ic('check')} Selecionar os ${rows.length}</button>` : ''}<button class="btn sm" type="button" data-act="export-entradas" title="Planilha com os itens desta lista">${ic('download')} Excel</button></div></div>
      ${bulkEnt(nSel)}
      <div class="table-wrap"><table class="data ent">
        <thead><tr>${ckTodos('ent', allSel)}<th>Item escriturado</th><th>CFOP</th><th>Classificação</th><th class="num">Valor</th><th>Cobrança da SEFAZ</th><th class="num" title="Diferencial de alíquotas do uso e consumo, ativo ou brinde vindo de outro estado. Passe o mouse no valor para ver a conta.">DIFAL</th><th title="Destinação do produto: vale para o item escriturado e para o item cobrado pela SEFAZ que corresponde a ele. Automático segue o CFOP.">Destinação</th></tr></thead>
        <tbody>${slice.length ? slice.map(([N, l]) => notaEntHTML(N, l, fsPorItem)).join('') : '<tr class="empty-row"><td colspan="8">Nenhum item no filtro.</td></tr>'}</tbody>
      </table></div>
      ${pages > 1 ? `<div class="pager">Página ${f.page} de ${pages}<button class="btn sm" type="button" data-act="page" data-t="ent" data-p="${f.page - 1}" ${f.page <= 1 ? 'disabled' : ''}>Anterior</button><button class="btn sm" type="button" data-act="page" data-t="ent" data-p="${f.page + 1}" ${f.page >= pages ? 'disabled' : ''}>Próxima</button></div>` : ''}
      ${semNota.length ? `<div class="card-pad"><div class="callout warn"><b>Cobranças da SEFAZ sem nota nesta escrituração:</b> ${semNota.slice(0, 40).map(c => `<a href="#" data-act="open-nf" data-nf="${h(c.nfKey)}">NF ${h(c.numero)}</a> (${c.tipo === 'EQ' ? 'Equalização' : c.tipo === 'ST' ? 'ICMS-ST' : h(c.tipo)}, ref. ${h(U.refLabel(c.referencia))}${+c.valorICMS ? ', ' + U.brl(+c.valorICMS) : ''})`).join('; ')}${semNota.length > 40 ? ` e mais ${semNota.length - 40}` : ''}. Confira se essas notas foram lançadas, ou importe a escrituração do mês em que entraram.</div></div>` : ''}`;
    marcarParciais(box);
  }

  /* ---------- Memória de cálculo: grade completa, linha a linha, com colunas auxiliares do fornecedor ---------- */
  const vazio = v => v === null || v === undefined || v === '' || (typeof v === 'number' && !v);
  const fmtQtd = v => { if (v === null || v === undefined || v === '') return ''; const s = U.fmt(+v, 4); return s.replace(/,(\d*?)0+$/, (x, d) => d ? ',' + d : ''); };
  const FMT = { txt: v => v === null || v === undefined ? '' : String(v), brl: v => vazio(v) && v !== 0 ? '' : U.fmt(+v || 0, 2), pct: v => v === null || v === undefined || v === '' ? '' : U.fmt(+v, 2), qtd: fmtQtd };
  const NUMERICO = { brl: 1, pct: 1, qtd: 1 };

  const COLS_AUX = [
    { k: 'nf', t: 'NF', tipo: 'txt', v: r => r.it.numero, s: r => +r.it.numero || 0, fixa: true, aux: true },
    { k: 'ref', t: 'Ref.', tipo: 'txt', v: r => U.refLabel(r.it.referencia), s: r => r.it.referencia || '', aux: true },
    { k: 'cnpj', t: 'CNPJ do fornecedor', tipo: 'txt', v: r => U.fmtCNPJ(r.it.cnpjRemetente), aux: true },
    { k: 'razao', t: 'Razão social do fornecedor', tipo: 'txt', v: r => (r.nf && r.nf.remetenteNome) || '', larga: true, aux: true },
    { k: 'uf', t: 'UF', tipo: 'txt', v: r => r.it.ufRemetente || '', aux: true },
    { k: 'emissao', t: 'Emissão', tipo: 'txt', v: r => U.brDate((r.nf && r.nf.dataEmissao) || ''), s: r => (r.nf && r.nf.dataEmissao) || '', aux: true }
  ];
  const nz = v => v || null; // zero que a memória mostra em branco
  const COLS_ST = [
    { k: 'descricao', t: 'Descrição', tipo: 'txt', v: r => r.it.descricao, larga: true, sempre: true },
    { k: 'ncm', t: 'NCM/SH', tipo: 'txt', v: r => U.fmtNCM(r.it.ncm), sempre: true },
    { k: 'cest', t: 'CEST', tipo: 'txt', v: r => U.fmtCEST(r.it.cest), sempre: true },
    { k: 'gtin', t: 'Cód. EAN trib. (GTIN)', tipo: 'txt', v: r => r.it.gtin || '' },
    { k: 'cst', t: 'CST', tipo: 'txt', v: r => r.it.cst || '' },
    { k: 'cfop', t: 'CFOP', tipo: 'txt', v: r => r.it.cfop || '' },
    { k: 'qtd', t: 'Quantidade', tipo: 'qtd', v: r => r.it.qtd },
    { k: 'un', t: 'Un. trib.', tipo: 'txt', v: r => r.it.un || '' },
    { k: 'qtdTrib', t: 'Quant. trib.', tipo: 'qtd', v: r => r.it.qtdTrib },
    { k: 'valorTotal', t: 'Valor total', tipo: 'brl', v: r => r.it.valorTotal, sempre: true, soma: true },
    { k: 'bcProprio', t: 'Base cálculo ICMS', tipo: 'brl', v: r => r.it.bcProprioInf !== undefined ? r.it.bcProprioInf : r.it.bcProprio, soma: true },
    { k: 'aliqProprio', t: 'Alíq.', tipo: 'pct', v: r => nz(r.it.aliqProprio) },
    { k: 'ipi', t: 'IPI', tipo: 'brl', v: r => r.it.ipi, soma: true },
    { k: 'desconto', t: 'Desc.', tipo: 'brl', v: r => r.it.desconto, soma: true },
    { k: 'frete', t: 'Rateio/frete FOB CT-e', tipo: 'brl', v: r => r.it.frete, soma: true },
    { k: 'outros', t: 'Rateio/outros valores', tipo: 'brl', v: r => r.it.outros, soma: true },
    { k: 'custoFinal', t: 'Custo final (R$)', tipo: 'brl', v: r => r.it.custoFinal, sempre: true, soma: true },
    { k: 'mva', t: 'MVA', tipo: 'pct', v: r => nz(r.it.mva) },
    { k: 'pmpf', t: 'PMPF', tipo: 'brl', v: r => nz(r.it.pmpf) },
    { k: 'redBC', t: 'Redução BC (%)', tipo: 'pct', v: r => nz(r.it.redBC) },
    { k: 'bcST', t: 'BC ICMS', tipo: 'brl', v: r => r.it.bcST, sempre: true, soma: true },
    { k: 'bcPmpf', t: 'BC PMPF', tipo: 'brl', v: r => nz(r.it.bcPmpf), soma: true },
    { k: 'aliqST', t: 'Alíq. (%)', tipo: 'pct', v: r => nz(r.it.aliqST) },
    { k: 'aliqCred', t: 'Alíq. créd. admitido', tipo: 'pct', v: r => nz(r.it.aliqCred) },
    { k: 'redBCProp', t: 'Redução BC op. própria (%)', tipo: 'pct', v: r => nz(r.it.redBCProp) },
    { k: 'credito', t: 'Créd. admitido', tipo: 'brl', v: r => r.it.credito, sempre: true, soma: true },
    { k: 'icms', t: 'ICMS a recolher', tipo: 'brl', v: r => r.it.icms, sempre: true, soma: true, forte: true },
    { k: 'cstIbs', t: 'CST IBS', tipo: 'txt', v: r => r.it.cstIbs || '' },
    { k: 'cClassTrib', t: 'Classificação trib. IBS', tipo: 'txt', v: r => r.it.cClassTrib || '' },
    { k: 'indDoacao', t: 'Ind. doação IBS', tipo: 'txt', v: r => r.it.indDoacao || '' },
    { k: 'bcIbs', t: 'Base cálculo IBS', tipo: 'txt', v: r => r.it.bcIbs || '' },
    { k: 'aliqIbsUf', t: 'Alíquota IBS UF', tipo: 'txt', v: r => r.it.aliqIbsUf || '' },
    { k: 'valorIbsUf', t: 'Valor IBS UF', tipo: 'txt', v: r => r.it.valorIbsUf || '' },
    { k: 'aliqIbsMun', t: 'Alíquota IBS mun.', tipo: 'txt', v: r => r.it.aliqIbsMun || '' },
    { k: 'valorIbsMun', t: 'Valor IBS mun.', tipo: 'txt', v: r => r.it.valorIbsMun || '' },
    { k: 'ibs', t: 'IBS', tipo: 'txt', v: r => r.it.ibs || '' }
  ];
  const COLS_EQ = [
    { k: 'pos', t: 'Item', tipo: 'qtd', v: r => r.it.pos || r.it.seq, sempre: true },
    { k: 'ncm', t: 'NCM', tipo: 'txt', v: r => U.fmtNCM(r.it.ncm) + (r.it.ncmTruncado ? ' (cortado)' : ''), sempre: true },
    { k: 'descricao', t: 'Descrição', tipo: 'txt', v: r => r.it.descricao, larga: true, sempre: true },
    { k: 'valorTotal', t: 'Valor total', tipo: 'brl', v: r => r.it.valorTotal, sempre: true, soma: true },
    { k: 'frete', t: 'Valor frete', tipo: 'brl', v: r => r.it.frete, soma: true },
    { k: 'seguro', t: 'Valor seguro', tipo: 'brl', v: r => r.it.seguro, soma: true },
    { k: 'ipi', t: 'Valor IPI', tipo: 'brl', v: r => r.it.ipi, soma: true },
    { k: 'outros', t: 'Valor outros', tipo: 'brl', v: r => r.it.outros, soma: true },
    { k: 'desconto', t: 'Valor desc.', tipo: 'brl', v: r => r.it.desconto, soma: true },
    { k: 'percentual', t: 'Percentual %', tipo: 'pct', v: r => r.it.percentual, sempre: true },
    { k: 'icms', t: 'Valor ICMS', tipo: 'brl', v: r => r.it.icms, sempre: true, soma: true, forte: true }
  ];
  const achadosTxt = r => U.uniq(r.fs.map(x => L.REGRAS[x.ruleId].nome)).join('; ');
  const COLS_CONF = {
    ST: [
      { k: 'mvaAj', t: 'MVA aplicada (calculada)', tipo: 'pct', v: r => r.it.mvaAj, conf: true },
      { k: 'mvaTab', t: 'MVA de referência', tipo: 'pct', v: r => r.it.mvaTab, conf: true },
      { k: 'itemSub', t: 'Item do Subanexo I', tipo: 'txt', v: r => { const e = subPrincipal(r.it); return e ? `${e.item} (CEST ${U.fmtCEST(e.cest)})` : ''; }, conf: true },
      { k: 'icmsCalc', t: 'ICMS recalculado', tipo: 'brl', v: r => r.it.icmsCalc, conf: true, soma: true },
      { k: 'rev', t: 'A revisar', tipo: 'brl', v: r => r.rev, conf: true, soma: true, forte: true },
      { k: 'achados', t: 'Achados', tipo: 'txt', v: achadosTxt, conf: true, larga: true }
    ],
    EQ: [
      { k: 'base', t: 'Base calculada', tipo: 'brl', v: r => r.it.base, conf: true, soma: true },
      { k: 'icmsCalc', t: 'ICMS recalculado', tipo: 'brl', v: r => r.it.icmsCalc, conf: true, soma: true },
      { k: 'rev', t: 'A revisar', tipo: 'brl', v: r => r.rev, conf: true, soma: true, forte: true },
      { k: 'achados', t: 'Achados', tipo: 'txt', v: achadosTxt, conf: true, larga: true }
    ]
  };
  /** Colunas da escrituração (só com as entradas importadas). */
  const COLS_ESC = [
    { k: 'cfopEsc', t: 'CFOP escriturado', tipo: 'txt', v: r => r.esc ? r.esc.cfop || '' : '', conf: true },
    { k: 'classeEsc', t: 'Classificação na escrituração', tipo: 'txt', v: r => r.esc ? CLASSE(r.esc.classe).nome : 'Não localizado', conf: true }
  ];
  const colunasMemoria = tipo => COLS_AUX.concat(tipo === 'EQ' ? COLS_EQ : COLS_ST, COLS_CONF[tipo === 'EQ' ? 'EQ' : 'ST'], cruzEnt().docs.length ? COLS_ESC : []);
  const textoCel = (c, r) => FMT[c.tipo](c.v(r));

  /** Filtro de coluna: texto (contém; vários valores separados por ";" ou "|" — basta um) ou, nas colunas de valor, comparação (">100", "<=50", "=10"). */
  function passaFiltro(c, r, filtro) {
    const fv = String(filtro).trim();
    if (!fv) return true;
    const mm = NUMERICO[c.tipo] && fv.match(/^(>=|<=|>|<|=)\s*(-?[\d.,]+)$/);
    if (mm) {
      const x = +c.v(r) || 0, y = U.num(mm[2]);
      return mm[1] === '>' ? x > y : mm[1] === '<' ? x < y : mm[1] === '>=' ? x >= y : mm[1] === '<=' ? x <= y : Math.abs(x - y) < 0.005;
    }
    const txt = U.norm(textoCel(c, r));
    const partes = fv.split(/[;|]/).map(p => U.norm(p.trim())).filter(Boolean);
    return !partes.length || partes.some(p => txt.includes(p));
  }
  function comparar(c, a, b) {
    if (c.s) { const x = c.s(a), y = c.s(b); return typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'pt-BR', { numeric: true }); }
    if (NUMERICO[c.tipo]) return (+c.v(a) || 0) - (+c.v(b) || 0);
    return textoCel(c, a).localeCompare(textoCel(c, b), 'pt-BR', { numeric: true });
  }

  /** Linhas da memória no escopo, com os filtros do topo, de coluna e a ordenação. Devolve também as colunas visíveis. */
  function memoriaDados() {
    const f = App.ui.memoria;
    const tipo = f.tipo === 'EQ' ? 'EQ' : 'ST';
    const base = itemRows({ tipo, revisao: f.revisao, q: f.q, termos: f.termos });
    const todas = colunasMemoria(tipo);
    const cols = f.vazias ? todas : todas.filter(c => c.aux || c.conf || c.sempre || base.some(r => !vazio(c.v(r))));
    const filtros = Object.entries(f.filtros || {}).filter(([k, v]) => String(v || '').trim() && cols.some(c => c.k === k));
    let rows = base.filter(r => filtros.every(([k, v]) => passaFiltro(cols.find(c => c.k === k), r, v)));
    const cs = f.sort && cols.find(c => c.k === f.sort.k);
    rows = cs ? rows.slice().sort((a, b) => comparar(cs, a, b) * (f.sort.dir || 1)) : rows.slice().sort((a, b) => String(a.it.referencia).localeCompare(String(b.it.referencia)) || (+a.it.numero || 0) - (+b.it.numero || 0) || (a.it.pos || a.it.seq || 0) - (b.it.pos || b.it.seq || 0));
    return { tipo, cols, rows, ocultas: todas.length - cols.length, nFiltros: filtros.length };
  }

  function viewMemoria(seletor) {
    const f = App.ui.memoria;
    const semNome = listaFornecedores().filter(x => !x.razao).length;
    return `<div class="card">
      <div class="toolbar">
        ${seletor}
        <div class="chips" role="group" aria-label="Tributo">${[['ST', 'ICMS-ST (333)'], ['EQ', 'Equalização (349)']].map(([k, n]) => `<button type="button" class="chip ${(f.tipo === 'EQ' ? 'EQ' : 'ST') === k ? 'on' : ''}" aria-pressed="${(f.tipo === 'EQ' ? 'EQ' : 'ST') === k}" data-act="mem-tipo" data-v="${k}">${n}</button>`).join('')}</div>
        ${buscaHTML('memoria', 'Buscar em todas as colunas: produto, NCM, NF, fornecedor…', 'Buscar na memória')}
        <select data-f="memoria.revisao" aria-label="Revisão">${opt('', 'Todos os itens', f.revisao)}${opt('com', 'Para revisão (com achado)', f.revisao)}${opt('valor', 'Com valor a revisar', f.revisao)}${opt('sem', 'Sem apontamento', f.revisao)}</select>
        <select data-f="memoria.agrupar" aria-label="Agrupar">${opt('', 'Sem agrupar', f.agrupar)}${agruparOpts(f.agrupar)}</select>
        <label class="check small"><input type="checkbox" data-f="memoria.vazias" ${f.vazias ? 'checked' : ''}> Colunas vazias</label>
        ${semNome ? `<button class="btn sm" type="button" data-act="buscar-fornecedores" title="Consulta a razão social pelo CNPJ (BrasilAPI)">${ic('search')} Razão social de ${semNome} fornecedor(es)</button>` : ''}
      </div>
      <div id="memoria-results"></div>
    </div>`;
  }

  function linhaMemoria(r, cols) {
    return `<tr class="click" data-nf="${h(r.it.nfKey)}" tabindex="0">${cols.map(c => {
      const t = textoCel(c, r);
      const cls = [NUMERICO[c.tipo] ? 'num' : '', c.fixa ? 'fixa' : '', c.larga ? 'larga' : '', c.forte ? 'strong' : '', c.conf ? 'conf' : ''].filter(Boolean).join(' ');
      return `<td class="${cls}">${c.k === 'achados' && r.fs.length ? `${forcaPill(r.forca)} ` : ''}${h(t)}</td>`;
    }).join('')}</tr>`;
  }

  function renderMemoriaResults() {
    const box = $('#memoria-results');
    if (!box) return;
    // preserva o foco no filtro de coluna que está sendo digitado
    const ativo = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.mf;
    const caret = ativo ? document.activeElement.selectionStart : 0;
    const scroll = box.querySelector('.mem-wrap') ? [box.querySelector('.mem-wrap').scrollLeft, box.querySelector('.mem-wrap').scrollTop] : null;
    const f = App.ui.memoria;
    if (f.agrupar && !AGRUPAR[f.agrupar]) f.agrupar = '';
    const { tipo, cols, rows, ocultas, nFiltros } = memoriaDados();
    const crit = f.agrupar;
    const somas = {};
    cols.filter(c => c.soma).forEach(c => { somas[c.k] = U.round2(U.sum(rows, r => +c.v(r) || 0)); });
    const sortInd = c => f.sort && f.sort.k === c.k ? (f.sort.dir > 0 ? ' ▲' : ' ▼') : '';
    const thead = `<thead><tr>${cols.map(c => `<th class="${[NUMERICO[c.tipo] ? 'num' : '', c.fixa ? 'fixa' : '', c.conf ? 'conf' : ''].filter(Boolean).join(' ')}"><button type="button" class="th-sort" data-act="mem-sort" data-k="${c.k}" title="Ordenar">${h(c.t)}${sortInd(c)}</button><input type="search" class="th-filtro" data-mf="${c.k}" value="${h((f.filtros || {})[c.k] || '')}" placeholder="${NUMERICO[c.tipo] ? '>0' : 'filtrar'}" aria-label="Filtrar ${h(c.t)}"></th>`).join('')}</tr></thead>`;
    let corpo = '', pages = 1;
    if (crit) {
      const grupos = agruparItens(rows, crit);
      // dentro do grupo, mantém a ordem da grade
      const pos = new Map(rows.map((r, i) => [r, i]));
      grupos.forEach(g => g.rows.sort((a, b) => pos.get(a) - pos.get(b)));
      const GP = 40;
      pages = Math.max(1, Math.ceil(grupos.length / GP));
      if (f.page > pages) f.page = pages;
      const fechados = new Set(f.fechados || []);
      corpo = grupos.slice((f.page - 1) * GP, f.page * GP).map(g => {
        const fechado = fechados.has(g.k);
        const sub = cols.filter(c => c.soma && ['valorTotal', 'custoFinal', 'bcST', 'icms', 'rev'].includes(c.k)).map(c => `${c.t}: ${U.brl(U.sum(g.rows, r => +c.v(r) || 0))}`).join(' · ');
        return `<tr class="grp"><td colspan="${cols.length}"><div class="grp-lbl"><button type="button" class="btn sm ghost icon-toggle" data-act="mem-grupo" data-k="${h(g.k)}" aria-expanded="${!fechado}">${ic('chevron', fechado ? '' : 'rot90')}</button><b>${h(g.rot)}</b><span class="sub">${g.itens} linha(s) · ${g.nfs} NF · ${h(sub)}</span></div></td></tr>${fechado ? '' : g.rows.map(r => linhaMemoria(r, cols)).join('')}`;
      }).join('');
    } else {
      const PG = 300;
      pages = Math.max(1, Math.ceil(rows.length / PG));
      if (f.page > pages) f.page = pages;
      corpo = rows.slice((f.page - 1) * PG, f.page * PG).map(r => linhaMemoria(r, cols)).join('');
    }
    const tfoot = rows.length ? `<tfoot><tr>${cols.map((c, i) => `<td class="${[NUMERICO[c.tipo] ? 'num' : '', c.fixa ? 'fixa' : ''].filter(Boolean).join(' ')}">${i === 0 ? 'Total' : c.soma ? U.fmt(somas[c.k], 2) : ''}</td>`).join('')}</tr></tfoot>` : '';
    box.innerHTML = `<div class="sumline"><b>${rows.length} linha(s) da memória ${tipo === 'ST' ? 'do ICMS-ST' : 'da Equalização'}</b><span class="muted small">· ${U.uniq(rows.map(r => r.it.nfKey)).length} NF · ${tipo === 'ST' ? 'ICMS a recolher' : 'Valor ICMS'} ${U.brl(somas.icms || 0)} · a revisar ${U.brl(somas.rev || 0)}${ocultas ? ` · ${ocultas} coluna(s) vazia(s) oculta(s)` : ''}</span>
        <div class="sp">${nFiltros ? `<button class="btn sm ghost" type="button" data-act="mem-limpar">${ic('x')} Limpar filtros de coluna</button>` : ''}${crit ? `<button class="btn sm ghost" type="button" data-act="mem-todos" data-v="abrir">Expandir grupos</button><button class="btn sm ghost" type="button" data-act="mem-todos" data-v="fechar">Recolher grupos</button>` : ''}<button class="btn sm" type="button" data-act="export-memoria" title="Planilha com as linhas e colunas desta grade, com filtro">${ic('download')} Excel</button></div></div>
      <div class="mem-wrap"><table class="data mem">${thead}<tbody>${corpo || `<tr class="empty-row"><td colspan="${cols.length}">Nenhuma linha no filtro.</td></tr>`}</tbody>${tfoot}</table></div>
      ${pages > 1 ? `<div class="pager">Página ${f.page} de ${pages}<button class="btn sm" type="button" data-act="page" data-t="memoria" data-p="${f.page - 1}" ${f.page <= 1 ? 'disabled' : ''}>Anterior</button><button class="btn sm" type="button" data-act="page" data-t="memoria" data-p="${f.page + 1}" ${f.page >= pages ? 'disabled' : ''}>Próxima</button></div>` : ''}`;
    const wrap = box.querySelector('.mem-wrap');
    if (scroll && wrap) { wrap.scrollLeft = scroll[0]; wrap.scrollTop = scroll[1]; }
    if (ativo) { const inp = box.querySelector(`[data-mf="${ativo}"]`); if (inp) { inp.focus(); try { inp.setSelectionRange(caret, caret); } catch (e) { /* sem cursor */ } } }
  }
  const filtroColunaDebounced = U.debounce(el => { App.ui.memoria.filtros = Object.assign({}, App.ui.memoria.filtros, { [el.dataset.mf]: el.value }); App.ui.memoria.page = 1; savePrefs(); renderMemoriaResults(); }, 250);

  /* ---------- Fornecedores (razão social por CNPJ) ---------- */
  function listaFornecedores() {
    const m = App.model, cad = App.state.fornecedores || {};
    const porCnpj = U.groupBy(m.nfs.filter(nf => nf.cnpjRemetente && (!App.ui.empresa || nf.companyId === App.ui.empresa)), nf => nf.cnpjRemetente);
    return Object.entries(porCnpj).map(([cnpj, nfs]) => {
      const comXml = nfs.find(n => n.xml);
      const c = cad[cnpj] || {};
      const usuario = c.fonte === 'usuário' && c.razao;
      return { cnpj, nfs: nfs.length, uf: U.uniq(nfs.map(n => n.ufRemetente).filter(Boolean)).join('/'),
        razao: usuario ? c.razao : (comXml ? comXml.xml.data.emitente.nome : (c.razao || '')), fonte: usuario ? 'informada por você' : comXml ? 'XML da NF-e' : (c.fonte || '') };
    }).sort((a, b) => (a.razao || '~').localeCompare(b.razao || '~', 'pt-BR') || a.cnpj.localeCompare(b.cnpj));
  }

  async function consultarCNPJ(cnpj) {
    try {
      const r = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`);
      if (r.ok) { const j = await r.json(); if (j && j.razao_social) return { razao: j.razao_social, fantasia: j.nome_fantasia || '', uf: j.uf || '', municipio: j.municipio || '' }; }
    } catch (e) { /* tenta a alternativa */ }
    try {
      const r = await fetch(`https://publica.cnpj.ws/cnpj/${cnpj}`);
      if (r.ok) { const j = await r.json(); const e = j.estabelecimento || {}; if (j && j.razao_social) return { razao: j.razao_social, fantasia: e.nome_fantasia || '', uf: (e.estado && e.estado.sigla) || '', municipio: (e.cidade && e.cidade.nome) || '' }; }
    } catch (e) { /* sem resposta */ }
    return null;
  }

  async function buscarFornecedores() {
    const cnpjs = listaFornecedores().filter(x => !x.razao && x.cnpj.length === 14).map(x => x.cnpj);
    if (!cnpjs.length) return toast('Todos os fornecedores já têm razão social.', 'ok');
    if (!global.confirm(`Consultar a razão social de ${cnpjs.length} fornecedor(es) pelo CNPJ na BrasilAPI (dados públicos da Receita Federal)?\n\nSó os CNPJs desses fornecedores são enviados; nenhum outro dado sai deste navegador.`)) return;
    toast(`Consultando ${cnpjs.length} CNPJ(s)…`, '', 3000);
    let ok = 0;
    for (const cnpj of cnpjs) {
      const d = await consultarCNPJ(cnpj);
      if (d) { App.state.fornecedores[cnpj] = Object.assign(d, { fonte: 'consulta pelo CNPJ (BrasilAPI)', atualizadoEm: new Date().toISOString() }); ok++; }
      await U.sleep(300);
    }
    commit();
    const falha = cnpjs.length - ok;
    toast(`Razão social encontrada para ${ok} fornecedor(es).${falha ? ` ${falha} sem resposta: informe em Tabelas e regras → Fornecedores.` : ''}`, falha ? '' : 'ok', 8000);
  }

  function cardFornecedores() {
    const lista = listaFornecedores();
    const semNome = lista.filter(x => !x.razao).length;
    return `<div class="card">
      <div class="card-head"><h3>Fornecedores</h3><span class="pill neutro">${lista.length}</span>
        <div class="sp">${semNome ? `<button class="btn sm" type="button" data-act="buscar-fornecedores">${ic('search')} Buscar razão social (${semNome})</button>` : ''}</div></div>
      <div class="card-pad muted small" style="padding-bottom:0">A razão social aparece na memória de cálculo, na lista de notas e nas planilhas. Vem do XML da NF-e; sem XML, digite abaixo ou use <b>Buscar razão social</b>, que consulta o CNPJ na BrasilAPI (dados públicos da Receita Federal) — só o CNPJ do fornecedor é enviado. O que você digitar prevalece.</div>
      <div class="table-wrap"><table class="data"><thead><tr><th>CNPJ</th><th>UF</th><th class="num">NFs</th><th>Razão social</th><th>Fonte</th></tr></thead><tbody>
        ${lista.length ? lista.map(x => `<tr><td class="small nowrap">${h(U.fmtCNPJ(x.cnpj))}</td><td class="small">${h(x.uf)}</td><td class="num">${x.nfs}</td>
          <td><input type="text" data-forn="${h(x.cnpj)}" value="${h(x.razao)}" placeholder="Razão social" aria-label="Razão social de ${h(U.fmtCNPJ(x.cnpj))}" style="width:100%;min-width:260px"></td><td class="small muted">${h(x.fonte || '—')}</td></tr>`).join('')
        : '<tr class="empty-row"><td colspan="5">Importe os relatórios de prévia para listar os fornecedores.</td></tr>'}
      </tbody></table></div></div>`;
  }

  function coverBar(r) {
    const v = r.nf.valorNF || 0;
    if (!v) return '<span class="sub">—</span>';
    const s = Math.min(100, r.baseST / v * 100), e = Math.min(100 - s, r.baseEQ / v * 100);
    const tot = (r.baseST + r.baseEQ) / v * 100;
    const over = tot > 100.2;
    return `<div class="cover" title="Base ST ${U.brl(r.baseST)} · Base EQ ${U.brl(r.baseEQ)} · Valor NF ${U.brl(v)} (${U.fmt(tot, 1)}%)"><div class="bar"><span class="st" style="width:${s.toFixed(1)}%"></span><span class="${over ? 'over' : 'eq'}" style="width:${(over ? 100 - s : e).toFixed(1)}%"></span></div><div class="sub">${r.semItens ? 'sem memória' : U.fmt(tot, 1) + '% da NF'}${over ? ' · <b style="color:var(--forte)">excede</b>' : ''}</div></div>`;
  }

  /** Escrituração da NF cobrada: CFOPs lançados na entrada (uso e consumo em destaque) ou "Não escriturada". */
  function escNF(r) {
    const X = cruzEnt();
    const Ns = X.porNfKey.get(r.nf.key) || [];
    if (Ns.length) {
      const linhas = Ns.flatMap(N => N.itens);
      const cfops = U.uniq(linhas.map(l => l.cfop).filter(Boolean));
      const classes = U.uniq(linhas.map(l => l.classe));
      const uso = classes.some(k => USO.includes(k));
      return `<span class="nowrap">${cfops.map(cf => `<b class="small ${USO.includes(V().classeCfop(cf)) ? 'cfop-uso' : ''}">${h(cf)}</b>`).join(' / ') || '<span class="sub">sem CFOP</span>'}</span><div class="sub">${h(classes.length === 1 ? CLASSE(classes[0]).nome : uso ? 'inclui uso e consumo ou ativo' : 'vários CFOPs')}</div>`;
    }
    const coberta = r.chs.some(c => X.cobertas.has(`${c.companyId}|${c.referencia}`));
    return coberta ? '<span class="pill atencao" title="A NF não está na escrituração de entradas importada para a referência da cobrança: confira se foi lançada ou se entrou em outro mês">Não localizada</span>' : '<span class="sub" title="Escrituração desta referência não importada">—</span>';
  }

  function bulkNotas(nSel) {
    const f = App.ui.notas;
    if (!nSel && !f.soSel) return '';
    return `<div class="bulk"><b>${nSel} nota(s) selecionada(s)</b>
      <span class="small">Situação:</span><select data-bulk-sit="1" aria-label="Situação das notas selecionadas">${Object.entries(L.SITUACOES_NF).map(([k, v]) => opt(k, v, App.sitLote || '')).join('')}</select>
      <button class="btn sm" type="button" data-act="aplicar-sit" ${nSel ? '' : 'disabled'}>Aplicar</button>
      <button class="btn sm" type="button" data-act="notas-ver-itens" ${nSel ? '' : 'disabled'}>${ic('list')} Ver os itens</button>
      <label class="check small"><input type="checkbox" data-sonly="notas" ${f.soSel ? 'checked' : ''}> Mostrar só as selecionadas</label>
      <button class="btn sm ghost" type="button" data-act="sel-clear" data-t="notas">Limpar seleção</button></div>`;
  }

  function renderNotasResults() {
    const box = $('#notas-results');
    if (!box) return;
    const rows = nfRows();
    const f = App.ui.notas;
    const pages = Math.max(1, Math.ceil(rows.length / PAGE));
    if (f.page > pages) f.page = pages;
    const slice = rows.slice((f.page - 1) * PAGE, f.page * PAGE);
    App.pag.notas = slice.map(r => r.nf.key);
    App.filtro.notas = rows.map(r => r.nf.key);
    const temEsc = cruzEnt().docs.length > 0;
    const nSel = [...App.selNotas].filter(k => App.model.nfsByKey.has(k)).length;
    const allSel = slice.length && slice.every(r => App.selNotas.has(r.nf.key));
    box.innerHTML = `<div class="sumline"><b>${rows.length} nota(s)</b><span class="muted small">· ICMS-ST ${U.brl(U.sum(rows, r => r.stICMS))} · Equalização ${U.brl(U.sum(rows, r => r.eqICMS))} · a revisar ${U.brl(U.sum(rows, r => r.rev))}</span>
      <div class="sp">${rows.length ? `<button class="btn sm ghost" type="button" data-act="sel-todos" data-t="notas" title="Seleciona todas as notas deste filtro, em todas as páginas">${ic('check')} Selecionar as ${rows.length}</button>` : ''}<span class="small muted"><i class="dot" style="background:#6366f1"></i> base ST <i class="dot" style="background:#db2777;margin-left:8px"></i> base EQ</span></div></div>
      ${bulkNotas(nSel)}
      <div class="table-wrap"><table class="data">
      <thead><tr>${ckTodos('notas', allSel)}<th>NF</th><th>Remetente</th><th>Emissão</th><th class="num">Valor da NF</th><th class="num">ICMS-ST</th><th class="num">Equalização</th><th>Bases × valor da NF</th>${temEsc ? '<th title="CFOP lançado na entrada (Domínio ou SPED)">Escrituração</th>' : ''}<th class="num">A revisar</th><th>Achados</th><th>Situação</th></tr></thead>
      <tbody>${slice.length ? slice.map(r => {
        const cnt = U.groupBy(r.fs, x => x.forca), sel = App.selNotas.has(r.nf.key);
        return `<tr class="click ${sel ? 'sel' : ''}" data-nf="${h(r.nf.key)}" tabindex="0">
          ${ckCel('notas', r.nf.key, sel, 'Selecionar a NF ' + r.nf.numero)}
          <td class="nowrap"><b>${h(r.nf.numero)}</b><div class="sub">${r.chs.map(c => U.refLabel(c.referencia)).filter((v, i, a) => a.indexOf(v) === i).join(', ')}</div></td>
          <td class="small">${h(r.nf.remetenteNome || U.fmtCNPJ(r.nf.cnpjRemetente))}<div class="sub">${h([r.nf.remetenteNome ? U.fmtCNPJ(r.nf.cnpjRemetente) : '', r.nf.ufRemetente].filter(Boolean).join(' · '))}</div></td>
          <td class="small nowrap">${h(U.brDate(r.nf.dataEmissao))}</td>
          <td class="num">${U.brl(r.nf.valorNF)}</td>
          <td class="num">${r.st.length ? U.brl(r.stICMS) : '<span class="sub">—</span>'}</td>
          <td class="num">${r.eq.length ? U.brl(r.eqICMS) : '<span class="sub">—</span>'}</td>
          <td>${coverBar(r)}</td>
          ${temEsc ? `<td class="small">${escNF(r)}</td>` : ''}
          <td class="num strong">${r.rev ? U.brl(r.rev) : '<span class="sub">—</span>'}</td>
          <td class="nowrap">${['forte', 'moderada', 'atencao'].filter(k => cnt[k]).map(k => `<span class="pill ${k}">${cnt[k].length}</span>`).join(' ') || '<span class="sub">—</span>'}</td>
          <td class="small">${r.flag && r.flag.situacao ? `<span class="pill forte">${h(L.SITUACOES_NF[r.flag.situacao])}</span>` : '<span class="sub">Normal</span>'}</td></tr>`;
      }).join('') : `<tr class="empty-row"><td colspan="${temEsc ? 12 : 11}">Nenhuma nota no filtro.</td></tr>`}</tbody></table></div>
      ${pages > 1 ? `<div class="pager">Página ${f.page} de ${pages}<button class="btn sm" type="button" data-act="page" data-t="notas" data-p="${f.page - 1}" ${f.page <= 1 ? 'disabled' : ''}>Anterior</button><button class="btn sm" type="button" data-act="page" data-t="notas" data-p="${f.page + 1}" ${f.page >= pages ? 'disabled' : ''}>Próxima</button></div>` : ''}`;
  }

  /** Grava a mesma situação em todas as notas selecionadas. */
  function marcarSituacao(v) {
    const keys = [...App.selNotas].filter(k => App.model.nfsByKey.has(k));
    if (!keys.length) return;
    const nome = L.SITUACOES_NF[v] || 'Normal';
    if (!confirm(`Marcar ${keys.length} nota(s) como "${nome}"?${v ? ' Elas entram na lista de revisão com o pedido de desvinculação.' : ''}`)) return;
    keys.forEach(k => {
      const cur = Object.assign({}, App.state.noteFlags[k] || {});
      cur.situacao = v;
      if (!cur.situacao && !cur.obs) delete App.state.noteFlags[k]; else App.state.noteFlags[k] = cur;
    });
    commit({ render: false });
    renderNav();
    renderNotasView();
    toast(`${keys.length} nota(s) marcada(s) como "${nome}".`, 'ok');
  }

  function openNF(key) {
    const m = App.model;
    const nf = m.nfsByKey.get(key);
    if (!nf) return;
    const c = m.companies.get(nf.companyId);
    const flag = (App.state.noteFlags || {})[key] || {};
    const fsNF = m.findings.filter(x => x.nfKey === key && !['descartado'].includes(x.status));
    const fByItem = U.groupBy(fsNF.filter(x => x.itemId), x => x.itemId);
    const chs = nf.charges.slice().sort((a, b) => a.tipo.localeCompare(b.tipo) || String(a.referencia).localeCompare(String(b.referencia)));
    const baseST = U.sum(chs.filter(x => x.tipo === 'ST'), x => x.somaBase), baseEQ = U.sum(chs.filter(x => x.tipo === 'EQ'), x => x.somaBase);
    const sinais = it => {
      const l = fByItem[it.id] || [];
      return (it.dupEQ || it.dupST ? '<div class="tag-dup">Duplicado ST × EQ</div>' : '') + l.map(x => `<a href="#" data-act="open-finding" data-fid="${h(x.id)}" class="pill ${x.forca}" style="text-decoration:none;margin:1px 2px 1px 0" title="${h(x.resumo)}">${h(L.REGRAS[x.ruleId].nome)}</a>`).join('');
    };
    // escrituração da entrada (Domínio ou SPED) desta NF
    const X = cruzEnt();
    const Ns = X.porNfKey.get(key) || [];
    const coberta = chs.some(ch => X.cobertas.has(`${ch.companyId}|${ch.referencia}`));
    const secEsc = Ns.length ? `<div class="sec card card-pad"><h4>Escrituração da entrada</h4>
        ${Ns.map(N => { const usoI = N.itens.filter(r => USO.includes(r.classe)); return `<div class="small">${h(N.formato)} · ref. ${h(U.refLabel(N.ref))} · entrada ${h(U.brDate(N.entrada) || '—')} · ${N.itens.length} item(ns) · ${U.brl(N.valor)} · CFOP ${h(U.uniq(N.itens.map(r => r.cfop).filter(Boolean)).join(' / ') || '—')}${usoI.length ? ` · <b class="cfop-uso">${usoI.length} item(ns) como uso e consumo ou ativo${N.interestadual ? ', vindos de outro estado' : ''}</b>` : ''}${N.nDifal ? ` · DIFAL calculado <b>${U.brl(N.difal)}</b> (${N.nDifal} item(ns))` : ''}</div>`; }).join('')}
        <div style="margin-top:8px"><button class="btn sm" type="button" data-act="ent-da-nf" data-nf="${h(key)}">${ic('list')} Ver todos os itens escriturados da NF</button></div></div>`
      : coberta ? `<div class="callout warn">Esta NF não está na escrituração de entradas importada para ${h(U.uniq(chs.map(ch => U.refLabel(ch.referencia))).join(', '))}. Confira se ela foi lançada ou se entrou em outro mês.</div>` : '';
    const escIt = it => escLinha(it, X.porItemSefaz.get(it.id));
    const tabela = ch => {
      if (!ch.itens.length) return `<div class="callout warn">Memória de cálculo desta cobrança não importada. <a href="#" data-go="importar">Importar</a></div>`;
      if (ch.tipo === 'ST') return `<div class="table-wrap"><table class="data"><thead><tr><th>Item</th><th class="num">Custo final</th><th class="num">MVA aj.</th><th class="num">Crédito</th><th class="num">ICMS</th><th>Destinação</th><th>Sinais</th></tr></thead><tbody>${ch.itens.map(it => `<tr>
        <td class="desc"><div class="small strong">${h(it.descricao)}</div><div class="sub">${h(ncmCest(it.ncm, it.cest) || 'sem NCM/CEST')}</div>${escIt(it)}</td>
        <td class="num">${U.brl(it.custoFinal)}</td><td class="num">${it.mvaAj === null ? '—' : U.pct(it.mvaAj)}</td><td class="num">${U.brl(it.credito)}</td><td class="num strong">${U.brl(it.icms)}</td>
        <td>${destSelect(it)}</td><td style="min-width:140px">${sinais(it)}</td></tr>`).join('')}</tbody>
        <tfoot><tr><td>Total (${ch.itens.length} itens)</td><td class="num">${U.brl(ch.somaBase)}</td><td></td><td></td><td class="num">${U.brl(ch.somaItensICMS)}</td><td colspan="2"></td></tr></tfoot></table></div>`;
      return `<div class="table-wrap"><table class="data"><thead><tr><th>Item</th><th class="num">Base</th><th class="num">%</th><th class="num">ICMS</th><th>Sinais</th></tr></thead><tbody>${ch.itens.map(it => `<tr>
        <td class="desc"><div class="small strong">${h(it.descricao)}</div><div class="sub">NCM ${h(U.fmtNCM(it.ncm))}${it.ncmTruncado ? ' (truncado)' : ''}</div>${escIt(it)}</td>
        <td class="num">${U.brl(it.base)}</td><td class="num">${U.fmt(it.percentual || 0, 2)}</td><td class="num strong">${U.brl(it.icms)}</td><td style="min-width:140px">${sinais(it)}</td></tr>`).join('')}</tbody>
        <tfoot><tr><td>Total (${ch.itens.length} itens)</td><td class="num">${U.brl(ch.somaBase)}</td><td></td><td class="num">${U.brl(ch.somaItensICMS)}</td><td></td></tr></tfoot></table></div>`;
    };
    const somaBases = baseST + baseEQ;
    openDrawer(`<div class="dh"><div>
        <h3>NF ${h(nf.numero)}${nf.remetenteNome ? ' · ' + h(nf.remetenteNome) : ''}</h3>
        <div class="sub">${h(U.fmtCNPJ(nf.cnpjRemetente))}${nf.ufRemetente ? '/' + h(nf.ufRemetente) : ''} · emissão ${h(U.brDate(nf.dataEmissao))} · ${h(nomeCurto(c))}</div>
        ${nf.chave ? `<div class="mono sub" style="margin-top:4px">${h(nf.chave)} <a href="#" data-act="copy-text" data-text="${h(nf.chave)}" title="Copiar chave">${ic('copy')}</a></div>` : ''}
      </div><button class="btn icon ghost close" type="button" data-act="close-drawer" aria-label="Fechar">${ic('x')}</button></div>
      <div class="db">
        <div class="kv card card-pad">
          <div><span>Valor da NF</span><b>${U.brl(nf.valorNF)}</b></div>
          <div><span>Base ST + base EQ</span><b style="color:${somaBases - nf.valorNF > 1 ? 'var(--forte)' : 'inherit'}">${U.brl(somaBases)}</b></div>
          <div><span>Conferência</span><b>${!nf.valorNF ? '—' : Math.abs(somaBases - nf.valorNF) <= 1 ? 'Bases = valor da NF' : somaBases > nf.valorNF ? `Excede em ${U.brl(somaBases - nf.valorNF)}` : `${U.fmt(somaBases / nf.valorNF * 100, 1)}% da NF cobrada`}</b></div>
          <div><span>A revisar</span><b>${U.brl(U.sum(chs, x => x.revisao.total))}</b></div>
        </div>
        <div class="sec card card-pad"><h4>Situação da NF</h4>
          <div class="grid g2"><label class="field"><span>Situação</span><select data-nfflag="situacao" data-nf="${h(key)}">${Object.entries(L.SITUACOES_NF).map(([k, v]) => opt(k, v, flag.situacao || '')).join('')}</select></label>
          <label class="field"><span>Observação / documento</span><input type="text" data-nfflag="obs" data-nf="${h(key)}" value="${h(flag.obs || '')}" placeholder="Ex.: NF-e de devolução nº 123"></label></div>
          <div class="sub" style="margin-top:6px">Se a NF foi devolvida, cancelada ou a mercadoria não chegou, marque aqui: o pedido de desvinculação é gerado com a fundamentação.</div>
        </div>
        ${secEsc}
        ${chs.map(ch => `<div class="sec"><div class="row" style="margin-bottom:8px">${tipoPill(ch.tipo, ch.tributoCodigo)}<b>${h(ch.tributoNome || '')}</b><span class="sub">ref. ${h(U.refLabel(ch.referencia))} · cobrado ${U.brl(ch.valorICMS)}${ch.itens.length ? ` · soma dos itens ${U.brl(ch.somaItensICMS)}` : ''}</span>${ch.revisao.total ? `<span class="pill forte" style="margin-left:auto">a revisar ${U.brl(ch.revisao.total)}</span>` : ''}</div>${tabela(ch)}</div>`).join('')}
        ${nf.xml ? `<div class="callout ok">XML da NF-e importado: destinatário ${h(U.fmtCNPJ(nf.xml.data.destinatario.cnpj))}, ${nf.xml.data.itens.length} itens, ICMS-ST destacado ${U.brl(nf.xml.data.totais.vST)}.</div>` : '<div class="callout">Dica: importe o XML desta NF-e para confirmar ICMS-ST retido pelo remetente, destinatário e linhas repetidas.</div>'}
      </div>`, { nf: key });
  }

  function setNfFlag(el) {
    const key = el.dataset.nf;
    const cur = App.state.noteFlags[key] || {};
    cur[el.dataset.nfflag] = el.value;
    if (!cur.situacao && !cur.obs) delete App.state.noteFlags[key]; else App.state.noteFlags[key] = cur;
    commit({ render: false });
    renderNav();
    if (App.ui.view === 'notas') renderNotasView();
    if (App.ui.view === 'revisao') renderRevResults();
    if (el.dataset.nfflag === 'situacao') toast(el.value ? 'Situação registrada: a NF entrou na lista de revisão.' : 'Situação normal restaurada.', 'ok');
  }

  /* ============================================================
   * Empresas
   * ============================================================ */
  function viewEmpresas() {
    const comps = [...App.model.companies.values()].sort((a, b) => nomeCurto(a).localeCompare(nomeCurto(b)));
    const card = c => {
      const ini = nomeCurto(c).split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
      const cnaes = [c.cnaePrincipal].concat(c.cnaesSecundarios || []).filter(Boolean);
      const ind = c.industrial === true || (c.industrial !== false && c.cnaePrincipal && U.cnaeIndustrial(c.cnaePrincipal.codigo));
      const indSec = !ind && c.industrial !== false && (c.cnaesSecundarios || []).some(x => x && U.cnaeIndustrial(x.codigo));
      const ali = cnaes.some(x => U.cnaeAlimentacao(x.codigo));
      const me = E.meStatus(c, App.ui.ref || App.model.refs[0] || '', '');
      const field = (k, lb, val, type = 'text', extra = '') => `<label class="field"><span>${h(lb)}</span><input type="${type}" data-comp="${k}" data-cid="${h(c.id)}" value="${h(val ?? '')}" ${extra}></label>`;
      return `<div class="card company">
        <div class="top"><div class="avatar">${h(ini || '?')}</div><div style="min-width:0"><h3>${h(nomeCurto(c))}</h3><div class="sub">${h(c.razaoSocial || '')}</div>
          <div class="row" style="margin-top:6px"><span class="pill ok">Simples Nacional</span>${c.porte ? `<span class="pill neutro">${h(c.porte)}</span>` : '<span class="pill moderada">porte?</span>'}${ind ? '<span class="pill atencao">Industrial</span>' : indSec ? '<span class="pill moderada" title="Há CNAE industrial secundário: os insumos são revisados como industrialização, com força moderada. Marque &quot;Sim&quot; em Estabelecimento industrial se a produção for a atividade preponderante.">Industrial (CNAE secundário)</span>' : ''}${ali ? '<span class="pill neutro">Alimentação</span>' : ''}${me.status === 'isenta' ? '<span class="pill ok">Isenta EQ (Dec. 16.177)</span>' : ''}</div></div></div>
        <div class="meta">
          <div><span>CNPJ</span>${h(U.fmtCNPJ(c.cnpj) || '—')}</div><div><span>Inscrição estadual</span>${h(c.ie || '—')}</div>
          <div><span>Município/UF</span>${h([c.municipio, c.uf].filter(Boolean).join('/') || '—')}</div><div><span>Abertura</span>${h(U.brDate(c.dataAbertura) || '—')}</div>
          <div><span>Situação</span>${h(c.situacao || '—')}</div><div><span>Fonte</span>${c.fonte === 'cartao' ? `Cartão CNPJ de ${h(U.brDate(c.cartaoEmitidoEm) || '')}` : c.fonte === 'previa' ? 'Relatório de prévia' : 'Cadastro manual'}</div>
        </div>
        <div class="cnaes"><div class="small strong">Atividades (CNAE)${cnaes.length ? '' : ' — <span class="muted">importe o cartão CNPJ</span>'}</div>
          ${cnaes.map((x, i) => `<div class="cnae ${i === 0 ? 'principal' : ''}"><code>${h(x.codigo)}</code><span>${h(x.descricao)}${i === 0 ? ' <span class="sub">(principal)</span>' : ''}</span></div>`).join('')}</div>
        <div class="edit">
          ${field('apelido', 'Nome no app (para diferenciar)', c.apelido, 'text', `placeholder="${h(c.nomeFantasia || c.razaoSocial || 'ex.: MULTICOISAS - LOJA CENTRO')}"`)}
          ${c.fonte !== 'cartao' ? field('razaoSocial', 'Razão social', c.razaoSocial) + field('nomeFantasia', 'Nome fantasia', c.nomeFantasia) + field('cnpj', 'CNPJ', U.fmtCNPJ(c.cnpj)) : ''}
          ${field('ie', 'Inscrição estadual', c.ie)}
          <label class="field"><span>Porte</span><select data-comp="porte" data-cid="${h(c.id)}">${opt('', '—', c.porte)}${opt('ME', 'ME', c.porte)}${opt('EPP', 'EPP', c.porte)}${opt('MEI', 'MEI', c.porte)}${opt('DEMAIS', 'Demais', c.porte)}</select></label>
          ${field('receitaAnoAnterior', 'Receita bruta do ano anterior (R$)', c.receitaAnoAnterior, 'text', 'inputmode="decimal" placeholder="para a isenção de ME"')}
          <label class="field"><span>Na lista de beneficiários (Dec. 16.177)?</span><select data-comp="beneficiarioME" data-cid="${h(c.id)}">${opt('', 'Não sei', c.beneficiarioME)}${opt('sim', 'Sim', c.beneficiarioME)}${opt('nao', 'Não', c.beneficiarioME)}</select></label>
          <label class="field"><span>Estabelecimento industrial?</span><select data-comp="industrial" data-cid="${h(c.id)}">${opt('', 'Automático (pelo CNAE)', c.industrial === null || c.industrial === undefined ? '' : String(c.industrial))}${opt('true', 'Sim', String(c.industrial))}${opt('false', 'Não', String(c.industrial))}</select></label>
          ${field('signatario.nome', 'Signatário do requerimento', (c.signatario || {}).nome)}
          ${field('signatario.cargo', 'Cargo / CRC', (c.signatario || {}).cargo)}
        </div>
        <div class="foot"><button class="btn sm" type="button" data-go="revisao" data-empresa="${h(c.id)}">${ic('checklist')} Revisão</button><button class="btn sm" type="button" data-act="pick-files">${ic('upload')} Atualizar pelo cartão CNPJ</button><button class="btn sm ghost danger" type="button" data-act="rm-company" data-cid="${h(c.id)}" style="margin-left:auto">${ic('trash')} Remover</button></div>
      </div>`;
    };
    return `<div class="stack">
      <div class="row"><div class="muted small" style="margin-right:auto">As atividades (CNAE) do cartão CNPJ ficam salvas e orientam a análise: insumos para lanchonete/indústria, isenção de ME, estabelecimento industrial.</div>
        <button class="btn" type="button" data-act="pick-files">${ic('upload')} Importar cartão CNPJ</button><button class="btn" type="button" data-act="add-company">${ic('plus')} Nova empresa</button></div>
      ${comps.length ? `<div class="companies">${comps.map(card).join('')}</div>` : `<div class="card empty"><div class="ico">${ic('building')}</div><h3>Nenhuma empresa cadastrada</h3><p>Importe o cartão CNPJ (PDF da Receita Federal) ou um relatório de prévia da SEFAZ/MS — a empresa é criada automaticamente.</p></div>`}
    </div>`;
  }

  function setCompanyField(el) {
    const c = App.state.companies.find(x => x.id === el.dataset.cid);
    if (!c) return;
    const k = el.dataset.comp;
    let v = el.value;
    if (k === 'cnpj') v = U.digits(v);
    if (k === 'ie') v = U.digits(v);
    if (k === 'receitaAnoAnterior') v = v.trim() ? U.num(v) : '';
    if (k === 'industrial') v = v === '' ? null : v === 'true';
    if (k === 'porte') c.porteManual = true;
    if (k.startsWith('signatario.')) { c.signatario = c.signatario || {}; c.signatario[k.split('.')[1]] = v; }
    else c[k] = v;
    commit();
  }

  function removeCompany(cid) {
    const c = App.state.companies.find(x => x.id === cid);
    if (!c) return;
    const m = App.model;
    const docs = App.state.docs.filter(d => (d.link && d.link.companyId === cid) || (d.kind === 'itens' && (m.chargesById.get(m.docCharge.get(d.id)) || {}).companyId === cid));
    if (!global.confirm(`Remover "${nomeCurto(c)}" e ${docs.length} documento(s) vinculado(s)? Esta ação não pode ser desfeita (exceto por backup).`)) return;
    App.state.companies = App.state.companies.filter(x => x.id !== cid);
    App.state.docs = App.state.docs.filter(d => !docs.includes(d));
    if (App.ui.empresa === cid) App.ui.empresa = '';
    commit();
    toast('Empresa removida.', 'ok');
  }

  /* ============================================================
   * Tabelas e regras
   * ============================================================ */
  function observedMva() {
    const its = App.model.items.filter(i => i.tipo === 'ST' && i.mvaOrig !== null);
    const g = U.groupBy(its, i => U.digits(i.cest) || 'N' + i.ncm);
    return Object.entries(g).map(([k, l]) => {
      const vals = U.uniq(l.map(i => U.round2(i.mvaOrig))).sort((a, b) => a - b);
      const clusters = [];
      vals.forEach(v => { const last = clusters[clusters.length - 1]; if (last && v - last[last.length - 1] <= 0.3) last.push(v); else clusters.push([v]); });
      return { key: k, cest: U.digits(l[0].cest), ncms: U.uniq(l.map(i => i.ncm)), ex: l[0].descricao, n: l.length, clusters: clusters.map(c => c[0]), ajs: U.uniq(l.map(i => `${U.fmt(i.mvaAj, 2)}% (${i.aliqInter}%)`)), temTab: l.some(i => i.mvaRef) };
    }).sort((a, b) => b.n - a.n);
  }

  /* ---------- Relação oficial (Subanexo I do Anexo III do RICMS/MS) ---------- */
  const subanexoAtual = () => (App.state.subanexo && App.state.subanexo.itens) ? App.state.subanexo : (global.RST_SUBANEXO_PADRAO || null);

  function subResultados() {
    const sub = subanexoAtual();
    const q = String(App.ui.subQ || '').trim();
    if (!sub || q.length < 3) return '<div class="muted small">Digite ao menos 3 caracteres.</div>';
    const res = global.RST_SUB.pesquisar(sub, q, 40);
    if (!res.length) return '<div class="muted small">Nada encontrado na relação.</div>';
    const mv = v => v === undefined || v === null ? '—' : U.fmt(v, 2);
    return `<div class="table-wrap"><table class="data"><thead><tr><th>Item / CEST</th><th>NCM</th><th>Descrição</th><th class="num">MVA orig.</th><th class="num">4%</th><th class="num">7%</th><th class="num">12%</th></tr></thead><tbody>
      ${res.map(e => `<tr><td class="small nowrap">${h(e.item)}<div class="sub">${h(U.fmtCEST(e.cest))} · seg. ${h(e.seg)}</div></td><td class="small">${h((e.ncm || []).map(U.fmtNCM).join(', ') || '—')}</td><td class="small">${h(e.desc)}${e.cond ? `<div class="sub">${h(e.cond)}</div>` : ''}${e.mvaTxt ? `<div class="sub">MVA: ${h(e.mvaTxt)}</div>` : ''}</td><td class="num">${mv(e.mva)}</td><td class="num">${mv(e.mva4)}</td><td class="num">${mv(e.mva7)}</td><td class="num">${mv(e.mva12)}</td></tr>`).join('')}
      </tbody></table></div>${res.length === 40 ? '<div class="tiny muted">Mostrando os 40 primeiros — refine a busca.</div>' : ''}`;
  }

  function cardSubanexo(S) {
    const sub = subanexoAtual();
    if (!sub || !global.RST_SUB) return '';
    const proprio = !!(App.state.subanexo && App.state.subanexo.itens);
    const emUso = S.usarSubanexo !== false;
    const nSeg = U.uniq(sub.itens.map(e => e.seg)).length;
    return `<div class="card">
      <div class="card-head"><h3>Relação oficial de mercadorias com ST — Subanexo I do Anexo III do RICMS/MS</h3><span class="pill ${emUso ? 'ok' : 'neutro'}">${emUso ? 'em uso' : 'desligada'}</span></div>
      <div class="card-pad stack">
        <div class="muted small">${U.int(sub.itens.length)} itens em ${nSeg} segmentos · ${proprio ? 'versão importada por você' : 'versão que acompanha o app'}${sub.obtidoEm ? `, obtida em ${h(U.brDate(sub.obtidoEm))}` : ''}${sub.ultimoDecreto ? `, com alterações até o ${h(sub.ultimoDecreto)}` : ''}. Com ela, o app confere a MVA de cada item de ST, aponta mercadoria fora da lista e mostra a descrição oficial do item. Itens que você cadastrar na tabela de MVA abaixo prevalecem sobre a relação.</div>
        <div class="row" style="flex-wrap:wrap;gap:8px">
          <label class="check"><input type="checkbox" data-set="usarSubanexo" ${emUso ? 'checked' : ''}> Usar a relação oficial nas conferências</label>
          <span class="sp"></span>
          <button class="btn sm" type="button" data-act="sub-importar">${ic('upload')} Atualizar com nova versão (.docx)</button>
          ${proprio ? '<button class="btn sm ghost" type="button" data-act="sub-padrao">Voltar à versão do app</button>' : ''}
        </div>
        <div class="tiny muted">Para atualizar: baixe o Subanexo I no site da SEFAZ/MS, abra no Word e salve como "Documento do Word (.docx)"; depois clique em "Atualizar". O app lê só a redação em vigor (ignora as redações anteriores).</div>
        <label class="field"><span>Consultar a relação (NCM, CEST ou palavras da descrição)</span><input type="search" id="sub-q" value="${h(App.ui.subQ || '')}" placeholder="Ex.: 3924, 14.006.00, cadeado" autocomplete="off"></label>
        <div id="sub-res">${String(App.ui.subQ || '').trim().length >= 3 ? subResultados() : ''}</div>
      </div>
    </div>`;
  }

  /** Relação dos itens no modelo do SOS Reforma — uma planilha por empresa, no escopo do topo (empresa e referência). */
  function exportarSOS() {
    try {
      const res = R.exportarSOSReforma(App.model, App.ui.empresa, App.ui.ref);
      if (!res.length) return toast('Nenhum item de ST ou de Equalização na empresa e referência escolhidas no topo.', 'err', 6000);
      const ok = res.filter(r => !r.erro), semCnpj = res.filter(r => r.erro);
      const partes = ok.map(r => `${r.empresa}: ${r.produtos} produto(s)${r.ncmIncompleto ? `, ${r.ncmIncompleto} com NCM incompleto` : ''}`);
      if (semCnpj.length) partes.push(`não exportado, empresa sem CNPJ: ${semCnpj.map(r => r.empresa).join(', ')} (importe o cartão CNPJ ou informe o CNPJ em Empresas)`);
      toast(h(`${ok.length ? 'Relação para o SOS Reforma gerada — ' : ''}${partes.join(' · ')}.`), ok.length ? 'ok' : 'err', 9000);
    } catch (e) { toast('Erro: ' + h(e.message), 'err'); }
  }

  async function importarSubanexo() {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.docx,.doc';
    inp.addEventListener('change', async () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      try {
        const dados = global.RST_SUB.lerDocx(await f.arrayBuffer());
        const atual = subanexoAtual();
        const nSeg = U.uniq(dados.itens.map(e => e.seg)).length;
        if (!global.confirm(`Relação lida: ${dados.itens.length} itens em ${nSeg} segmentos${dados.ultimoDecreto ? `, com alterações até o ${dados.ultimoDecreto}` : ''}.${atual ? ` A versão em uso tem ${atual.itens.length} itens.` : ''}\n\nUsar esta versão nas conferências?`)) return;
        App.state.subanexo = Object.assign({ fonte: 'RICMS/MS, Anexo III, Subanexo I', arquivo: f.name, obtidoEm: U.today() }, dados);
        commit();
        toast(`Relação oficial atualizada: ${dados.itens.length} itens.`, 'ok');
      } catch (err) { toast('Não foi possível ler o arquivo: ' + h(err.message), 'err', 8000); }
    });
    inp.click();
  }

  function viewTabelas() {
    const S = E.settingsOf(App.state);
    const mv = App.state.mvaTable;
    const obs = observedMva();
    const cat = Object.entries(App.state.catalog || {});
    const comps = App.model.companies;
    const kw = S.keywords;
    const num = (k, lb, v, step, suf) => `<label class="field"><span>${h(lb)}</span><input type="number" step="${step}" data-set="${k}" value="${h(v)}">${suf ? `<span class="tiny muted">${h(suf)}</span>` : ''}</label>`;
    return `<div class="stack">
      <div class="card card-pad stack">
        <h3>Parâmetros da análise</h3>
        <div class="grid g3">
          ${num('aliqInterna', 'Alíquota interna de MS (%)', S.aliqInterna, '0.01', 'usada quando a memória não traz a alíquota')}
          ${num('tolerancia', 'Tolerância de arredondamento (R$)', S.tolerancia, '0.01', 'diferenças menores são ignoradas')}
          ${num('outrosLimitePct', 'Alerta de "outros valores" acima de (%)', S.outrosLimitePct, '1', 'do valor da mercadoria')}
          <label class="field"><span>Cálculo do diferencial (uso e consumo)</span><select data-set="difalMetodo">${opt('por_dentro', 'Base "por dentro" (conservador)', S.difalMetodo)}${opt('simples', 'Diferença simples de alíquotas', S.difalMetodo)}</select></label>
          ${S.usarSubanexo === false ? `<label class="check" style="margin-top:20px"><input type="checkbox" data-set="tabelaSTCompleta" ${S.tabelaSTCompleta ? 'checked' : ''}> A tabela de ST abaixo é completa (itens fora dela = fora da ST)</label>` : ''}
        </div>
      </div>

      ${cardSubanexo(S)}

      ${cardFornecedores()}

      <div class="card">
        <div class="card-head"><h3>Sua tabela de MVA (ajustes)</h3><span class="pill neutro">${mv.length}</span>
          <div class="sp"><button class="btn sm" type="button" data-act="mva-add">${ic('plus')} Linha</button><button class="btn sm" type="button" data-act="mva-export" ${mv.length ? '' : 'disabled'}>${ic('download')} CSV</button><button class="btn sm ghost danger" type="button" data-act="mva-clear" ${mv.length ? '' : 'disabled'}>${ic('trash')} Limpar</button></div></div>
        <div class="card-pad stack">
          <div class="muted small">Use para ajustes: uma MVA específica (regime especial, protocolo) ou um produto que você queira tratar de outro modo. O que for cadastrado aqui prevalece sobre a relação oficial. Colunas para colar: <b>CEST; NCM; Descrição; MVA original; MVA 4%; MVA 7%; MVA 12%; Fonte</b>.</div>
          <textarea id="mva-paste" rows="3" placeholder="17.003.00	1806.32.10	Chocolate em barras…	53,23	77,23	71,69	62,46	Subanexo I, item …"></textarea>
          <div class="row"><button class="btn sm primary" type="button" data-act="mva-import">${ic('plus')} Importar colagem</button></div>
        </div>
        ${mv.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>CEST</th><th>NCM</th><th>Descrição</th><th class="num">MVA orig.</th><th class="num">MVA 4%</th><th class="num">MVA 7%</th><th class="num">MVA 12%</th><th>Fonte</th><th></th></tr></thead><tbody>
          ${mv.map((e, i) => `<tr>${['cest', 'ncm', 'descricao', 'mvaOriginal', 'mva4', 'mva7', 'mva12', 'fonte'].map(k => `<td><input type="text" data-mva="${k}" data-idx="${i}" value="${h(k === 'cest' ? U.fmtCEST(e[k]) || e[k] : k === 'ncm' ? U.fmtNCM(e[k]) : (typeof e[k] === 'number' ? U.fmt(e[k], 2) : e[k] ?? ''))}" style="width:${k === 'descricao' ? '220px' : k === 'fonte' ? '160px' : '96px'}"></td>`).join('')}<td><button class="btn sm ghost danger" type="button" data-act="mva-rm" data-idx="${i}" aria-label="Remover linha">${ic('trash')}</button></td></tr>`).join('')}
        </tbody></table></div>` : ''}
      </div>

      <div class="card">
        <div class="card-head"><h3>MVAs observadas nas memórias da SEFAZ</h3><span class="muted small">confira com o Subanexo I antes de usar como referência</span></div>
        <div class="table-wrap"><table class="data"><thead><tr><th>CEST / NCM</th><th>Exemplo de produto</th><th class="num">Itens</th><th>MVA ajustada aplicada (alíq. inter.)</th><th>MVA original equivalente</th><th></th></tr></thead><tbody>
          ${obs.length ? obs.map(o => `<tr><td class="small nowrap">${h(o.cest ? U.fmtCEST(o.cest) : '—')}<div class="sub">${h(o.ncms.map(U.fmtNCM).join(', '))}</div></td><td class="small">${h(o.ex)}</td><td class="num">${o.n}</td><td class="small">${h(o.ajs.join(' · '))}</td>
            <td class="small">${o.clusters.length > 1 ? `<span class="pill moderada">divergente</span> ${h(o.clusters.map(v => U.pct(v)).join(' × '))}` : U.pct(o.clusters[0])}</td>
            <td>${o.temTab ? '<span class="pill ok">com referência</span>' : `<button class="btn sm" type="button" data-act="mva-from-obs" data-key="${h(o.key)}" ${o.clusters.length > 1 ? 'title="Valores divergentes: será usado o menor — confirme no Subanexo I"' : ''}>Usar como referência</button>`}</td></tr>`).join('') : '<tr class="empty-row"><td colspan="6">Importe memórias de cálculo do ST para ver as MVAs aplicadas.</td></tr>'}
        </tbody></table></div>
      </div>

      <div class="grid g2">
        <div class="card">
          <div class="card-head"><h3>Destinação dos produtos</h3><span class="pill neutro">${cat.length}</span></div>
          <div class="card-pad muted small" style="padding-bottom:0">Quando você define a destinação de um produto (insumo, uso e consumo, brinde/degustação, revenda), o sistema lembra e aplica nas próximas análises.</div>
          <div class="table-wrap"><table class="data"><thead><tr><th>Produto</th><th>Empresa</th><th>Destinação</th><th></th></tr></thead><tbody>
            ${cat.length ? cat.map(([k, e]) => `<tr><td class="small">${h(e.descricao || k)}<div class="sub">${h([e.gtin, U.fmtNCM(e.ncm)].filter(Boolean).join(' · '))}</div></td><td class="small">${h(e.companyId === '*' ? 'Todas' : nomeCurto(comps.get(e.companyId)))}</td>
              <td><select data-cat="${h(k)}">${Object.entries(L.DESTINACOES).filter(([kk]) => kk).map(([kk, v]) => opt(kk, v, e.destinacao)).join('')}</select></td>
              <td><button class="btn sm ghost danger" type="button" data-act="cat-rm" data-key="${h(k)}" aria-label="Remover">${ic('trash')}</button></td></tr>`).join('') : '<tr class="empty-row"><td colspan="4">Defina a destinação na tela da NF ou do achado.</td></tr>'}
          </tbody></table></div>
        </div>
        <div class="card card-pad stack">
          <h3>Palavras que sugerem a destinação</h3>
          <div class="muted small">Uma por linha. A sugestão aparece como achado "moderado" para você confirmar.</div>
          <label class="field"><span>Insumo / ingrediente</span><textarea rows="3" data-kw="insumo">${h((kw.insumo || []).join('\n'))}</textarea></label>
          <label class="field"><span>Brinde / degustação</span><textarea rows="3" data-kw="degustacao">${h((kw.degustacao || []).join('\n'))}</textarea></label>
          <label class="field"><span>Uso e consumo</span><textarea rows="3" data-kw="uso_consumo">${h((kw.uso_consumo || []).join('\n'))}</textarea></label>
        </div>
      </div>

      <div class="card card-pad stack">
        <h3>Dados e backup</h3>
        <div class="muted small">Os dados ficam salvos neste navegador. Para usar em outro computador ou guardar com segurança, exporte o backup (arquivo .json) — por exemplo, na pasta do OneDrive — e restaure onde precisar.</div>
        <div class="row"><button class="btn" type="button" data-act="backup">${ic('download')} Exportar backup</button><button class="btn" type="button" data-act="restore">${ic('upload')} Restaurar backup</button><button class="btn ghost danger" type="button" data-act="wipe">${ic('trash')} Apagar todos os dados</button></div>
      </div>
    </div>`;
  }

  function setSetting(el) {
    const k = el.dataset.set;
    App.state.settings = App.state.settings || {};
    App.state.settings[k] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? (+el.value || 0) : el.value;
    commit();
  }
  function setKeywords(el) {
    const S = E.settingsOf(App.state);
    const kws = Object.assign({}, S.keywords);
    kws[el.dataset.kw] = el.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    App.state.settings = App.state.settings || {};
    App.state.settings.keywords = kws;
    commit({ render: false });
    toast('Palavras-chave salvas.', 'ok');
  }
  const numOrEmpty = v => (v === undefined || v === null || String(v).trim() === '') ? '' : U.num(v);
  function parseMvaPaste(text) {
    const rows = P.parseCSVText(String(text || '').trim());
    if (!rows.length) return [];
    let start = 0;
    let map = { cest: 0, ncm: 1, descricao: 2, mvaOriginal: 3, mva4: 4, mva7: 5, mva12: 6, fonte: 7 };
    const head = rows[0].map(c => U.norm(c));
    if (head.some(c => /[A-Z]{3,}/.test(c) && !/^\d/.test(c)) && !head.some(c => /^\d{2}\.?\d{3}\.?\d{2}$/.test(c))) {
      start = 1; map = {};
      head.forEach((c, i) => {
        if (/CEST/.test(c)) map.cest = i; else if (/NCM/.test(c)) map.ncm = i; else if (/DESCRI/.test(c)) map.descricao = i;
        else if (/ORIG/.test(c)) map.mvaOriginal = i; else if (/(^|\D)4(\D|$)/.test(c)) map.mva4 = i; else if (/(^|\D)7(\D|$)/.test(c)) map.mva7 = i; else if (/12/.test(c)) map.mva12 = i;
        else if (/FONTE|ITEM|REF|BASE LEGAL/.test(c)) map.fonte = i; else if (/MVA/.test(c) && map.mvaOriginal === undefined) map.mvaOriginal = i;
      });
    }
    return rows.slice(start).filter(r => r.some(x => String(x).trim())).map(r => ({
      id: U.uid(), cest: U.digits(r[map.cest]), ncm: U.digits(r[map.ncm]), descricao: String(r[map.descricao] ?? '').trim(),
      mvaOriginal: numOrEmpty(r[map.mvaOriginal]), mva4: numOrEmpty(r[map.mva4]), mva7: numOrEmpty(r[map.mva7]), mva12: numOrEmpty(r[map.mva12]),
      fonte: String(r[map.fonte] ?? '').trim() || 'Informado pelo usuário'
    })).filter(e => e.cest || e.ncm);
  }

  /* ============================================================
   * Ajuda
   * ============================================================ */
  function viewAjuda() {
    const regras = Object.entries(L.REGRAS);
    return `<div class="grid g2">
      <div class="card card-pad prose">
        <h3 style="margin-top:0">Passo a passo</h3>
        <ol class="steps">
          <li><b>Cartão CNPJ</b> de cada empresa (PDF da Receita): grava as atividades (CNAE), o porte e a data de abertura.</li>
          <li><b>Relatório de Prévia com Cálculos ICMS</b> de cada tributo — 333 (ST Comércio) e 349 (Equalização Simples Nacional) — em PDF.</li>
          <li><b>Memória de cálculo de cada NF</b>: para a Equalização, copie as páginas da tela "Dados da Nota" (cabeçalho da nota e tabela, 15 itens por página) e cole uma abaixo da outra no Excel — ou direto em <i>Importar → Colar a tabela</i>; o PDF da tela também serve, um arquivo por página. O app junta as páginas pela numeração "Visualizando 1 - 15 de N", ignora página repetida e avisa se faltar alguma. Para o ST, copie a tabela do portal e cole em <i>Importar → Colar a tabela</i> (ou salve em planilha com o nº da NF no nome, ex.: <i>NOTA 19192.xlsx</i>).</li>
          <li>Opcional: <b>XML das NF-e</b> — confirma ICMS-ST já retido pelo fornecedor, destinatário, CEST e linhas repetidas.</li>
          <li>Abra <b>Revisão</b>: filtre, confira cada achado, ajuste a destinação dos produtos e marque o status.</li>
          <li>Em <b>Notas e itens → Memória de cálculo</b>: a memória inteira, linha a linha (ICMS-ST ou Equalização), com as colunas da SEFAZ e, à esquerda, NF, referência, CNPJ e razão social do fornecedor, UF e emissão. Cada coluna tem filtro (texto, ou "&gt;100", "&lt;50" nas de valor) e ordena ao clicar no título; dá para agrupar com subtotais, e o rodapé traz os totais. O botão <b>Excel</b> leva exatamente o que está na grade, com filtro. A razão social vem do XML; sem ele, informe em <i>Tabelas e regras → Fornecedores</i> ou use <b>Buscar razão social</b> (consulta pública pelo CNPJ).</li>
          <li>Em <b>Notas e itens → Itens</b>: veja todos os itens cobrados, filtre os que são para revisão ou os sem apontamento e agrupe por descrição, NCM, CEST, NCM e CEST, GTIN, fornecedor, nota, segmento ou item do Subanexo I, MVA e outros — cada grupo mostra itens, notas e valores e abre a lista de itens. O botão <b>Excel</b> leva a lista (e o agrupamento) para conferir em outros portais, como a Econet.</li>
          <li>Em <b>Notas e itens → Entradas escrituradas</b>: com a <b>Relação de Produtos por Nota</b> da Domínio ou o <b>SPED Fiscal</b> do mês importados, aparecem <b>todos</b> os itens das notas de entrada — inclusive os que a SEFAZ não cobrou —, com o CFOP lançado, a classificação (uso e consumo, ativo, revenda, bonificação, devolução…), a origem (outro estado ou o próprio) e a cobrança da SEFAZ de cada item. A <b>destinação</b> de cada item (uso e consumo, ativo, brinde, insumo, revenda) pode ser marcada na coluna Destinação ou, para vários itens de uma vez, selecionando-os — com ou sem cobrança da SEFAZ. Ela fica gravada no produto e vale também para o item cobrado pela SEFAZ que corresponde a ele; em <b>Automático</b>, vale o CFOP escriturado. Para o uso e consumo, o ativo e o brinde vindos de outro estado, o app calcula o <b>DIFAL</b> (filtro <b>Com DIFAL</b>), pelo método escolhido em Tabelas e regras (base dupla "por dentro" ou diferença simples): com o item na memória da SEFAZ, valem os dados da NF-e (custo com IPI e frete, crédito, alíquotas); sem ele, os da escrituração, com o frete, o IPI e as despesas da nota rateados pelo valor contábil, a alíquota interestadual pela UF do fornecedor (4% para importados, pela origem no CST) e a interna de MS. Abate o ICMS-ST retido na nota, zera para a ME isenta (Dec. nº 16.177/2023) e compara com o que a SEFAZ cobrou no item e na NF; passe o mouse no valor para ver a conta. O Excel traz o cálculo item a item e a aba <b>DIFAL por nota</b>. A escrituração também aparece na lista de notas, na de itens (filtro e agrupamento por CFOP escriturado), na memória de cálculo e na ficha da NF.</li>
          <li><b>Seleção de várias notas e itens:</b> marque as caixas (ou "Selecionar os N" para o filtro inteiro, em todas as páginas). Com notas marcadas: situação em lote e "Ver os itens"; com itens marcados: destinação em lote e "Mostrar só os selecionados".</li>
          <li><b>Busca com vários valores:</b> nas barras de busca, tecle <b>Enter</b> depois de cada valor, separe com <b>;</b> ou vírgula, ou <b>cole uma lista</b> (por exemplo, números de NF copiados de uma coluna do Excel). Cada valor vira uma etiqueta e aparece o que tiver qualquer um deles. Nos filtros das colunas da memória de cálculo, separe os valores com ";".</li>
          <li>Gere o <b>Excel</b> (com base legal e fundamentação), o <b>requerimento</b> (Word/PDF) e a <b>lista para o e-Fazenda</b>. No pedido do e-Fazenda, a <b>Descrição</b> diz o motivo em palavras e a <b>Justificativa</b> traz os números do item e a norma; achados de força <i>Atenção</i> ficam numa lista à parte até serem conferidos.</li>
          <li>Botão <b>SOS Reforma</b> (tela Revisão): gera a relação dos produtos no modelo do SOS Reforma — CNPJ, NCM, Descrição, GTIN e Código do Produto, um produto por linha — para conferir NCM e classificação. Vale a empresa e a referência escolhidas no topo; a empresa precisa ter CNPJ cadastrado.</li>
        </ol>
        <h3>Relação oficial de mercadorias com ST</h3>
        <p>O app traz a relação do <b>Subanexo I do Anexo III do RICMS/MS</b> (CEST, NCM, descrição e MVA original e ajustada a 4%, 7% e 12%). Com ela, confere a MVA aplicada pela SEFAZ em cada item de ST, aponta mercadoria fora da lista e mostra a descrição oficial para comparar com o produto. Item sem CEST na nota é procurado pelo NCM, valendo o item de classificação mais específica. A falta de CEST, sozinha, não afasta a ST: o app compara a descrição do produto com os itens do NCM e, se algum pode abrangê-lo (palavra em comum ou item genérico, como "outros pães" ou "demais"), aponta o item provável e deixa o achado como ponto a conferir, fora do pedido no e-Fazenda até você conferir e marcar <i>Incluir no pedido</i>. Para usar uma versão mais nova, salve o Subanexo como .docx no Word e importe em <i>Tabelas e regras</i>.</p>
        <h3>O pedido na SEFAZ/MS</h3>
        <p>Pela Resolução SEFAZ nº 3.033/2019, o optante pelo Simples Nacional pede a revisão eletrônica no e-Fazenda (módulo Informações Fiscais). É <b>um pedido por mês de referência e por tributo</b> — por isso o sistema consolida tudo antes. Até o vencimento, as NFs contestadas ficam desvinculadas até a decisão (15 dias úteis). Depois, use o e-SAP (nova revisão, reconsideração ou restituição — Res. SEFAZ nº 3.426/2025).</p>
        <h3>Dica para o Simples Nacional</h3>
        <p>Os produtos cujo ICMS-ST foi pago devem sair com <b>CSOSN 500</b> e ter a receita segregada no PGDAS-D como "com substituição tributária" (LC nº 123/2006, art. 18, § 4º-A, I) — assim o ICMS não é pago de novo no DAS. Use o botão <b>Produtos c/ ST</b> na tela de Revisão para gerar a lista.</p>
        <h3>Recolhimentos (DAEMS)</h3>
        <p>Itens revisados de uso e consumo, brinde ou degustação continuam com <b>DIFAL</b> devido, e insumos e itens fora da ST continuam com <b>Equalização</b>. A tela <b>Recolhimentos (DAEMS)</b> soma esses valores por empresa, referência e imposto e mostra a memória de cálculo. Emita o DAEMS e informe o número (ex.: 01.170.776.181-49): ele passa a constar da justificativa do 1º pedido no e-Fazenda e do requerimento, com a memória anexa. O botão Excel gera a memória de cálculo para apresentar quando a SEFAZ pedir.</p>
        <h3>Vendas × ST</h3>
        <p>Importe o <b>Registro de Saídas Detalhado</b> e o <b>Controle de Cálculo do Simples Nacional</b> (Excel do sistema contábil Makro) de cada empresa e mês. A empresa é reconhecida pelo nome do arquivo (ex.: "575 - RAZÃO SOCIAL - RegSaidasDetalhado 10 2026"). Na tela <b>Vendas × ST</b>, o app cruza cada produto vendido com as memórias de ICMS-ST e de Equalização da empresa e com o Subanexo I: ST cobrado na entrada, a conferir, já emitido como ST, Equalização, preparado na loja ou fora da ST. Ajuste a situação ou o CEST de cada produto quando precisar. A alíquota do DAS vem do Anexo I pela RBT12 (proporcional no início de atividade); confira com o extrato do PGDAS-D. O Excel traz o resumo do ICMS pago a mais, o cadastro para o ERP (CEST, CSOSN 500, CFOP 5405) e as vendas nota a nota.</p>
        <p>Importe também o <b>SPED Fiscal</b> (EFD ICMS/IPI, arquivo TXT) do mês: o app lê as notas de entrada, reconhece a empresa pelo CNPJ e cruza cada nota com as cobranças da SEFAZ. Os produtos "a conferir" passam a mostrar a NF de entrada; compras dentro do estado ou com ICMS-ST destacado viram "ICMS-ST retido antes". O Excel ganha o CFOP de entrada correto (2403/1403) no cadastro e a aba "Entradas (SPED)", com as cobranças da SEFAZ que não têm nota escriturada.</p>
        <p>Sem SPED e sem os relatórios da Makro? A <b>Relação de Produtos por Nota</b> da Domínio (Excel com entradas e saídas, item a item) substitui os dois: o app separa as vendas (CFOP 5102 tributado, 5405 já como ST) e as compras. As compras com CFOP 2403 ou com ICMS-ST lançado (no campo próprio ou em despesas acessórias) marcam o produto como "ICMS-ST retido antes". Devoluções de cliente, fretes e remessas não contam como origem do produto. Esse relatório não traz GTIN nem CEST: o vínculo é pelo código do produto na Domínio e pelo NCM.</p>
        <div class="callout warn">Ferramenta de apoio. Os textos de fundamentação são modelos: confira a redação vigente das normas, as MVAs do Subanexo I do RICMS/MS e os documentos antes de protocolar.</div>
      </div>
      <div class="card">
        <div class="card-head"><h3>Checagens realizadas</h3><span class="pill neutro">${regras.length}</span></div>
        <div class="list">${regras.map(([id, r]) => `<div class="li"><i class="dot ${r.forca}" style="margin-top:6px"></i><div class="small"><b>${h(r.nome)}</b> <span class="sub">· ${h(r.categoria)} · ${h(L.FORCAS[r.forca].nome)}</span><div class="sub">${h(L.citacoes(r.base).join('; '))}</div></div></div>`).join('')}</div>
      </div>
    </div>`;
  }

  /* ============================================================
   * Requerimento e lista e-Fazenda
   * ============================================================ */
  function reqCandidates() {
    const fs = App.model.findings.filter(f => !['descartado', 'indeferido'].includes(f.status) && f.valorRevisar > 0);
    return U.groupBy(fs, f => `${f.companyId}|${f.referencia}|${f.tipo}`);
  }

  function openRequerimento(preset = {}) {
    const groups = reqCandidates();
    const keys = Object.keys(groups);
    if (!keys.length) return toast('Não há achados com valor a revisar para montar o requerimento.', 'err');
    const pick = keys.find(k => { const [c, r, t] = k.split('|'); return (!preset.companyId || c === preset.companyId) && (!preset.referencia || r === preset.referencia) && (!preset.tipo || t === preset.tipo); })
      || keys.find(k => { const [c, r] = k.split('|'); return (!App.ui.empresa || c === App.ui.empresa) && (!App.ui.ref || r === App.ui.ref); }) || keys[0];
    const [cid, ref, tipo] = pick.split('|');
    const c = App.model.companies.get(cid) || {};
    App.reqOpts = { companyId: cid, referencia: ref, tipo, forcas: ['forte', 'moderada'], somentePedir: false, data: U.today(), signatario: Object.assign({ nome: '', cargo: '' }, c.signatario || {}) };
    renderRequerimento();
  }

  function reqFindings() {
    const o = App.reqOpts;
    const all = (reqCandidates()[`${o.companyId}|${o.referencia}|${o.tipo}`] || []);
    const temPedir = all.some(f => f.status === 'pedir');
    return all.filter(f => o.forcas.includes(f.forca) && (!o.somentePedir || !temPedir || f.status === 'pedir'));
  }

  function renderRequerimento() {
    const o = App.reqOpts;
    const groups = reqCandidates();
    const keys = Object.keys(groups).sort();
    const fs = reqFindings();
    const res = fs.length ? R.requerimentoHTML(App.model, { companyId: o.companyId, referencia: o.referencia, tipo: o.tipo, findings: fs, data: o.data, signatario: o.signatario, settings: E.settingsOf(App.state), daems: App.state.daems }) : null;
    App.reqHTML = res ? res.html : '';
    const label = k => { const [c, r, t] = k.split('|'); return `${nomeCurto(App.model.companies.get(c))} · ref. ${U.refLabel(r)} · ${t === 'ST' ? 'ICMS-ST' : 'Equalização'}`; };
    openModal(`<div class="mh"><h3>Requerimento de revisão</h3>
        <select data-req="grupo" aria-label="Empresa, referência e tributo">${keys.map(k => opt(k, label(k), `${o.companyId}|${o.referencia}|${o.tipo}`)).join('')}</select>
        <button class="btn primary" type="button" data-act="open-efazenda" data-origem="req" ${res ? '' : 'disabled'} title="Descrição (até 99) e justificativa (até 199) por NF e por item, para a tela Revisão de NF do e-Fazenda">${ic('list')} 1º pedido (e-Fazenda)</button>
        <button class="btn" type="button" data-act="req-word" ${res ? '' : 'disabled'}>${ic('download')} Word (.doc)</button>
        <button class="btn" type="button" data-act="req-print" ${res ? '' : 'disabled'}>${ic('printer')} Imprimir / PDF</button>
        <button class="btn" type="button" data-act="req-mark" ${res ? '' : 'disabled'} title="Marca os achados incluídos como Solicitado">${ic('check')} Marcar como solicitado</button>
        <button class="btn icon ghost" type="button" data-act="close-modal" aria-label="Fechar">${ic('x')}</button></div>
      <div class="mb">
        <div class="row">
          <span class="small muted">Incluir:</span>
          ${['forte', 'moderada', 'atencao'].map(k => `<label class="check small"><input type="checkbox" data-req="forca" value="${k}" ${o.forcas.includes(k) ? 'checked' : ''}> ${L.FORCAS[k].nome}</label>`).join('')}
          <label class="check small"><input type="checkbox" data-req="somentePedir" ${o.somentePedir ? 'checked' : ''}> Somente achados marcados "Incluir no pedido"</label>
          <label class="field" style="flex-direction:row;align-items:center;gap:6px"><span>Data</span><input type="date" data-req="data" value="${h(o.data)}"></label>
          <label class="field" style="flex-direction:row;align-items:center;gap:6px"><span>Signatário</span><input type="text" data-req="sig-nome" value="${h(o.signatario.nome)}" placeholder="Nome"></label>
          <input type="text" data-req="sig-cargo" value="${h(o.signatario.cargo)}" placeholder="Cargo / CRC" aria-label="Cargo">
        </div>
        ${res ? `<div class="small"><b>${fs.length}</b> achado(s) · total a revisar <b>${U.brl(res.totalRev)}</b> de ${U.brl(res.totalCobrado)} cobrados · ${res.cons.filter(x => x.integral).length} NF para desvincular e ${res.cons.filter(x => !x.integral).length} com revisão parcial</div>${avisoDaems(gruposDaems(fs))}` : '<div class="callout warn">Nenhum achado com os filtros escolhidos.</div>'}
        <iframe id="req-frame" title="Pré-visualização do requerimento" sandbox=""></iframe>
      </div>`);
    const fr = $('#req-frame');
    if (fr) fr.srcdoc = App.reqHTML || '<p style="font-family:sans-serif;color:#666;padding:20px">Sem conteúdo.</p>';
  }

  function onReqChange(el) {
    const o = App.reqOpts;
    const k = el.dataset.req;
    if (k === 'grupo') { const [c, r, t] = el.value.split('|'); o.companyId = c; o.referencia = r; o.tipo = t; const comp = App.model.companies.get(c) || {}; o.signatario = Object.assign({ nome: '', cargo: '' }, comp.signatario || {}); }
    if (k === 'forca') o.forcas = Array.from(document.querySelectorAll('[data-req="forca"]:checked')).map(x => x.value);
    if (k === 'somentePedir') o.somentePedir = el.checked;
    if (k === 'data') o.data = el.value;
    if (k === 'sig-nome') o.signatario.nome = el.value;
    if (k === 'sig-cargo') o.signatario.cargo = el.value;
    if (k === 'sig-nome' || k === 'sig-cargo') {
      const comp = App.state.companies.find(x => x.id === o.companyId);
      if (comp) { comp.signatario = Object.assign({}, o.signatario); persist(); }
    }
    renderRequerimento();
  }

  function openEFazenda(origem) {
    const doReq = origem === 'req' && App.reqOpts;
    const ativos = (doReq ? reqFindings() : filteredFindings()).filter(f => f.valorRevisar > 0 && !['descartado', 'indeferido'].includes(f.status));
    // só argumentos que se sustentam: ponto a conferir ("Atenção") entra depois de conferido e marcado "Incluir no pedido"
    const fs = ativos.filter(R.entraNoPedido);
    const fora = ativos.filter(f => !R.entraNoPedido(f));
    const txt = R.listaEFazenda(App.model, fs);
    const grupos = R.pedidoEFazenda(App.model, fs, App.state.daems);
    const aviso = avisoDaems(gruposDaems(fs));
    App.efazGrupos = grupos;
    const noPedido = new Set();
    grupos.forEach(g => g.alterar.forEach(n => n.itens.forEach(i => { if (i.itemId) noPedido.add(i.itemId); })));
    const blocoFora = fora.length ? `<div class="card efz-grupo">
      <div class="card-head"><h3>Fora do pedido: ${fora.length} ponto(s) a conferir</h3><span class="pill atencao">${U.brl(U.sum(fora, f => f.valorRevisar))}</span></div>
      <div class="card-pad stack"><div class="small muted">O argumento destes achados só se sustenta depois de conferido (por exemplo, produto sem CEST que pode estar num item do Subanexo I). Se, conferido, o pedido couber, clique em <b>Incluir no pedido</b>.</div>
        <div class="table-wrap"><table class="data"><thead><tr><th>Nota fiscal</th><th>Item</th><th>Achado</th><th>Por que ficou fora</th><th class="num">Valor</th><th></th></tr></thead><tbody>
        ${fora.map(f => `<tr><td class="nowrap"><b>${h(f.numero)}</b><div class="sub">${h(f.tipo === 'ST' ? 'ICMS-ST' : f.tipo === 'EQ' ? 'Equalização' : f.tipo)} · ref. ${h(U.refLabel(f.referencia))}</div></td>
          <td class="small">${h(f.descricao || '(nota inteira)')}${f.itemId && noPedido.has(f.itemId) ? '<div class="sub">o item segue no pedido por outro motivo</div>' : ''}</td>
          <td class="small">${h(f.regra)}</td><td class="small">${h(f.resumo)}</td><td class="num">${U.brl(f.valorRevisar)}</td>
          <td><button class="btn sm" type="button" data-act="efz-incluir" data-fid="${h(f.id)}" data-origem="${doReq ? 'req' : ''}">Incluir no pedido</button></td></tr>`).join('')}
        </tbody></table></div></div></div>` : '';
    const copia = (t, lim) => `<div class="efz-campo"><span>${h(t)}</span><span class="efz-acoes">${lim ? `<span class="tiny muted">${t.length}/${lim}</span>` : ''}<button class="btn sm ghost" type="button" data-act="copy-text" data-text="${h(t)}" title="Copiar">${ic('copy')}</button></span></div>`;
    const nfCel = n => `<b>${h(n.numero)}</b><div class="sub">${h(U.fmtCNPJ(n.cnpj))}${n.uf ? '/' + h(n.uf) : ''}${n.razao ? ' · ' + h(n.razao) : ''}</div>`;
    const blocos = grupos.map(g => `<div class="card efz-grupo">
      <div class="card-head"><h3>${h(g.empresa)} · Ref. ${h(U.refLabel(g.referencia))}</h3>${tipoPill(g.tipo, g.tributoCodigo)}<span class="pill neutro">a revisar ${U.brl(g.total)}</span></div>
      <div class="card-pad stack">
        <h4 class="efz-aba">Notas a Desvincular <span class="pill neutro">${g.desvincular.length}</span></h4>
        ${g.desvincular.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>Nota fiscal</th><th class="num">ICMS</th><th>Motivo</th><th>Descrição</th><th>Justificativa</th></tr></thead><tbody>
          ${g.desvincular.map(n => `<tr><td class="nowrap">${nfCel(n)}</td><td class="num">${U.brl(n.icmsNF)}</td><td class="small">${copia(n.motivo)}</td><td class="small">${copia(n.descricao, R.LIM_DESC)}</td><td class="small efz-just">${copia(n.justificativa, R.LIM_JUST)}</td></tr>`).join('')}
        </tbody></table></div>` : '<div class="muted small">Nenhuma nota para desvincular inteira.</div>'}
        <h4 class="efz-aba">Notas a Alterar <span class="pill neutro">${g.alterar.length}</span></h4>
        ${g.alterar.length ? g.alterar.map(n => `<div class="efz-nf"><div class="row"><span>Nota fiscal: ${nfCel(n)}</span><span class="pill moderada" style="margin-left:auto">a revisar ${U.brl(n.revisar)}</span></div>
          <div class="table-wrap"><table class="data"><thead><tr><th>NCM/SH</th><th>Descrição item</th><th class="num">Vlr total</th><th class="num">Valor ICMS</th><th>Motivo alteração</th><th>Descrição</th><th>Justificativa</th></tr></thead><tbody>
          ${n.itens.map(i => `<tr><td class="small nowrap">${h(U.digits(i.ncm))}</td><td class="small">${h(i.descricaoItem)}</td><td class="num">${U.fmt(i.valorTotal, 2)}</td><td class="num">${U.fmt(i.icms, 2)}<div class="sub">rever ${U.fmt(i.revisar, 2)}</div></td>
            <td class="small">${copia(i.motivo)}</td><td class="small">${copia(i.descricao, R.LIM_DESC)}</td><td class="small efz-just">${copia(i.justificativa, R.LIM_JUST)}</td></tr>`).join('')}
          </tbody></table></div></div>`).join('') : '<div class="muted small">Nenhum item para alterar.</div>'}
      </div></div>`).join('');
    openModal(`<div class="mh"><h3>Pedido no e-Fazenda — Revisão de NF</h3>${doReq ? `<button class="btn ghost" type="button" data-act="open-req" data-cid="${h(App.reqOpts.companyId)}" data-ref="${h(App.reqOpts.referencia)}">${ic('doc')} Voltar ao requerimento</button>` : ''}<button class="btn" type="button" data-act="export-efaz" ${grupos.length ? '' : 'disabled'}>${ic('download')} Excel</button><button class="btn" type="button" data-act="copy-efaz">${ic('copy')} Copiar resumo</button><button class="btn icon ghost" type="button" data-act="close-modal" aria-label="Fechar">${ic('x')}</button></div>
      <div class="mb stack"><div class="callout">Montado como a tela <b>Informações Fiscais → Revisão de NF</b>: a aba <b>Notas a Desvincular</b> recebe a nota inteira; a aba <b>Notas a Alterar</b>, item a item. Em cada linha, escolha o <b>Motivo</b> indicado e, no quadro "Confirmação de Dados", cole a <b>Descrição</b> (até ${R.LIM_DESC} caracteres) e a <b>Justificativa</b> (até ${R.LIM_JUST}). ${doReq ? 'Considera os mesmos achados do requerimento (empresa, referência, tributo e forças escolhidos lá).' : 'Considera os achados do filtro atual da Revisão, sem os descartados.'} Pontos de força "Atenção" só entram depois de conferidos e marcados "Incluir no pedido"${fora.length ? ` — ${fora.length} ficaram fora (lista no fim)` : ''}. Este é o <b>1º pedido</b> (até o vencimento); o requerimento em Word serve para o e-SAP (nova revisão, reconsideração ou restituição). Um pedido por mês de referência e por tributo.</div>
      ${aviso}
      ${blocos || '<div class="muted">Nenhum valor a revisar no filtro atual.</div>'}
      ${blocoFora}
      <textarea id="efaz-text" hidden readonly>${h(txt)}</textarea></div>`);
  }

  /* ============================================================
   * Drawer / modal
   * ============================================================ */
  function openDrawer(html, data = {}) {
    const d = $('#drawer');
    d.innerHTML = html;
    d.dataset.nf = data.nf || '';
    d.classList.add('open'); d.setAttribute('aria-hidden', 'false');
    $('#overlay').classList.add('open');
    const first = d.querySelector('.close'); if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer() {
    const d = $('#drawer');
    if (!d.classList.contains('open')) return;
    d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); d.dataset.nf = '';
    if (!$('#modal').classList.contains('open')) $('#overlay').classList.remove('open');
  }
  function openModal(html) {
    const m = $('#modal');
    m.innerHTML = html;
    m.classList.add('open'); m.setAttribute('aria-hidden', 'false');
    $('#overlay').classList.add('open');
  }
  function closeModal() {
    const m = $('#modal');
    if (!m.classList.contains('open')) return;
    m.classList.remove('open'); m.setAttribute('aria-hidden', 'true');
    if (!$('#drawer').classList.contains('open')) $('#overlay').classList.remove('open');
  }

  /* ============================================================
   * Ações
   * ============================================================ */
  const ACTIONS = {
    'pick-files': () => $('#file-input').click(),
    'toggle-theme': () => { const t = effectiveTheme() === 'dark' ? 'light' : 'dark'; applyTheme(t); ST.prefSet('tema', t); },
    'close-drawer': () => closeDrawer(),
    'close-modal': () => closeModal(),
    'dismiss-import': () => { App.lastImport = null; renderAll(); },
    'import-paste': () => importPaste(),
    'doc-kind': el => { App.ui.docs.kind = el.dataset.v; renderAll(); },
    'edit-link': el => openEditLink(el.dataset.doc),
    'save-link': el => saveLink(el.dataset.doc),
    'rm-doc': el => {
      const d = App.state.docs.find(x => x.id === el.dataset.doc);
      if (!d || !global.confirm(`Remover o documento "${d.fileName}"?`)) return;
      App.state.docs = App.state.docs.filter(x => x.id !== d.id);
      commit(); toast('Documento removido.', 'ok');
    },
    'toggle-forca': el => {
      const f = App.ui.rev, v = el.dataset.v;
      f.forca = f.forca.includes(v) ? f.forca.filter(x => x !== v) : f.forca.concat(v);
      if (!f.forca.length) f.forca = [v];
      f.page = 1; savePrefs();
      $$chips(el);
      renderRevResults();
    },
    'clear-filters': () => { App.ui.rev = defaultUI().rev; savePrefs(); renderAll(); },
    'page': el => { const t = el.dataset.t; App.ui[t].page = Math.max(1, +el.dataset.p); t === 'rev' ? renderRevResults() : t === 'itens' ? renderItensResults() : t === 'memoria' ? renderMemoriaResults() : t === 'ent' ? renderEntradasResults() : renderNotasResults(); },
    // busca com vários valores
    'ms-rm': el => {
      const g = el.dataset.g, f = App.ui[g];
      f.termos = (f.termos || []).filter((x, i) => i !== +el.dataset.i);
      f.page = 1; savePrefs(); atualizarChips(g); renderGrupo(g);
      const inp = document.querySelector(`[data-f="${g}.q"]`); if (inp) inp.focus();
    },
    'ms-clear': el => { const g = el.dataset.g; App.ui[g].termos = []; App.ui[g].page = 1; savePrefs(); atualizarChips(g); renderGrupo(g); },
    // seleção de várias notas e itens
    'sel-clear': el => { const t = el.dataset.t; selSet(t).clear(); App.ui[t].soSel = false; App.ui[t].page = 1; renderSel(t); },
    'sel-todos': el => {
      const t = el.dataset.t, ids = App.filtro[t] || [];
      ids.forEach(id => selSet(t).add(id));
      renderSel(t);
      toast(`${ids.length} ${t === 'notas' ? 'nota(s) selecionada(s)' : 'item(ns) selecionado(s)'}.`, 'ok');
    },
    'aplicar-sit': () => marcarSituacao(App.sitLote || ''),
    'aplicar-dest': el => {
      const t = el.dataset.t;
      if (t === 'ent') {
        // itens escriturados selecionados, com ou sem cobrança da SEFAZ: grava no produto e nos itens cobrados que correspondem a ele
        const X = cruzEnt();
        const sel = [...App.selEnt].map(id => X.porId.get(id)).filter(Boolean);
        const ok = sel.filter(r => r.nota.companyId), fora = sel.length - ok.length;
        if (!ok.length) return toast(sel.length ? 'As notas selecionadas não têm empresa vinculada: vincule a empresa em Importar (ícone de lápis) para gravar a destinação.' : 'Selecione os itens.', 'err', 6000);
        const v = App.destLote || '';
        const nome = v ? L.DESTINACOES[v] : 'Automático (pelo CFOP)';
        const nProd = new Set(ok.map(r => `${r.nota.companyId}|${r.gtin || U.normKey(r.nome).slice(0, 50)}`)).size;
        const nCob = U.uniq(ok.flatMap(r => r.sefaz)).length;
        if (!confirm(`Gravar a destinação "${nome}" em ${ok.length} item(ns) escriturado(s) (${nProd} produto(s))${nCob ? ` e em ${nCob} item(ns) cobrado(s) pela SEFAZ que correspondem a eles` : ''}? Vale para o produto em todas as notas da empresa.`)) return;
        gravarDestEnt(ok, v);
        const novos = aposDestEnt(ok.map(r => r.id));
        return toast(`Destinação "${nome}" gravada em ${nProd} produto(s).${difalTxt(novos)}${fora ? ` ${fora} item(ns) de nota sem empresa vinculada ficaram de fora.` : ''}`, 'ok', 7000);
      }
      const itens = [...App.selItens].map(id => App.model.itemsById.get(id)).filter(Boolean);
      if (!itens.length) return;
      const v = App.destLote || '';
      const nome = v ? L.DESTINACOES[v] : 'Automático';
      const nEq = itens.filter(it => it.tipo !== 'ST').length;
      if (!confirm(`Gravar a destinação "${nome}" em ${itens.length} item(ns) cobrado(s)? Vale para o produto (pelo GTIN ou pela descrição) em todas as notas da empresa.`)) return;
      const n = gravarDestinacao(itens, v);
      commit({ render: false });
      renderNav(); renderNotasView();
      toast(`Destinação "${nome}" gravada em ${n} produto(s).${nEq ? ` ${nEq} item(ns) da Equalização: a destinação não muda essa cobrança.` : ''}`, 'ok', 6000);
    },
    'notas-ver-itens': () => {
      const keys = new Set([...App.selNotas].filter(k => App.model.nfsByKey.has(k)));
      const ids = App.model.items.filter(it => inScope(it) && keys.has(it.nfKey)).map(it => it.id);
      if (!ids.length) return toast('As notas selecionadas não têm itens com memória de cálculo importada.', 'err');
      App.selItens = new Set(ids);
      Object.assign(App.ui.itens, { q: '', termos: [], tipo: '', revisao: '', esc: '', soSel: true, page: 1, abertos: [] });
      App.ui.notas.modo = 'itens';
      savePrefs(); renderAll();
      toast(`Mostrando os ${ids.length} item(ns) das ${keys.size} nota(s) selecionada(s).`, 'ok');
    },
    'ent-ver-itens': () => {
      const its = itensSefazSel();
      if (!its.length) return;
      const fora = its.filter(it => !inScope(it));
      if (fora.length) {
        if (App.ui.ref && fora.some(it => it.referencia !== App.ui.ref)) App.ui.ref = '';
        if (App.ui.empresa && fora.some(it => it.companyId !== App.ui.empresa)) App.ui.empresa = '';
      }
      App.selItens = new Set(its.map(it => it.id));
      Object.assign(App.ui.itens, { q: '', termos: [], tipo: '', revisao: '', esc: '', soSel: true, page: 1, abertos: [] });
      App.ui.notas.modo = 'itens';
      savePrefs(); renderAll();
      toast(`${its.length} item(ns) cobrado(s) pela SEFAZ correspondem aos selecionados.${fora.length ? ' Há cobranças de outra referência: o topo passou para todas as referências.' : ''}`, 'ok', 6000);
    },
    'ent-classe': el => { App.ui.ent.classe = el.dataset.v; App.ui.ent.page = 1; savePrefs(); renderEntradasResults(); },
    'ent-gravar': el => {
      const r = cruzEnt().porId.get(el.dataset.id);
      if (!r || !r.dest || !r.dest.valor || !r.nota.companyId) return;
      gravarDestEnt([r], r.dest.valor);
      aposDestEnt([r.id]);
      toast(`Destinação "${L.DESTINACOES[r.dest.valor]}" gravada no produto e no item cobrado: a revisão passa a pedir o DIFAL no lugar do ICMS-ST.`, 'ok', 6000);
    },
    'ent-da-nf': el => {
      const N = (cruzEnt().porNfKey.get(el.dataset.nf) || [])[0];
      if (!N) return;
      const extra = {};
      if (App.ui.ref && N.ref && App.ui.ref !== N.ref) extra.ref = N.ref;
      if (App.ui.empresa && N.companyId && App.ui.empresa !== N.companyId) extra.empresa = N.companyId;
      Object.assign(App.ui.ent, { q: '', termos: [N.chave || 'NF ' + N.nf], classe: '', origem: '', cob: '', soSel: false, page: 1 });
      App.ui.notas.modo = 'entradas';
      setView('notas', extra);
    },
    'export-entradas': () => {
      try {
        const r = R.exportarEntradas(App.model, entRows(), App.ui.ref);
        toast(`Planilha gerada: ${r.itens} item(ns) de ${r.notas} nota(s) de entrada${r.difal ? `, com DIFAL calculado de ${U.brl(r.difal)} (aba "DIFAL por nota")` : ''}.`, 'ok', 6000);
      } catch (e) { console.error(e); toast('Não foi possível gerar a planilha: ' + h(e.message), 'err'); }
    },
    'clear-sel': () => { App.sel.clear(); renderRevResults(); },
    'bulk-status': el => {
      const s = el.dataset.v;
      App.sel.forEach(id => { const dec = App.state.decisions[id] || {}; dec.status = s; if (s === 'solicitado' && !dec.data) dec.data = U.today(); dec.atualizadoEm = new Date().toISOString(); App.state.decisions[id] = dec; });
      const n = App.sel.size; App.sel.clear();
      commit(); toast(`${n} achado(s) marcados como "${L.STATUS[s]}".`, 'ok');
    },
    'open-finding': el => openFinding(el.dataset.fid),
    'open-nf': el => openNF(el.dataset.nf),
    'copy-fund': async el => { const f = App.model.findingsById.get(el.dataset.fid); if (f && await U.copy(f.fundamentacao)) toast('Fundamentação copiada.', 'ok'); },
    'copy-text': async el => { if (await U.copy(el.dataset.text)) toast('Copiado.', 'ok'); },
    'export-xlsx': () => {
      const list = filteredFindings();
      try { R.exportarExcel(App.model, list, `revisao-icms-st${App.ui.ref ? '-' + App.ui.ref : ''}-${U.today()}.xlsx`); toast(`Planilha gerada com ${list.length} achado(s).`, 'ok'); }
      catch (e) { toast('Não foi possível gerar a planilha: ' + h(e.message), 'err'); }
    },
    'export-sos': () => exportarSOS(),
    'export-daems': () => {
      try {
        const c = App.model.companies.get(App.ui.empresa);
        const r = DA().exportar(App.model, gruposDaems(), `Apuração ICMS DIFAL, Equalização e ST residual${c ? ' - ' + (c.nomeFantasia || c.razaoSocial || '').replace(/[\\/:*?"<>|]+/g, ' ').trim() : ''}${App.ui.ref ? ' - ' + U.refLabel(App.ui.ref).replace('/', '.') : ''}.xlsx`);
        toast(`Memória gerada: ${r.itens} item(ns), por nota e por item, com o total de cada modalidade.`, 'ok');
      }
      catch (e) { console.error(e); toast('Não foi possível gerar a planilha: ' + h(e.message), 'err'); }
    },
    'export-economia': () => {
      try {
        const c = App.model.companies.get(App.ui.empresa);
        const an = DA().analisarEconomia(App.model, App.model.findings.filter(inScope), E.settingsOf(App.state), App.state.daems);
        const r = DA().exportarAnalise(App.model, an, `Análise de economia (interno)${c ? ' - ' + (c.nomeFantasia || c.razaoSocial || '').replace(/[\\/:*?"<>|]+/g, ' ').trim() : ''}${App.ui.ref ? ' - ' + U.refLabel(App.ui.ref).replace('/', '.') : ''}.xlsx`);
        toast(`Análise gerada: ${r.itens} item(ns), economia de ${U.brl(r.economia)}.`, 'ok');
      } catch (e) { console.error(e); toast('Não foi possível gerar a análise: ' + h(e.message), 'err'); }
    },
    'vendas-filtro': el => {
      App.ui.vendas.sit = el.dataset.v; savePrefs();
      el.parentElement.querySelectorAll('[data-act="vendas-filtro"]').forEach(b => b.classList.toggle('on', b === el));
      renderVendasResults();
    },
    'export-vendas': () => {
      const an = App.vendasAn; if (!an) return;
      try { const r = V().exportar(an); toast(`Relatório gerado: ${r.produtos} produto(s) e ${r.linhas} item(ns) de venda a ajustar.`, 'ok'); }
      catch (e) { console.error(e); toast('Não foi possível gerar a planilha: ' + h(e.message), 'err'); }
    },
    'toggle-menu': () => {
      const recolher = !$('.app').classList.contains('menu-recolhido');
      aplicarMenu(recolher);
      ST.prefSet('menu', recolher ? 'recolhido' : '');
    },
    'modo-notas': el => { App.ui.notas.modo = el.dataset.v; savePrefs(); renderAll(); },
    'mem-tipo': el => { const f = App.ui.memoria; f.tipo = el.dataset.v; f.page = 1; f.fechados = []; savePrefs(); renderAll(); },
    'mem-sort': el => {
      const f = App.ui.memoria, k = el.dataset.k;
      f.sort = !f.sort || f.sort.k !== k ? { k, dir: 1 } : f.sort.dir > 0 ? { k, dir: -1 } : null; // crescente → decrescente → sem ordem
      f.page = 1; savePrefs(); renderMemoriaResults();
    },
    'mem-grupo': el => {
      const f = App.ui.memoria, k = el.dataset.k;
      f.fechados = (f.fechados || []).includes(k) ? f.fechados.filter(x => x !== k) : (f.fechados || []).concat(k);
      renderMemoriaResults();
    },
    'mem-todos': el => {
      const f = App.ui.memoria;
      f.fechados = el.dataset.v === 'fechar' && f.agrupar ? agruparItens(memoriaDados().rows, f.agrupar).map(g => g.k) : [];
      renderMemoriaResults();
    },
    'mem-limpar': () => { App.ui.memoria.filtros = {}; App.ui.memoria.page = 1; savePrefs(); renderMemoriaResults(); },
    'export-memoria': () => {
      try {
        const { tipo, cols, rows } = memoriaDados();
        const crit = App.ui.memoria.agrupar;
        const r = R.exportarMemoria(cols, rows, crit ? { nome: AGRUPAR[crit].nome, grupos: agruparItens(rows, crit) } : null, tipo, App.ui.ref);
        toast(h(`Planilha gerada: ${r.linhas} linha(s) da memória ${tipo === 'ST' ? 'do ICMS-ST' : 'da Equalização'}, ${cols.length} colunas, com filtro.`), 'ok');
      } catch (e) { toast('Não foi possível gerar a planilha: ' + h(e.message), 'err'); }
    },
    'buscar-fornecedores': () => buscarFornecedores(),
    'toggle-grupo': el => {
      const k = el.dataset.k, f = App.ui.itens;
      f.abertos = f.abertos.includes(k) ? f.abertos.filter(x => x !== k) : f.abertos.concat(k);
      renderItensResults();
    },
    'export-itens': () => {
      try {
        const rows = itemRows();
        const crit = App.ui.itens.agrupar;
        const r = R.exportarItens(App.model, rows, crit ? { nome: AGRUPAR[crit].nome, grupos: agruparItens(rows, crit) } : null, App.ui.ref);
        toast(h(`Planilha gerada: ${r.itens} item(ns)${crit ? ` em ${r.grupos} grupo(s) por ${inicialMin(AGRUPAR[crit].nome)}` : ''}.`), 'ok');
      } catch (e) { toast('Não foi possível gerar a planilha: ' + h(e.message), 'err'); }
    },
    'export-produtos': () => { try { const n = R.exportarProdutosST(App.model, App.ui.empresa); toast(`Lista com ${n} produto(s) com ICMS-ST gerada.`, 'ok'); } catch (e) { toast('Erro: ' + h(e.message), 'err'); } },
    'print': () => global.print(),
    'open-req': el => openRequerimento({ companyId: el.dataset.cid || App.ui.empresa || '', referencia: el.dataset.ref || App.ui.ref || '' }),
    'req-word': () => { const o = App.reqOpts; const c = App.model.companies.get(o.companyId) || {}; R.baixarWord(App.reqHTML, `requerimento-revisao-${o.tipo}-${o.referencia}-${U.slug(c.nomeFantasia || c.razaoSocial || 'empresa')}.doc`); toast('Requerimento baixado (abre no Word).', 'ok'); },
    'req-print': () => R.imprimirHTML(App.reqHTML),
    'req-mark': () => {
      const fs = reqFindings();
      fs.forEach(f => { const dec = App.state.decisions[f.id] || {}; dec.status = 'solicitado'; dec.data = dec.data || App.reqOpts.data || U.today(); dec.atualizadoEm = new Date().toISOString(); App.state.decisions[f.id] = dec; });
      commit({ render: false }); renderNav(); if (App.ui.view === 'revisao') renderRevResults();
      toast(`${fs.length} achado(s) marcados como Solicitado. Informe o protocolo em cada um quando tiver.`, 'ok', 6000);
      renderRequerimento();
    },
    'open-efazenda': el => openEFazenda(el.dataset.origem),
    'efz-incluir': el => {
      const id = el.dataset.fid;
      const dec = App.state.decisions[id] || {};
      dec.status = 'pedir'; dec.atualizadoEm = new Date().toISOString();
      App.state.decisions[id] = dec;
      recompute(); persist(); renderNav();
      if (App.ui.view === 'revisao') renderRevResults();
      openEFazenda(el.dataset.origem);
      toast('Achado marcado "Incluir no pedido" e levado ao pedido.', 'ok');
    },
    'copy-efaz': async () => { if (await U.copy($('#efaz-text').value)) toast('Resumo copiado.', 'ok'); },
    'export-efaz': () => { try { const n = R.exportarPedidoEFazenda(App.efazGrupos || []); toast(`Planilha do pedido gerada: ${n} linha(s).`, 'ok'); } catch (e) { toast('Erro: ' + h(e.message), 'err'); } },
    'add-company': () => { App.state.companies.push(newCompany({ razaoSocial: 'Nova empresa' })); commit(); toast('Empresa criada — preencha os dados no cartão.', 'ok'); },
    'rm-company': el => removeCompany(el.dataset.cid),
    'mva-add': () => { App.state.mvaTable.push({ id: U.uid(), cest: '', ncm: '', descricao: '', mvaOriginal: '', mva4: '', mva7: '', mva12: '', fonte: 'Informado pelo usuário' }); commit(); },
    'mva-rm': el => { App.state.mvaTable.splice(+el.dataset.idx, 1); commit(); },
    'mva-clear': () => { if (global.confirm('Apagar toda a tabela de MVA?')) { App.state.mvaTable = []; commit(); } },
    'sub-importar': () => importarSubanexo(),
    'sub-padrao': () => {
      if (!global.confirm('Voltar a usar a versão da relação oficial que acompanha o app?')) return;
      delete App.state.subanexo; commit(); toast('Usando a versão da relação que acompanha o app.', 'ok');
    },
    'mva-import': () => {
      const rows = parseMvaPaste($('#mva-paste').value);
      if (!rows.length) return toast('Não encontrei linhas com CEST ou NCM na colagem.', 'err');
      App.state.mvaTable = App.state.mvaTable.concat(rows);
      commit(); toast(`${rows.length} linha(s) adicionada(s) à tabela.`, 'ok');
    },
    'mva-export': () => {
      const linhas = [['CEST', 'NCM', 'Descricao', 'MVA original', 'MVA 4%', 'MVA 7%', 'MVA 12%', 'Fonte']].concat(App.state.mvaTable.map(e => [U.fmtCEST(e.cest) || e.cest, U.fmtNCM(e.ncm), e.descricao, e.mvaOriginal, e.mva4, e.mva7, e.mva12, e.fonte].map(v => typeof v === 'number' ? U.fmt(v, 2) : v)));
      U.download(`tabela-mva-ms-${U.today()}.csv`, '﻿' + linhas.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n'), 'text/csv');
    },
    'mva-from-obs': el => {
      const o = observedMva().find(x => x.key === el.dataset.key);
      if (!o) return;
      const orig = o.clusters[0];
      const aj = a => U.round2(((1 + orig / 100) * (1 - a / 100) / (1 - E.settingsOf(App.state).aliqInterna / 100) - 1) * 100);
      App.state.mvaTable.push({ id: U.uid(), cest: o.cest, ncm: o.cest ? '' : o.ncms[0], descricao: o.ex, mvaOriginal: orig, mva4: aj(4), mva7: aj(7), mva12: aj(12), fonte: o.clusters.length > 1 ? 'Menor MVA observada — CONFIRMAR no Subanexo I' : 'Observada nas memórias — CONFIRMAR no Subanexo I' });
      commit(); toast('Linha adicionada à tabela de MVA. Confirme o valor na legislação.', 'ok');
    },
    'cat-rm': el => { delete App.state.catalog[el.dataset.key]; commit(); },
    'backup': () => {
      App.state.ultimoBackup = new Date().toISOString();
      U.download(`backup-revisor-icms-st-${U.today()}.json`, JSON.stringify(App.state), 'application/json');
      persist(); updateStorageInfo(); toast('Backup exportado.', 'ok');
    },
    'restore': () => $('#backup-input').click(),
    'wipe': () => {
      if (!global.confirm('Apagar TODOS os dados (empresas, documentos, decisões e tabelas) deste navegador?')) return;
      if (!global.confirm('Confirma? Sem backup não será possível recuperar.')) return;
      App.state = ST.estadoInicial(); limparSelecoes(); App.ui.empresa = ''; App.ui.ref = '';
      commit(); toast('Dados apagados.', 'ok');
    }
  };
  function $$chips(el) {
    const f = App.ui.rev;
    el.parentElement.querySelectorAll('[data-act="toggle-forca"]').forEach(b => { const v = b.dataset.v; b.className = `chip ${f.forca.includes(v) ? 'on ' + v : ''}`; });
  }

  function setFilter(el) {
    const [grp, k] = el.dataset.f.split('.');
    App.ui[grp][k] = el.type === 'checkbox' ? el.checked : el.value;
    App.ui[grp].page = 1;
    savePrefs();
    renderGrupo(grp);
  }
  /** Ao trocar a empresa ou a referência do topo, as seleções deixam de valer. */
  function limparSelecoes() {
    App.sel.clear(); App.selNotas.clear(); App.selItens.clear(); App.selEnt.clear();
    App.ui.notas.soSel = App.ui.itens.soSel = App.ui.ent.soSel = false;
  }
  /** Depois de redesenhar a lista, devolve o foco à caixa de seleção que foi clicada. */
  function refocar(seletor) { const el = document.querySelector(seletor); if (el) el.focus({ preventScroll: true }); }
  const setFilterDebounced = U.debounce(setFilter, 220);

  /* ============================================================
   * Eventos
   * ============================================================ */
  function onClick(e) {
    // clique no espaço vazio da barra de busca com etiquetas leva ao campo
    if (e.target.classList && e.target.classList.contains('ms-box')) { const inp = e.target.querySelector('input'); if (inp) inp.focus(); return; }
    const go = e.target.closest('[data-go]');
    if (go) {
      e.preventDefault();
      const extra = {};
      if ('empresa' in go.dataset) extra.empresa = go.dataset.empresa;
      if ('ref' in go.dataset) extra.ref = go.dataset.ref;
      if ('regra' in go.dataset) extra.regra = go.dataset.regra;
      if ('modo' in go.dataset) App.ui.notas.modo = go.dataset.modo;
      closeModal();
      return setView(go.dataset.go, extra);
    }
    const nav = e.target.closest('[data-view]');
    if (nav) return setView(nav.dataset.view);
    const act = e.target.closest('[data-act]');
    if (act) {
      if (act.tagName === 'A') e.preventDefault();
      const fn = ACTIONS[act.dataset.act];
      if (fn && !act.disabled) fn(act, e);
      return;
    }
    if (e.target.closest('input,select,textarea,button,a,label')) return;
    const fr = e.target.closest('tr[data-fid]');
    if (fr) return openFinding(fr.dataset.fid);
    const nr = e.target.closest('tr[data-nf]');
    if (nr) return openNF(nr.dataset.nf);
  }

  function onChange(e) {
    const t = e.target;
    if (t.matches('[data-sel]')) { t.checked ? App.sel.add(t.dataset.sel) : App.sel.delete(t.dataset.sel); return renderRevResults(); }
    if (t.matches('[data-selall]')) {
      const box = $('#rev-results');
      box.querySelectorAll('[data-sel]').forEach(cb => { t.checked ? App.sel.add(cb.dataset.sel) : App.sel.delete(cb.dataset.sel); });
      return renderRevResults();
    }
    if (t.matches('[data-mk]')) {
      const tp = t.dataset.mk, id = t.dataset.id;
      t.checked ? selSet(tp).add(id) : selSet(tp).delete(id);
      renderSel(tp);
      return refocar(`input[data-mk="${tp}"][data-id="${CSS.escape(id)}"]`);
    }
    if (t.matches('[data-mkall]')) {
      const tp = t.dataset.mkall;
      (App.pag[tp] || []).forEach(id => { t.checked ? selSet(tp).add(id) : selSet(tp).delete(id); });
      renderSel(tp);
      return refocar(`input[data-mkall="${tp}"]`);
    }
    if (t.matches('[data-mkgrp]')) {
      const tp = t.dataset.mkgrp, k = t.dataset.k;
      ((App.grp[tp] && App.grp[tp].get(k)) || []).forEach(id => { t.checked ? selSet(tp).add(id) : selSet(tp).delete(id); });
      renderSel(tp);
      return refocar(`input[data-mkgrp="${tp}"][data-k="${CSS.escape(k)}"]`);
    }
    if (t.matches('[data-sonly]')) { const tp = t.dataset.sonly; App.ui[tp].soSel = t.checked; App.ui[tp].page = 1; renderSel(tp); return refocar(`input[data-sonly="${tp}"]`); }
    if (t.matches('[data-bulk-dest]')) { App.destLote = t.value; return; }
    if (t.matches('[data-bulk-sit]')) { App.sitLote = t.value; return; }
    if (t.matches('[data-f]')) return setFilter(t);
    if (t.matches('[data-dec]')) return saveDecision(t);
    if (t.matches('[data-dest]')) return setDestinacao(t);
    if (t.matches('[data-dest-ent]')) return setDestEnt(t);
    if (t.matches('[data-nfflag]')) return setNfFlag(t);
    if (t.matches('[data-comp]')) return setCompanyField(t);
    if (t.matches('[data-set]')) return setSetting(t);
    if (t.matches('[data-kw]')) return setKeywords(t);
    if (t.matches('[data-forn]')) {
      const cnpj = t.dataset.forn, v = t.value.trim();
      App.state.fornecedores = App.state.fornecedores || {};
      if (v) App.state.fornecedores[cnpj] = Object.assign({}, App.state.fornecedores[cnpj], { razao: v, fonte: 'usuário', atualizadoEm: new Date().toISOString() });
      else delete App.state.fornecedores[cnpj];
      return commit();
    }
    if (t.matches('[data-cat]')) { const e2 = App.state.catalog[t.dataset.cat]; if (e2) { e2.destinacao = t.value; commit(); } return; }
    if (t.matches('[data-mva]')) {
      const e2 = App.state.mvaTable[+t.dataset.idx]; if (!e2) return;
      const k = t.dataset.mva;
      e2[k] = ['cest', 'ncm'].includes(k) ? U.digits(t.value) : ['mvaOriginal', 'mva4', 'mva7', 'mva12'].includes(k) ? numOrEmpty(t.value) : t.value;
      return commit({ render: false });
    }
    if (t.matches('[data-req]')) return onReqChange(t);
    if (t.matches('[data-dae]')) return setDaems(t);
    if (t.matches('[data-vpar]')) return setVendasParam(t);
    if (t.matches('[data-vaj]')) return setVendasAjuste(t, 'sit');
    if (t.matches('[data-vcest]')) return setVendasAjuste(t, 'cest');
    if (t.id === 'scope-empresa') { App.ui.empresa = t.value; limparSelecoes(); savePrefs(); return renderAll(); }
    if (t.id === 'scope-ref') { App.ui.ref = t.value; limparSelecoes(); savePrefs(); return renderAll(); }
  }

  const subBuscaDebounced = U.debounce(v => { App.ui.subQ = v; const box = $('#sub-res'); if (box) box.innerHTML = subResultados(); }, 200);
  function onInput(e) {
    const t = e.target;
    if (t.matches('[data-f]') && (t.type === 'search' || t.type === 'text')) setFilterDebounced(t);
    if (t.id === 'sub-q') subBuscaDebounced(t.value);
    if (t.matches('[data-mf]')) filtroColunaDebounced(t);
  }

  function bind() {
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeModal(); closeDrawer(); }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'dropzone') { e.preventDefault(); $('#file-input').click(); }
      if (e.key === 'Enter' && e.target.matches && e.target.matches('tr[data-fid]')) openFinding(e.target.dataset.fid);
      if (e.key === 'Enter' && e.target.matches && e.target.matches('tr[data-nf]')) openNF(e.target.dataset.nf);
      // busca com vários valores: Enter fixa o valor digitado; Backspace com o campo vazio tira o último
      const ms = e.target.matches && e.target.matches('input[data-f]') && e.target.closest('.search.ms');
      if (ms) {
        const g = ms.dataset.ms, f = App.ui[g];
        if (e.key === 'Enter') { e.preventDefault(); fixarTermos(g, e.target.value); }
        else if (e.key === 'Backspace' && !e.target.value && (f.termos || []).length) { e.preventDefault(); f.termos = f.termos.slice(0, -1); f.page = 1; savePrefs(); atualizarChips(g); renderGrupo(g); }
      }
    });
    // lista colada na busca (várias linhas, colunas do Excel, ";" ou vírgulas) vira um valor por etiqueta
    document.addEventListener('paste', e => {
      const t = e.target;
      if (!t.matches || !t.matches('.search.ms input[data-f]')) return;
      const txt = (e.clipboardData && e.clipboardData.getData('text')) || '';
      if (U.termosBusca(txt).length < 2 && !/[\n\r\t;]/.test(txt.trim())) return; // um valor só: colagem normal
      e.preventDefault();
      fixarTermos(t.closest('.search.ms').dataset.ms, (t.value ? t.value + '\n' : '') + txt);
    });
    $('#overlay').addEventListener('click', () => { closeModal(); closeDrawer(); });
    $('#file-input').addEventListener('change', e => { const f = e.target.files; importFiles(f).finally(() => { e.target.value = ''; }); });
    $('#backup-input').addEventListener('change', async e => {
      const f = e.target.files[0];
      e.target.value = '';
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        if (!obj || !Array.isArray(obj.docs) || !Array.isArray(obj.companies)) throw new Error('arquivo não é um backup do Revisor ICMS-ST');
        if (!global.confirm(`Substituir os dados atuais pelo backup (${obj.companies.length} empresa(s), ${obj.docs.length} documento(s))?`)) return;
        App.state = ST.normalizar(obj); limparSelecoes();
        commit(); toast('Backup restaurado.', 'ok');
      } catch (err) { toast('Backup inválido: ' + h(err.message), 'err'); }
    });
    const hasFiles = e => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files');
    let depth = 0;
    document.addEventListener('dragenter', e => { if (!hasFiles(e)) return; depth++; const dz = $('#dropzone'); if (dz) dz.classList.add('over'); });
    document.addEventListener('dragover', e => { if (hasFiles(e)) e.preventDefault(); });
    document.addEventListener('dragleave', e => { if (!hasFiles(e)) return; depth = Math.max(0, depth - 1); if (!depth) { const dz = $('#dropzone'); if (dz) dz.classList.remove('over'); } });
    document.addEventListener('drop', e => { if (!hasFiles(e)) return; e.preventDefault(); depth = 0; const dz = $('#dropzone'); if (dz) dz.classList.remove('over'); importFiles(e.dataTransfer.files); });
  }

  async function init() {
    applyTheme(ST.prefGet('tema', 'auto'));
    App.ui = Object.assign(defaultUI(), ST.prefGet('ui', {}));
    App.ui.rev = Object.assign(defaultUI().rev, App.ui.rev || {});
    App.ui.notas = Object.assign(defaultUI().notas, App.ui.notas || {});
    App.ui.itens = Object.assign(defaultUI().itens, App.ui.itens || {});
    App.ui.memoria = Object.assign(defaultUI().memoria, App.ui.memoria || {});
    if (!App.ui.memoria.filtros || typeof App.ui.memoria.filtros !== 'object') App.ui.memoria.filtros = {};
    App.ui.docs = { kind: '' };
    App.ui.vendas = Object.assign(defaultUI().vendas, App.ui.vendas || {});
    App.ui.ent = Object.assign(defaultUI().ent, App.ui.ent || {});
    ['rev', 'notas', 'itens', 'memoria', 'ent', 'vendas'].forEach(g => { if (!Array.isArray(App.ui[g].termos)) App.ui[g].termos = []; });
    App.ui.notas.soSel = App.ui.itens.soSel = App.ui.ent.soSel = false;
    aplicarMenu(ST.prefGet('menu', '') === 'recolhido');
    App.state = await ST.load();
    recompute();
    bind();
    renderAll();
    if (!global.pdfjsLib || !global.XLSX) toast('Não foi possível carregar as bibliotecas de leitura (PDF/planilha). Verifique a conexão com a internet e recarregue a página.', 'err', 10000);
  }

  global.RST_APP = App;
  global.RST_UI = { importFiles, recompute, renderAll, openFinding, openNF, setView };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
