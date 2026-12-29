/* Revisor ICMS-ST — relatórios, requerimento e exportações */
(function (global) {
  'use strict';
  const U = global.RST_U;
  const L = global.RST_LEGAL;

  const nomeEmpresa = c => c ? (c.razaoSocial || c.nomeFantasia || 'Empresa') : 'Empresa não definida';
  const tribNome = tipo => tipo === 'ST' ? 'ICMS-ST' : tipo === 'EQ' ? 'ICMS Equalização Simples Nacional' : tipo;
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const dataExtenso = iso => { const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${+m[3]} de ${MESES[+m[2] - 1]} de ${m[1]}` : ''; };

  /** Valor consolidado a revisar por cobrança, apenas para os achados informados (sem dupla contagem). */
  function consolidar(model, findings) {
    const porCharge = U.groupBy(findings.filter(f => f.valorRevisar > 0), f => f.chargeId);
    const out = [];
    Object.entries(porCharge).forEach(([chargeId, fs]) => {
      const ch = model.chargesById.get(chargeId);
      if (!ch) return;
      let total = 0;
      let integralNF = fs.some(f => f.escopo === 'nota' && f.integral);
      if (integralNF) total = ch.valorICMS;
      else {
        const byItem = U.groupBy(fs.filter(f => f.escopo === 'item'), f => f.itemId);
        Object.entries(byItem).forEach(([itemId, ifs]) => {
          const it = model.itemsById.get(itemId);
          const cap = it ? (it.icms || 0) : U.sum(ifs, f => f.valorRevisar);
          total += ifs.some(f => f.integral) ? cap : Math.min(cap, U.sum(ifs, f => f.valorRevisar));
        });
        total += U.sum(fs.filter(f => f.escopo === 'nota' && !f.integral), f => f.valorRevisar);
        total = Math.min(total, ch.valorICMS || total);
      }
      total = U.round2(total);
      const integral = integralNF || Math.abs(total - (ch.valorICMS || 0)) <= 0.05;
      out.push({ ch, findings: fs, total, integral });
    });
    out.sort((a, b) => String(a.ch.referencia).localeCompare(String(b.ch.referencia)) || (+a.ch.numero - +b.ch.numero));
    return out;
  }

  /* ---------------- Excel ---------------- */
  function setMoneyFormat(ws, cols) {
    const range = global.XLSX.utils.decode_range(ws['!ref'] || 'A1');
    for (let r = range.s.r + 1; r <= range.e.r; r++) {
      cols.forEach(c => {
        const ref = global.XLSX.utils.encode_cell({ r, c });
        if (ws[ref] && typeof ws[ref].v === 'number') ws[ref].z = '#,##0.00';
      });
    }
  }

  function exportarExcel(model, findings, nomeArquivo) {
    const X = global.XLSX;
    if (!X) throw new Error('Biblioteca de planilhas não carregada.');
    const wb = X.utils.book_new();
    const linhas = findings.map(f => {
      const c = model.companies.get(f.companyId);
      return {
        'Empresa': nomeEmpresa(c), 'CNPJ': c ? U.fmtCNPJ(c.cnpj) : '', 'IE': c ? c.ie || '' : '',
        'Referência': U.refLabel(f.referencia), 'Tributo': `${f.tributoCodigo || ''} - ${tribNome(f.tipo)}`,
        'NF': f.numero, 'Chave de acesso': f.chave || '', 'Emissão': U.brDate(f.dataEmissao), 'Remetente (CNPJ)': U.fmtCNPJ(f.cnpjRemetente), 'UF origem': f.ufRemetente || '',
        'Item': f.descricao || '(NF inteira)', 'NCM': U.fmtNCM(f.ncm), 'CEST': U.fmtCEST(f.cest), 'GTIN': f.gtin || '',
        'Valor da mercadoria (R$)': f.valorItem, 'ICMS cobrado (R$)': f.icmsCobrado, 'Valor a revisar (R$)': f.valorRevisar, 'Valor devido estimado (R$)': f.valorDevido === null ? '' : f.valorDevido,
        'Achado': f.regra, 'Categoria': f.categoria, 'Força': L.FORCAS[f.forca].nome, 'Ação sugerida': f.acao, 'Resumo': f.resumo,
        'Base legal': L.citacoes(f.baseLegal).join('; '), 'Fundamentação': f.fundamentacao, 'Documentos necessários': (f.documentos || []).join('; '),
        'Status': L.STATUS[f.status] || f.status, 'Protocolo': f.protocolo || '', 'Data do pedido': U.brDate(f.dataPedido), 'Observações': f.obs || ''
      };
    });
    const ws = X.utils.json_to_sheet(linhas.length ? linhas : [{ 'Aviso': 'Nenhum achado no filtro atual.' }]);
    ws['!cols'] = [28, 20, 12, 10, 30, 10, 46, 11, 20, 8, 44, 11, 11, 15, 14, 14, 14, 14, 32, 14, 10, 28, 50, 60, 90, 50, 14, 14, 12, 30].map(w => ({ wch: w }));
    setMoneyFormat(ws, [14, 15, 16, 17]);
    ws['!autofilter'] = { ref: ws['!ref'] };
    X.utils.book_append_sheet(wb, ws, 'Itens para revisão');

    const cons = consolidar(model, findings.filter(f => !['descartado', 'indeferido'].includes(f.status)));
    const resumo = cons.map(x => {
      const c = model.companies.get(x.ch.companyId);
      return {
        'Empresa': nomeEmpresa(c), 'Referência': U.refLabel(x.ch.referencia), 'Tributo': `${x.ch.tributoCodigo} - ${tribNome(x.ch.tipo)}`,
        'NF': x.ch.numero, 'Emissão': U.brDate(x.ch.dataEmissao), 'Remetente (CNPJ)': U.fmtCNPJ(x.ch.cnpjRemetente), 'UF': x.ch.ufRemetente,
        'Valor da NF (R$)': x.ch.valorNF, 'ICMS cobrado (R$)': x.ch.valorICMS, 'Valor a revisar (R$)': x.total,
        'Pedido': x.integral ? 'Desvincular a NF da cobrança' : 'Revisão parcial (itens)', 'Achados': U.uniq(x.findings.map(f => f.regra)).join('; ')
      };
    });
    const ws2 = X.utils.json_to_sheet(resumo.length ? resumo : [{ 'Aviso': 'Nenhum valor a revisar no filtro atual.' }]);
    ws2['!cols'] = [28, 10, 34, 10, 11, 20, 6, 16, 16, 16, 30, 60].map(w => ({ wch: w }));
    setMoneyFormat(ws2, [7, 8, 9]);
    X.utils.book_append_sheet(wb, ws2, 'Resumo por NF');

    const usadas = U.uniq(findings.flatMap(f => f.baseLegal || []));
    const ws3 = X.utils.json_to_sheet(usadas.map(id => ({ 'Norma': L.NORMAS[id] ? L.NORMAS[id].cit : id, 'Conteúdo': L.NORMAS[id] ? L.NORMAS[id].texto : '', 'Link': L.NORMAS[id] ? L.NORMAS[id].url : '' })));
    ws3['!cols'] = [{ wch: 48 }, { wch: 120 }, { wch: 60 }];
    X.utils.book_append_sheet(wb, ws3, 'Base legal');
    X.writeFile(wb, nomeArquivo || `revisao-icms-st-${U.today()}.xlsx`);
  }

  /* ---------------- Requerimento ---------------- */
  const CSS_DOC = `
    body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.45;color:#111;margin:28px}
    h1{font-size:13pt;text-align:center;margin:0 0 4px} h2{font-size:11.5pt;margin:18px 0 6px;text-transform:uppercase}
    h3{font-size:11pt;margin:12px 0 4px} p{margin:0 0 8px;text-align:justify}
    .center{text-align:center} .small{font-size:9.5pt;color:#444} .right{text-align:right}
    table{border-collapse:collapse;width:100%;margin:6px 0 12px;font-size:9.5pt}
    th,td{border:1px solid #888;padding:4px 6px;vertical-align:top} th{background:#e9eef3;text-align:left}
    td.num,th.num{text-align:right;white-space:nowrap}
    .ass{margin-top:44px;text-align:center} .ass .linha{border-top:1px solid #333;width:320px;margin:0 auto 4px}
    .anexo p{font-size:10pt} @media print{body{margin:0}}`;

  function requerimentoHTML(model, opts) {
    const c = model.companies.get(opts.companyId) || {};
    const fs = opts.findings.filter(f => f.valorRevisar > 0 || f.integral);
    const cons = consolidar(model, fs);
    // valores a excluir iguais aos do pedido no e-Fazenda (item que vira DIFAL/Equalização sai inteiro da ST)
    const ped = pedidoEFazenda(model, fs, opts.daems || {});
    const excl = new Map(), linhasPed = [];
    ped.forEach(g => {
      g.desvincular.forEach(n => { excl.set(n.chargeId, n.revisar); linhasPed.push({ numero: n.numero, item: '(NF inteira)', ncm: '', cest: '', icms: n.icmsNF, excluir: n.revisar, motivo: n.descricaoTexto || n.descricao }); });
      g.alterar.forEach(n => { excl.set(n.chargeId, n.revisar); n.itens.forEach(i => { const it = model.itemsById.get(i.itemId) || {}; linhasPed.push({ numero: n.numero, item: i.descricaoItem, ncm: i.ncm, cest: it.cest || '', icms: i.icms, excluir: i.revisar, motivo: i.descricaoTexto || i.descricao }); }); });
    });
    const totalRev = U.round2(U.sum([...excl.values()]));
    const charges = model.charges.filter(ch => ch.companyId === opts.companyId && ch.referencia === opts.referencia && ch.tipo === opts.tipo);
    const totalCobrado = U.round2(U.sum(charges, ch => ch.valorICMS));
    const cod = (charges[0] && charges[0].tributoCodigo) || (opts.tipo === 'ST' ? '333' : '349');
    const trib = `${tribNome(opts.tipo)} (tributo ${cod})`;
    const ref = U.refLabel(opts.referencia);
    const end = [c.logradouro, c.numero, c.complemento, c.bairro].filter(Boolean).join(', ');
    const cnaes = [c.cnaePrincipal].concat(c.cnaesSecundarios || []).filter(Boolean);
    const sig = Object.assign({ nome: '', cargo: '' }, c.signatario || {}, opts.signatario || {});
    const local = (c.municipio ? c.municipio.replace(/\b(\w)(\w*)/g, (m, a, b) => a + b.toLowerCase()) : 'Campo Grande') + '/MS';
    const integrais = cons.filter(x => x.integral), parciais = cons.filter(x => !x.integral);
    const regras = U.uniq(fs.map(f => f.ruleId));
    const docs = U.uniq(fs.flatMap(f => f.documentos || []));
    const e = U.esc;

    const tabNF = cons.map(x => `<tr><td>${e(x.ch.numero)}</td><td>${e(U.brDate(x.ch.dataEmissao))}</td><td>${e(U.fmtCNPJ(x.ch.cnpjRemetente))}/${e(x.ch.ufRemetente || '')}</td><td class="num">${U.brl(x.ch.valorICMS)}</td><td class="num">${U.brl(excl.has(x.ch.id) ? excl.get(x.ch.id) : x.total)}</td><td>${x.integral ? 'Desvincular a NF' : 'Revisão parcial (itens)'}</td></tr>`).join('');
    const tabItens = linhasPed.sort((a, b) => (+a.numero - +b.numero) || (b.excluir - a.excluir)).map(l => `<tr><td>${e(l.numero)}</td><td>${e(l.item)}</td><td>${e(U.fmtNCM(l.ncm))}${l.cest ? '<br>' + e(U.fmtCEST(l.cest)) : ''}</td><td class="num">${U.brl(l.icms)}</td><td class="num">${U.brl(l.excluir)}</td><td>${e(l.motivo)}</td></tr>`).join('');
    const direito = regras.map((rid, i) => {
      const R = L.REGRAS[rid];
      const its = fs.filter(f => f.ruleId === rid);
      const lista = its.slice(0, 12).map(f => `NF ${e(f.numero)}${f.descricao ? ' — ' + e(f.descricao) : ''} (${U.brl(f.valorRevisar)})`).join('; ');
      return `<h3>2.${i + 1}. ${e(R.nome)}</h3><p>${e(R.direito)}</p><p class="small">Ocorrências: ${lista}${its.length > 12 ? `; e mais ${its.length - 12}` : ''}.</p>`;
    }).join('');
    // o que continua devido (DIFAL / Equalização) nos itens revisados e os DAEMS emitidos
    const D = global.RST_DAEMS;
    const dev = D && opts.settings ? D.apurar(model, fs, opts.settings, opts.daems || {}) : [];
    const secDev = dev.length ? `<h3>1.2. Valores que continuam devidos e seu recolhimento</h3>
      <p>Sobre os itens revisados permanece devido o imposto abaixo, ${dev.every(g => g.ok) ? 'que será recolhido nos DAEMS indicados' : 'que será recolhido em DAEMS próprio'}. A memória de cálculo, item a item, segue anexa.</p>
      <table><thead><tr><th>Imposto</th><th class="num">Itens</th><th class="num">Valor devido</th><th>Nº do DAEMS</th><th class="num">Valor do DAEMS</th><th>Fundamento</th></tr></thead><tbody>
      ${dev.map(g => `<tr><td>${e(D.TIPOS[g.tipo].nome)}</td><td class="num">${g.linhas.length}</td><td class="num">${U.brl(g.total)}</td><td>${e(g.daems.numero || '(a informar)')}</td><td class="num">${g.daems.valor !== '' ? U.brl(+g.daems.valor) : ''}</td><td class="small">${e(D.TIPOS[g.tipo].base)}</td></tr>`).join('')}</tbody></table>` : '';
    const anexoDev = dev.length ? `<div class="anexo"><h2>Anexo — Memória de cálculo do DIFAL e da Equalização</h2>${dev.map(g => `<h3>${e(D.TIPOS[g.tipo].nome)}${g.daems.numero ? ` — DAEMS nº ${e(g.daems.numero)}` : ''}</h3>
      <table><thead><tr><th>NF</th><th>Item</th><th class="num">Valor da operação</th><th class="num">Alíq. inter.</th><th class="num">Alíq. interna</th><th class="num">ICMS origem</th><th class="num">Base de cálculo</th><th class="num">Devido</th></tr></thead><tbody>
      ${g.linhas.map(l => `<tr><td>${e(l.numero)}</td><td>${e(l.descricao)}</td><td class="num">${U.brl(l.valorOperacao)}</td><td class="num">${U.fmt(l.aliqInter, 2)}%</td><td class="num">${U.fmt(l.aliqIntra, 2)}%</td><td class="num">${l.icmsOrigem !== null ? U.brl(l.icmsOrigem) : '—'}</td><td class="num">${U.brl(l.bc)}</td><td class="num">${U.brl(l.devido)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><th colspan="7">Total</th><th class="num">${U.brl(g.total)}</th></tr></tfoot></table>`).join('')}</div>` : '';
    const anexo = fs.map((f, i) => `<p><b>${i + 1}. NF ${e(f.numero)}${f.descricao ? ' — ' + e(f.descricao) : ''}</b> · ${e(f.regra)} · a revisar ${U.brl(f.valorRevisar)}<br>${e(f.fundamentacao)}<br><span class="small">Base legal: ${e(L.citacoes(f.baseLegal).join('; '))}</span></p>`).join('');

    const body = `
      <p class="small right">${e(local)}, ${e(dataExtenso(opts.data || U.today()))}</p>
      <p><b>À Secretaria de Estado de Fazenda de Mato Grosso do Sul — SEFAZ/MS</b><br>Coordenadoria de Fiscalização do ICMS do Comércio, Indústria e Serviços — COFICS</p>
      <h1>PEDIDO DE REVISÃO DA APURAÇÃO DA COBRANÇA DO ${e(trib.toUpperCase())}</h1>
      <p class="center small">Referência ${e(ref)} · Resolução SEFAZ nº 3.033/2019</p>
      <p><b>${e(c.razaoSocial || '')}</b>, optante pelo Simples Nacional, inscrita no CNPJ sob o nº ${e(U.fmtCNPJ(c.cnpj || ''))}${c.ie ? ` e na Inscrição Estadual nº ${e(c.ie)}` : ''}${end ? `, estabelecida em ${e(end)}, ${e(c.municipio || '')}/${e(c.uf || 'MS')}` : ''}${cnaes.length ? `, com atividade principal ${e(cnaes[0].codigo)} — ${e(cnaes[0].descricao)}${cnaes.length > 1 ? ` e atividades secundárias ${e(cnaes.slice(1).map(x => x.codigo + ' — ' + x.descricao).join('; '))}` : ''}` : ''}, vem, respeitosamente, com fundamento na Resolução SEFAZ nº 3.033/2019, requerer a <b>revisão da apuração da cobrança do ${e(trib)}</b> da referência <b>${e(ref)}</b>, pelos fatos e fundamentos a seguir expostos.</p>
      <h2>1. Dos fatos</h2>
      <p>A SEFAZ/MS apurou, na referência ${e(ref)}, o total de ${U.brl(totalCobrado)} a título de ${e(trib)}, relativo a ${charges.length} nota(s) fiscal(is), conforme o Relatório de Prévia com Cálculos ICMS. Da conferência das memórias de cálculo, item a item, foram identificadas as inconsistências abaixo, que somam <b>${U.brl(totalRev)}</b> cobrados indevidamente ou a maior.</p>
      <table><thead><tr><th>NF</th><th>Emissão</th><th>Remetente / UF</th><th class="num">ICMS cobrado</th><th class="num">A excluir</th><th>Pedido</th></tr></thead><tbody>${tabNF}</tbody>
      <tfoot><tr><th colspan="3">Total</th><th class="num">${U.brl(U.sum(cons, x => x.ch.valorICMS))}</th><th class="num">${U.brl(totalRev)}</th><th></th></tr></tfoot></table>
      <h3>1.1. Detalhamento por item</h3>
      <table><thead><tr><th>NF</th><th>Item</th><th>NCM / CEST</th><th class="num">ICMS cobrado</th><th class="num">A excluir</th><th>Motivo</th></tr></thead><tbody>${tabItens}</tbody></table>
      ${secDev}
      <h2>2. Do direito</h2>${direito}
      <h2>3. Do pedido</h2>
      <p>Diante do exposto, requer:</p>
      <p>a) ${integrais.length ? `a desvinculação, da cobrança do ${e(trib)} da referência ${e(ref)}, das NF ${e(integrais.map(x => x.ch.numero).join(', '))}` : ''}${integrais.length && parciais.length ? '; e ' : ''}${parciais.length ? `a revisão parcial das NF ${e(parciais.map(x => x.ch.numero).join(', '))}, com a exclusão dos itens e valores relacionados no item 1.1` : ''}, reduzindo-se a exigência em ${U.brl(totalRev)};</p>
      <p>b) caso algum valor já tenha sido recolhido, a restituição do indébito, devidamente atualizado (CTN, art. 165, I; Resolução SEFAZ nº 3.426/2025);</p>
      ${dev.length ? `<p>c) o reconhecimento de que o imposto que permanece devido sobre os itens revisados (${e(dev.map(g => `${D.TIPOS[g.tipo].curto} de ${U.brl(g.total)}`).join(' e '))}) ${dev.every(g => g.ok) ? `será recolhido no(s) DAEMS nº ${e(dev.map(g => g.daems.numero).join(', '))}` : 'será recolhido em DAEMS próprio'}, conforme memória de cálculo anexa;</p>` : ''}
      <p>${dev.length ? 'd' : 'c'}) a juntada dos documentos anexos e, se necessário, a intimação para apresentação de documentos complementares (Resolução SEFAZ nº 3.033/2019, art. 1º, § 2º).</p>
      <h2>4. Documentos anexos</h2>
      <ul>${docs.map(d => `<li>${e(d)}</li>`).join('')}<li>Relatório de Prévia com Cálculos ICMS da referência ${e(ref)} e respectivas memórias de cálculo.</li></ul>
      <p>Termos em que pede deferimento.</p>
      <div class="ass"><div class="linha"></div>${e(sig.nome || 'Representante legal / contador responsável')}<br>${e(sig.cargo || '')}<br>${e(c.razaoSocial || '')} — CNPJ ${e(U.fmtCNPJ(c.cnpj || ''))}</div>
      <div class="anexo"><h2>Anexo — Fundamentação por item</h2>${anexo}</div>${anexoDev}`;
    return { html: wrapDoc(`Pedido de revisão — ${c.razaoSocial || ''} — ${ref}`, body), totalRev, totalCobrado, cons };
  }

  function wrapDoc(title, body) {
    return `<!doctype html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${U.esc(title)}</title><style>${CSS_DOC}</style></head><body>${body}</body></html>`;
  }

  function baixarWord(html, nome) { U.download(nome, new Blob(['﻿', html], { type: 'application/msword' })); }

  function imprimirHTML(html) {
    const fr = document.createElement('iframe');
    fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.appendChild(fr);
    const d = fr.contentWindow.document;
    d.open(); d.write(html); d.close();
    setTimeout(() => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { /* ignore */ } setTimeout(() => fr.remove(), 2000); }, 350);
  }

  /* ---------------- Lista para o e-Fazenda ---------------- */
  function listaEFazenda(model, findings) {
    const cons = consolidar(model, findings.filter(f => !['descartado', 'indeferido'].includes(f.status)));
    const grupos = U.groupBy(cons, x => `${x.ch.companyId}|${x.ch.referencia}|${x.ch.tipo}`);
    const partes = Object.values(grupos).map(lista => {
      const ch0 = lista[0].ch;
      const c = model.companies.get(ch0.companyId) || {};
      const linhas = [];
      linhas.push(`${nomeEmpresa(c)} — IE ${c.ie || '—'} — Ref. ${U.refLabel(ch0.referencia)} — Tributo ${ch0.tributoCodigo} (${tribNome(ch0.tipo)})`);
      const integ = lista.filter(x => x.integral), parc = lista.filter(x => !x.integral);
      if (integ.length) {
        linhas.push('NFs a desvincular integralmente:');
        integ.forEach(x => linhas.push(`  • NF ${x.ch.numero} | ${U.fmtCNPJ(x.ch.cnpjRemetente)}/${x.ch.ufRemetente || ''} | emissão ${U.brDate(x.ch.dataEmissao)} | ICMS cobrado ${U.brl(x.ch.valorICMS)}`));
      }
      if (parc.length) {
        linhas.push('NFs com revisão parcial (itens):');
        parc.forEach(x => linhas.push(`  • NF ${x.ch.numero} | cobrado ${U.brl(x.ch.valorICMS)} | a revisar ${U.brl(x.total)} | ${U.uniq(x.findings.map(f => f.regra)).join('; ')}`));
      }
      linhas.push(`Total a revisar: ${U.brl(U.sum(lista, x => x.total))}`);
      return linhas.join('\n');
    });
    if (!partes.length) return 'Nenhum valor a revisar no filtro atual.';
    partes.push('Lembretes (Res. SEFAZ nº 3.033/2019): 1 pedido por mês de referência e por tributo (art. 1º, § 1º, II); sem efeito suspensivo (art. 1º, § 1º, III); feito até o vencimento, as NFs ficam desvinculadas até a decisão (art. 2º); decisão em até 15 dias úteis (art. 3º); novos pedidos pelo e-SAP (art. 4º).');
    return partes.join('\n\n');
  }

  /* ---------------- Pedido no e-Fazenda (Informações Fiscais → Revisão de NF), no formato da tela ----------------
   * Abas "Notas a Desvincular" (NF inteira) e "Notas a Alterar" (item a item), motivo da lista fixa do portal e
   * os campos do quadro "Confirmação de Dados": Descrição (até 99 caracteres) e Justificativa (até 199). */
  const LIM_DESC = 99, LIM_JUST = 199;
  const MOTIVOS = {
    ST_REMETENTE: 'Substituição Tributária - Remetente Inscrito como Substituto Tributário',
    DIFAL: 'Diferencial de Alíquota à vista da operação',
    ISENTO: 'Isento / Não Tributado',
    INSCRICAO: 'Inscrição Divergente',
    TERCEIROS: 'Remessa por Conta de Terceiros',
    TVF: 'TVF / TA',
    EXPORTACAO: 'Mercadoria destinada a Exportação',
    GNRE: 'Tributo já recolhido por GNRE',
    ERRO: 'Erro no cálculo do Tributo',
    OUTROS: 'Outros'
  };
  const MOTIVO_DA_REGRA = {
    NF_DEST: 'INSCRICAO', ST_RETIDO: 'ST_REMETENTE', EQ_ME: 'ISENTO', EQ_MEI: 'ISENTO', EQ_ME_VERIF: 'ISENTO',
    ST_CALCULO: 'ERRO', ST_CREDITO: 'ERRO', ST_MVA_TAB: 'ERRO', ST_MVA_DIV: 'ERRO', ST_DESPESAS: 'ERRO', EQ_PERC: 'ERRO', EQ_CALCULO: 'ERRO', DUP_BASES: 'ERRO'
  };
  /** Vai para o pedido do e-Fazenda: achado ativo, com valor a revisar e — se for ponto a conferir ("Atenção") — conferido e
   *  marcado "Incluir no pedido". O pedido leva só argumentos que se sustentam; o resto fica listado à parte. */
  const entraNoPedido = f => f.valorRevisar > 0 && !['descartado', 'indeferido'].includes(f.status) && (f.forca !== 'atencao' || f.status === 'pedir');
  /** Corta no limite do campo, numa palavra inteira. */
  function cortar(s, n) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (s.length <= n) return s;
    const c = s.slice(0, n);
    const i = c.lastIndexOf(' ');
    return (i > n * 0.6 ? c.slice(0, i) : c).replace(/[\s,;:–-]+$/, '');
  }
  const semPontoFinal = s => String(s || '').trim().replace(/[.;]+$/, '');
  /** Texto só com letras sem acento, números e espaços (campo Descrição do e-Fazenda). */
  const semEspeciais = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const pc = v => `${U.fmt(v, 2).replace(/,00$/, '')}%`;
  // espaço da Justificativa para os textos dos achados: menor quando o pedido acrescenta o recolhimento do ICMS-ST correto
  let limTextos = LIM_JUST - 1;
  /** Sem parêntese aberto no fim (corte no meio de uma citação). */
  const semParenteseAberto = s => { const i = s.lastIndexOf('('); return i > s.lastIndexOf(')') ? s.slice(0, i).replace(/[\s,;:–-]+$/, '') : s; };
  /** O primeiro texto que cabe na Justificativa, do mais completo ao mais curto (o último é cortado, se preciso). */
  const caber = (...op) => op.find(t => t && t.length <= limTextos) || semParenteseAberto(cortar(op[op.length - 1], limTextos));
  const ordemItem = n => String(n).split('.').map(Number);
  /** Itens do Subanexo I agrupados em sequência: "31.0 a 31.2, 62.0 a 62.3 e 64.0". */
  function faixaItens(nums) {
    const g = [];
    U.uniq(nums.map(String)).sort((a, b) => { const x = ordemItem(a), y = ordemItem(b); return x[0] - y[0] || (x[1] || 0) - (y[1] || 0); }).forEach(n => {
      const [k, d] = ordemItem(n), u = g[g.length - 1];
      if (u && u.k === k && d === u.d + 1) { u.fim = n; u.d = d; } else g.push({ k, d, ini: n, fim: n });
    });
    const partes = g.map(x => x.ini === x.fim ? x.ini : `${x.ini} a ${x.fim}`);
    return partes.length > 1 ? `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}` : (partes[0] || '');
  }
  // com o nº do DAEMS (dae), o texto informa o recolhimento do que continua devido
  const recolhe = (nome, fem, v, dae) => `; ${fem ? 'a' : 'o'} ${nome} de ${U.brl(v)} será ${fem ? 'recolhida' : 'recolhido'} ${dae ? `no DAEMS ${dae}` : 'em DAEMS próprio'}`;
  const destDe = (f, it) => (it && it.dest && it.dest.valor) || (/degust|brinde|amostra/i.test(f.resumo) ? 'degustacao' : /ativo/i.test(f.resumo) ? 'ativo' : 'uso_consumo');
  const situacaoDe = f => { const r = String(f.resumo || ''); return /devolvida/i.test(r) ? 'devolvida' : /cancelada/i.test(r) ? 'cancelada' : /não realizada/i.test(r) ? 'nao_realizada' : /desconhecida/i.test(r) ? 'desconhecida' : ''; };
  const achar = (s, re) => (String(s || '').match(re) || [])[1] || '';

  /** Descrição (até 99 caracteres; o e-Fazenda só aceita letras sem acento, números e espaços): o motivo em poucas palavras. */
  const DESCR = {
    DUP_ST_EQ: () => 'Item sujeito à ST cobrado também na Equalização',
    DUP_BASES: () => 'Bases de cálculo somadas acima do valor da NF',
    DUP_PERIODO: f => { const m = String(f.resumo || '').match(/referência (\d{2})\/(\d{4})/); return m ? `NF já cobrada na referência de ${MESES[+m[1] - 1]} de ${m[2]}` : 'NF já cobrada em outra referência'; },
    DUP_ITEM: () => 'Item repetido na memória de cálculo',
    ST_RETIDO: f => f.tipo === 'EQ' ? 'ICMS ST retido na NF não cabe Equalização' : 'ICMS ST já retido pelo remetente na NF',
    NF_DEST: () => 'NF emitida para outro destinatário',
    NF_SITUACAO: f => ({ devolvida: 'NF devolvida integralmente', cancelada: 'NF cancelada pelo emitente', nao_realizada: 'Operação não realizada mercadoria não recebida', desconhecida: 'Operação desconhecida pelo destinatário' })[situacaoDe(f)] || 'Operação não realizada',
    ST_CALCULO: () => 'Erro no cálculo do ICMS ST do item',
    ST_CREDITO: () => 'Crédito da operação própria deduzido a menor',
    ST_MVA_TAB: () => 'MVA aplicada acima da prevista no Subanexo I',
    ST_MVA_DIV: () => 'MVA diferente da aplicada ao mesmo produto',
    ST_SEM_CEST: () => 'Produto sem CEST e fora das descrições do Subanexo I',
    ST_FORA_TAB: f => `NCM ${U.digits(f.ncm)} fora da relação de ST do Subanexo I`,
    ST_USO: (f, it) => ({ degustacao: 'Brinde ou degustação sem revenda', ativo: 'Bem do ativo imobilizado sem revenda' })[destDe(f, it)] || 'Mercadoria para uso e consumo sem revenda',
    // insumo de estabelecimento com fabricação: mesma descrição do pedido homologado ("Insumo para fabricacao confeitaria")
    ST_INSUMO: f => f.cnaeInd ? (/^1091/.test(U.digits(f.cnaeInd)) ? 'Insumo para fabricação confeitaria' : 'Insumo para fabricação própria') : 'Insumo no preparo de alimentos sem revenda',
    ST_DESPESAS: () => 'Despesas sem relação com a operação na base ST',
    EQ_PERC: () => 'Percentual da Equalização acima do devido',
    EQ_CALCULO: () => 'Erro no cálculo da Equalização do item',
    EQ_ME: () => 'ME isenta da Equalização Decreto 16177 de 2023',
    EQ_ME_VERIF: () => 'ME isenta da Equalização Decreto 16177 de 2023',
    EQ_MEI: () => 'MEI dispensado da Equalização'
  };
  /** Descrição de um ou dois motivos (o de maior valor primeiro), sem "e mais…": se os dois não cabem, fica o principal. */
  function descricaoDe(ord, itemDe) {
    const ds = U.uniq(ord.map(f => DESCR[f.ruleId] ? DESCR[f.ruleId](f, itemDe(f)) : semPontoFinal(f.regra)));
    const minusc = s => /^[A-Z]{2,}\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
    const dois = ds.length > 1 ? `${ds[0]} e ${minusc(ds[1])}` : ds[0];
    const texto = semEspeciais(dois).length <= LIM_DESC ? dois : ds[0];
    return { texto, campo: cortar(semEspeciais(texto), LIM_DESC) };
  }

  /** Justificativa (até 199 caracteres), escrita para quem analisa o pedido: o fato, com os números do item, e a norma. */
  const CURTO = {
    ST_USO: (f, c) => {
      const dest = { degustacao: 'brinde/degustação', ativo: 'o ativo imobilizado' }[destDe(f, c.it)] || 'uso e consumo';
      const t = `Mercadoria para ${dest}, não revendida: sem a saída presumida, não cabe ST com MVA`;
      if (f.valorDevido === 0) return caber(`${t}, e a empresa é isenta do DIFAL (CF, art. 150, § 7º; Dec. nº 16.177/2023, art. 1º, II)`, `${t}, e a empresa é isenta do DIFAL (Dec. nº 16.177/2023, art. 1º, II)`);
      const dev = f.valorDevido ? recolhe('DIFAL', false, f.valorDevido, c.dae) : '';
      return caber(`${t}, só o DIFAL (CF, art. 150, § 7º; Conv. ICMS 142/2018, cl. 12ª)${dev}`, `${t}, só o DIFAL (Conv. ICMS 142/2018, cl. 12ª)${dev}`, `${t}, só o DIFAL${dev}`);
    },
    ST_INSUMO: (f, c) => {
      const dev = f.valorDevido ? recolhe('Equalização', true, f.valorDevido, c.dae) : '';
      if (f.cnaeInd) {
        // redação de pedido homologado pela SEFAZ/MS (insumo de confeitaria, CNAE 10.91-1-02, ref. 09/2026)
        if (!dev) {
          const longo = `Mercadoria destinada a insumo no processo de fabricação própria (CNAE ${f.cnaeInd}) conforme a Cláusula 9ª, I e III, do Convênio ICMS 142/2018 e o Art. 57, I, da Lei Estadual nº 1.810/1997`;
          if (longo.length <= limTextos) return longo;
        }
        const t = `Insumo na fabricação própria (CNAE ${f.cnaeInd}), não revendido`;
        return caber(`${t} (Conv. ICMS 142/2018, cl. 9ª; Lei 1.810/97, art. 57, I)${dev}`, `${t} (Conv. ICMS 142/2018, cl. 9ª)${dev}`, `${t}${dev}`);
      }
      const t = 'Insumo no preparo dos alimentos vendidos, não revendido: não cabe ST com MVA';
      if (f.valorDevido === 0) return caber(`${t}, e a empresa é isenta da Equalização (CF, art. 150, § 7º; Dec. nº 16.177/2023, art. 1º, III)`, `${t}, e a empresa é isenta da Equalização (Dec. nº 16.177/2023, art. 1º, III)`);
      return caber(`${t}, só a Equalização (CF, art. 150, § 7º; Dec. 15.055/2018, art. 3º)${dev}`, `${t}, só a Equalização (Dec. 15.055/2018, art. 3º)${dev}`, `${t}${dev}`);
    },
    // só entra no pedido quando o produto não se encaixa em item da relação (ou o usuário conferiu): lista os itens do NCM
    ST_SEM_CEST: (f, c) => {
      const lei = '(Conv. ICMS 142/2018, cl. 7ª)';
      const cands = (c.it && c.it.oficial && c.it.oficial.cands) || [];
      if (!cands.length) return caber(`NF sem CEST, e o produto não corresponde a item do Subanexo I do Anexo III do RICMS/MS: a ST exige NCM e descrição da relação ${lei}`);
      const ncm = U.fmtNCM(f.ncm);
      const lista = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}` : a[0];
      const minusc = s => /^[A-ZÀ-Ý]{2,}\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
      // o mais forte: o que a relação traz para a NCM, quando as descrições são curtas ("reservatórios de óleo e mamadeiras")
      const descs = U.uniq(cands.map(e => minusc(semPontoFinal(String(e.desc || '').replace(/\s+/g, ' ')))));
      // itens de um segmento só: "31.0 a 31.2 e 62.0"; de vários, pelo CEST (o número do item se repete entre segmentos)
      const segs = U.uniq(cands.map(e => e.seg || U.digits(e.cest).slice(0, 2)));
      const aos = cands.length === 1 ? 'ao item' : 'aos itens';
      const refs = segs.length === 1 ? `${aos} ${faixaItens(cands.map(e => e.item))}` : `${aos} de CEST ${lista(U.uniq(cands.map(e => U.fmtCEST(e.cest))))}`;
      const exige = `a ST exige NCM e descrição da relação ${lei}`;
      return caber(
        descs.length <= 4 ? `NF sem CEST, e na NCM ${ncm} o Subanexo I do RICMS/MS só relaciona ${lista(descs)}; o produto não se enquadra ${descs.length === 1 ? 'nessa descrição' : 'em nenhum deles'}: não sujeito à ST ${lei}` : '',
        `NF sem CEST, e o produto não corresponde ${refs} da NCM ${ncm} no Subanexo I do RICMS/MS: ${exige}`,
        `NF sem CEST, e o produto não corresponde aos itens da NCM ${ncm} no Subanexo I do RICMS/MS: ${exige}`,
        `NF sem CEST, e o produto não corresponde aos itens da NCM ${ncm} no Subanexo I do RICMS/MS ${lei}`);
    },
    ST_FORA_TAB: (f, c) => {
      const sub = c.model && c.model.subanexo;
      const cest = U.digits(f.cest) && !/^0+$/.test(U.digits(f.cest)) ? ` e CEST ${U.fmtCEST(f.cest)}` : '';
      const dev = f.valorDevido ? recolhe('Equalização', true, f.valorDevido, c.dae) : '';
      const t = `NCM ${U.fmtNCM(f.ncm)}${cest} fora do Subanexo I do Anexo III do RICMS/MS`;
      const dec = sub && sub.ultimoDecreto ? ` (com alterações até o ${sub.ultimoDecreto})` : '';
      return caber(`${t}${dec}: mercadoria não sujeita à ST (Conv. ICMS 142/2018, cl. 7ª)${dev}`, `${t}: mercadoria não sujeita à ST (Conv. ICMS 142/2018, cl. 7ª)${dev}`, `${t}: não sujeita à ST${dev}`);
    },
    ST_CALCULO: (f, c) => {
      const it = c.it || {};
      if (!(it.bcST > 0) || !(it.aliqIntra > 0)) return caber(`${semPontoFinal(f.resumo)} (LC 87/96, art. 8º, § 5º; Conv. ICMS 142/2018, cl. 13ª)`);
      const conta = `Base ST de ${U.brl(it.bcST)} × ${pc(it.aliqIntra)} = ${U.brl(U.round2(it.bcST * it.aliqIntra / 100))}, menos o crédito de ${U.brl(it.credito || 0)}`;
      const t = `${conta}: devido ${U.brl(it.icmsCalc)}; foram cobrados ${U.brl(it.icms)}`;
      // sem o "devido" (versão para quando o pedido acrescenta o ICMS-ST correto a recolher em DAEMS)
      const tc = `${conta}; foram cobrados ${U.brl(it.icms)}`;
      return caber(`${t} (LC 87/96, art. 8º, § 5º; Conv. ICMS 142/2018, cl. 13ª)`, `${t} (LC 87/96, art. 8º, § 5º)`, `${tc} (LC 87/96, art. 8º, § 5º)`, t, tc);
    },
    ST_CREDITO: (f, c) => {
      const it = c.it || {}, r = String(f.resumo || '');
      const cred = U.round2(it.credito || 0), esperado = U.round2(cred + f.valorRevisar);
      const aliq = achar(r, /alíquota de ([\d.,]+%) destacada/).replace(/,00(?=%)/, ''), uf = r.match(/remetente em ([A-Z]{2}) com destino a MS — ([\d.,]+%)/);
      const motivo = /XML/.test(r) ? 'destacado na NF-e' : aliq ? `pela alíquota de ${aliq} destacada na NF` : /importada/.test(r) ? 'a 4% de mercadoria importada' : uf ? `a ${uf[2].replace(/,00(?=%)/, '')} de ${uf[1]} para MS` : '';
      const t0 = cred > 0
        ? `Crédito da operação própria deduzido de ${U.brl(cred)}, mas o ICMS próprio é ${U.brl(esperado)}${motivo ? `, ${motivo}` : ''}`
        : `O ICMS da operação própria, de ${U.brl(esperado)}${motivo ? `, ${motivo},` : ','} não foi deduzido do ICMS-ST`;
      const t = cred > 0 ? `${t0}: a diferença deve ser deduzida` : t0;
      return caber(`${t} (CF, art. 155, § 2º, I; LC 87/96, art. 8º, § 5º)`, `${t} (LC 87/96, art. 8º, § 5º)`, `${t0} (LC 87/96, art. 8º, § 5º)`, t, t0);
    },
    ST_MVA_TAB: (f, c) => {
      const it = c.it || {}, ref = it.mvaRef || {};
      if (it.mvaAj === null || it.mvaAj === undefined || it.mvaTab === null || it.mvaTab === undefined) return caber(`${semPontoFinal(f.resumo)} (LC 87/96, art. 8º, § 4º)`);
      const onde = !ref.oficial ? 'prevista no RICMS/MS para a mercadoria'
        : ref.itens && ref.itens.length === 1 ? `do item ${ref.itens[0].item} (CEST ${U.fmtCEST(ref.itens[0].cest)}) do Subanexo I do RICMS/MS`
          : `do Subanexo I do RICMS/MS, a maior dos itens da NCM ${U.fmtNCM(f.ncm)}`;
      const mva = `MVA ajustada aplicada de ${pc(it.mvaAj)}, acima da de ${pc(it.mvaTab)}`;
      const lei = '(LC 87/96, art. 8º, § 4º)', dev = `; recalculado, o ICMS-ST devido é ${U.brl(f.valorDevido)}`;
      const curta = ref.oficial ? `${mva} do Subanexo I do RICMS/MS` : `${mva} ${onde}`;
      // as duas últimas, sem o "devido": para quando o pedido acrescenta o ICMS-ST correto a recolher em DAEMS
      return caber(`${mva} ${onde}${dev} ${lei}`, `${curta}${dev} ${lei}`, `${mva} ${onde}${dev}`, `${mva} ${onde} ${lei}`, `${curta} ${lei}`, curta);
    },
    ST_MVA_DIV: (f, c) => {
      const it = c.it || {}, min = achar(f.resumo, /× ([\d.,]+%)/).replace(/,00(?=%)/, '');
      const lei = '(LC 87/96, art. 8º, II, "c")';
      if (!min || it.mvaOrig === null || it.mvaOrig === undefined) return caber(`${semPontoFinal(f.resumo)} ${lei}`);
      const t0 = `MVA original de ${pc(it.mvaOrig)} neste item e de ${min} no mesmo produto em outras NFs`;
      const t = `${t0}: erro de parametrização; com a menor, o ICMS-ST devido é ${U.brl(f.valorDevido)}`;
      return caber(`${t} ${lei}`, t, `${t0}: erro de parametrização ${lei}`, `${t0} ${lei}`, t0);
    },
    ST_DESPESAS: (f, c) => {
      const it = c.it || {}, lei = '(LC 87/96, art. 8º, II, "b")';
      if (!(it.outros > 0 && it.valorTotal > 0)) return caber(`${semPontoFinal(f.resumo)} ${lei}`);
      const t0 = `Despesas acessórias de ${U.brl(it.outros)} (${U.fmt(it.outros / it.valorTotal * 100, 0)}% da mercadoria) somadas à base ST com MVA`;
      const t = `${t0}, sem ser frete, seguro ou encargo da mercadoria`;
      return caber(`${t} ${lei}`, `${t0} ${lei}`, t, t0);
    },
    ST_RETIDO: (f, c) => {
      const it = c.it || {};
      const v = it.xmlItem && it.xmlItem.vICMSST > 0 ? U.brl(it.xmlItem.vICMSST) : achar(f.resumo, /(R\$\s?[\d.,]*\d)/);
      return f.tipo === 'EQ'
        ? caber(`ICMS-ST de ${v} retido pelo remetente na própria NF-e (XML): a Equalização não se aplica a mercadoria sujeita à ST (Dec. 15.055/2018, art. 3º, § 1º, II, "a")`)
        : caber(`O remetente reteve o ICMS-ST de ${v} na própria NF-e (XML), como substituto tributário: nova cobrança do mesmo imposto é duplicidade (Conv. ICMS 142/2018, cl. 8ª e 18ª)`);
    },
    DUP_ST_EQ: (f, c) => {
      const st = c.it && c.it.dupST && c.model ? c.model.itemsById.get(c.it.dupST) : null;
      const ja = st ? `Item já cobrado no ICMS-ST (${U.brl(st.icms)}, ref. ${U.refLabel(st.referencia)})` : 'O mesmo item já foi cobrado no ICMS-ST';
      return caber(`${ja}: a Equalização não se aplica a mercadoria sujeita à ST (Dec. 15.055/2018, art. 3º, § 1º, II, "a"); cobrança em duplicidade`, `${ja}: a Equalização não se aplica a mercadoria sujeita à ST (Dec. 15.055/2018, art. 3º, § 1º, II, "a")`);
    },
    DUP_BASES: f => {
      const m = String(f.resumo || '').match(/= (R\$\s?[\d.,]*\d) > valor da NF (R\$\s?[\d.,]*\d)/);
      const t = m ? `As bases da ST e da Equalização somam ${m[1]}, acima do valor da NF (${m[2]}): há itens cobrados em duplicidade` : `${semPontoFinal(f.resumo)}: há itens cobrados em duplicidade`;
      return caber(`${t} (Dec. 15.055/2018, art. 3º, § 1º, II, "a"; LC 87/96, art. 8º)`, `${t} (Dec. 15.055/2018, art. 3º, § 1º, II, "a")`, t);
    },
    DUP_ITEM: f => {
      const n = achar(f.resumo, /aparece (\d+) vezes/), x = achar(f.resumo, /XML: (\d+)/);
      const t = `Linha idêntica lançada ${n || 'mais de uma'} ${n ? 'vezes' : 'vez'} na memória de cálculo${x ? `, mas o XML da NF-e só tem ${x} ${+x === 1 ? 'ocorrência' : 'ocorrências'}` : ''}: o mesmo item foi cobrado em duplicidade`;
      return caber(`${t} (CTN, art. 165, I)`, t);
    },
    DUP_PERIODO: f => {
      const m = String(f.resumo || '').match(/referência (\d{2}\/\d{4}) \((R\$\s?[\d.,]*\d)\)/);
      const t = m ? `NF já cobrada na referência ${m[1]} (${m[2]}): o mesmo fato gerador não pode ser exigido duas vezes` : `${semPontoFinal(f.resumo)}: o mesmo fato gerador não pode ser exigido duas vezes`;
      return caber(`${t} (CTN, art. 165, I; Res. SEFAZ nº 3.033/2019, art. 2º)`, `${t} (CTN, art. 165, I)`, t);
    },
    NF_DEST: f => {
      const cnpj = achar(f.resumo, /(\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})/);
      return caber(`NF-e emitida para outro destinatário${cnpj ? ` (CNPJ ${cnpj}, conforme o XML)` : ''}, vinculada por engano a esta inscrição (Res. SEFAZ nº 3.033/2019, arts. 1º e 2º)`);
    },
    NF_SITUACAO: f => ({
      devolvida: 'NF-e devolvida integralmente: sem a entrada definitiva da mercadoria, não ocorre o fato gerador da cobrança (LC 87/96, art. 12; CTN, art. 114)',
      cancelada: 'NF-e cancelada pelo emitente: a operação não ocorreu e não há fato gerador para a cobrança (LC 87/96, art. 12; CTN, art. 114)',
      nao_realizada: 'Operação não realizada: a mercadoria não foi recebida (evento na NF-e, Ajuste SINIEF 07/2005); sem fato gerador (LC 87/96, art. 12; CTN, art. 114)',
      desconhecida: 'Operação desconhecida pelo destinatário (evento na NF-e, Ajuste SINIEF 07/2005): não há fato gerador (LC 87/96, art. 12; CTN, art. 114)'
    })[situacaoDe(f)] || caber(`${semPontoFinal(f.resumo)} (LC 87/96, art. 12; CTN, art. 114)`),
    EQ_PERC: f => {
      const m = String(f.resumo || '').match(/Aplicado ([\d.,]+%); correto ([\d.,]+%) \(origem ([A-Z]{2})?(, importado)?\)/);
      if (!m) return caber(`${semPontoFinal(f.resumo)} (Dec. 15.055/2018, art. 5º)`);
      const sem00 = s => s.replace(/,00(?=%)/, '');
      const t = `Aplicado ${sem00(m[1])}, mas o percentual da Equalização é ${sem00(m[2])}: alíquota interna de MS menos a interestadual${m[4] ? ' de mercadoria importada' : m[3] ? ` de ${m[3]}` : ''}`;
      return caber(`${t} (Dec. 15.055/2018, art. 5º; Res. SF nº ${m[4] ? '13/2012' : '22/1989'})`, `${t} (Dec. 15.055/2018, art. 5º)`, t);
    },
    EQ_CALCULO: (f, c) => {
      const it = c.it || {};
      if (!(it.base > 0)) return caber(`${semPontoFinal(f.resumo)} (Dec. 15.055/2018, arts. 4º e 5º)`);
      const t = `Base de ${U.brl(it.base)} (mercadoria, frete, IPI e despesas, sem MVA) × ${pc(it.percentual)} = ${U.brl(it.icmsCalc)} devido; foram cobrados ${U.brl(it.icms)}`;
      return caber(`${t} (Dec. 15.055/2018, arts. 4º e 5º)`, t);
    },
    EQ_ME: f => {
      const r = String(f.resumo || '');
      const rb = achar(r, /receita bruta do ano anterior de (R\$\s?[\d.,]*\d)/), lim = achar(r, /\(limite (R\$\s?[\d.,]*\d)\)/) || 'R$ 360.000,00';
      const quem = /lista de benefici/i.test(r) ? 'Microempresa na lista de beneficiários da SEFAZ/MS' : rb ? `Microempresa com receita bruta de ${rb} no ano anterior (limite ${lim})` : 'Microempresa com receita bruta do ano anterior de até R$ 360.000,00';
      return caber(`${quem}: isenta do ICMS Equalização nas aquisições desde 01/05/2023 (Dec. nº 16.177/2023, art. 1º, III)`);
    },
    EQ_ME_VERIF: () => caber('Microempresa com receita bruta do ano anterior de até R$ 360.000,00: isenta do ICMS Equalização nas aquisições desde 01/05/2023 (Dec. nº 16.177/2023, art. 1º, III)'),
    EQ_MEI: () => caber('Contribuinte MEI: dispensado do ICMS Equalização Simples Nacional (Dec. nº 13.115/2011, art. 1º, II, red. Dec. nº 15.184/2019)')
  };
  /** Justificativa de um achado: o texto do tipo de achado ou, sem ele, o resumo e a norma principal. */
  function curto(f, ctx) {
    if (CURTO[f.ruleId]) return CURTO[f.ruleId](f, ctx);
    const cit = (global.RST_LEGAL.citacoes(f.baseLegal || [])[0] || '');
    return caber(`${semPontoFinal(f.resumo)}${cit ? ` (${cit})` : ''}`, semPontoFinal(f.resumo));
  }

  /** Motivo, Descrição e Justificativa de uma linha do pedido. `extra`: frase acrescentada no fim (o recolhimento do
   *  ICMS-ST correto), com espaço reservado — os textos dos achados escolhem a versão que cabe com ela, sem corte no meio. */
  function camposPedido(fs, valor, daems, model, extra) {
    const ord = fs.slice().sort((a, b) => b.valorRevisar - a.valorRevisar);
    const principal = ord[0];
    const motivoKey = MOTIVO_DA_REGRA[principal.ruleId] || 'OUTROS';
    const itemDe = f => (model && f.itemId ? model.itemsById.get(f.itemId) || null : null);
    // Descrição: o motivo em palavras (sem o valor, que a SEFAZ revisa) — no máximo dois, nunca "e mais…"
    const desc = descricaoDe(ord, itemDe);
    // junta achados inteiros enquanto couberem; só o primeiro pode ser cortado. O texto com o nº do DAEMS vem primeiro.
    const D = global.RST_DAEMS;
    const sufixo = extra ? `; ${extra}` : '';
    const lim = LIM_JUST - 1 - sufixo.length;
    let textos;
    limTextos = lim;
    try { textos = U.uniq(ord.map(f => curto(f, { it: itemDe(f), model, dae: D && daems ? D.numeroDo(daems, f) : '' }))); } finally { limTextos = LIM_JUST - 1; }
    textos.sort((a, b) => (/DAEMS/.test(b) ? 1 : 0) - (/DAEMS/.test(a) ? 1 : 0));
    let justificativa = '';
    textos.forEach((t, i) => {
      const prox = justificativa ? `${justificativa}; ${t}` : t;
      if (i === 0) justificativa = cortar(prox, lim);
      else if (prox.length <= lim) justificativa = prox;
    });
    justificativa = semPontoFinal(justificativa) + sufixo + '.';
    return { motivo: MOTIVOS[motivoKey], motivoKey, descricao: desc.campo, descricaoTexto: desc.texto, justificativa };
  }

  function pedidoEFazenda(model, findings, daems) {
    const ativos = findings.filter(f => f.valorRevisar > 0 && !['descartado', 'indeferido'].includes(f.status));
    const cons = consolidar(model, ativos);
    const grupos = U.groupBy(cons, x => `${x.ch.companyId}|${x.ch.referencia}|${x.ch.tipo}`);
    return Object.values(grupos).map(lista => {
      const ch0 = lista[0].ch;
      const c = model.companies.get(ch0.companyId) || {};
      const desvincular = [], alterar = [];
      lista.forEach(x => {
        const ch = x.ch, nf = model.nfsByKey.get(ch.nfKey);
        const base = { chargeId: ch.id, tipo: ch.tipo, numero: ch.numero, cnpj: ch.cnpjRemetente, razao: (nf && nf.remetenteNome) || '', uf: ch.ufRemetente || '', emissao: ch.dataEmissao, icmsNF: ch.valorICMS };
        const daNota = x.findings.filter(f => f.escopo === 'nota');
        if (daNota.some(f => f.integral)) { // motivo da nota inteira (devolução, cancelamento, outro destinatário, ME isenta…)
          const fsN = daNota.filter(f => f.integral);
          desvincular.push(Object.assign(base, { revisar: ch.valorICMS }, camposPedido(fsN.length ? fsN : x.findings, ch.valorICMS, daems, model)));
          return;
        }
        const porItem = U.groupBy(x.findings.filter(f => f.escopo === 'item'), f => f.itemId);
        const itens = Object.entries(porItem).map(([itemId, ifs]) => {
          const it = model.itemsById.get(itemId) || {};
          const icms = U.round2(it.icms || 0);
          const liquido = U.round2(Math.min(icms, U.sum(ifs, f => f.valorRevisar)));
          const D = global.RST_DAEMS;
          // DIFAL / Equalização: o ICMS-ST do item é todo indevido — exclui-se o item inteiro e o outro imposto vai em DAEMS próprio
          const subst = !!(D && ifs.some(f => D.REGRAS[f.ruleId]));
          // item que continua na ST, revisado em parte: com o DAEMS do ICMS-ST correto informado, exclui-se o item inteiro
          const residual = U.round2(icms - liquido);
          const dae = !subst && D && ch.tipo === 'ST' && residual > 0.005 ? D.numeroPor(daems, ch.companyId, ch.referencia, 'ST') : '';
          const excluir = subst || dae ? icms : liquido;
          const campos = camposPedido(ifs, excluir, daems, model, dae ? `o ICMS-ST correto de ${U.brl(residual)} será recolhido no DAEMS ${dae}` : '');
          return Object.assign({ itemId, ncm: it.ncm || '', descricaoItem: it.descricao || '', valorTotal: it.valorTotal || 0, icms, revisar: excluir, liquido, emGuia: subst || dae ? residual : 0 }, campos);
        }).sort((a, b) => b.revisar - a.revisar);
        // achado da nota sem item (ex.: bases acima do valor da NF): vai como linha da própria nota
        daNota.forEach(f => itens.push(Object.assign({ ncm: '', descricaoItem: '(nota inteira)', valorTotal: ch.valorNF || 0, icms: ch.valorICMS, revisar: f.valorRevisar, liquido: f.valorRevisar, emGuia: 0 }, camposPedido([f], f.valorRevisar, daems, model))));
        if (itens.length) alterar.push(Object.assign(base, { revisar: U.round2(Math.min(ch.valorICMS || Infinity, U.sum(itens, i => i.revisar))), itens }));
      });
      return {
        empresa: nomeEmpresa(c), ie: c.ie || '', cnpjEmpresa: c.cnpj || '', referencia: ch0.referencia, tipo: ch0.tipo, tributoCodigo: ch0.tributoCodigo,
        desvincular: desvincular.sort((a, b) => b.revisar - a.revisar), alterar: alterar.sort((a, b) => b.revisar - a.revisar),
        total: U.round2(U.sum(desvincular, n => n.revisar) + U.sum(alterar, n => n.revisar))
      };
    }).sort((a, b) => String(b.referencia).localeCompare(String(a.referencia)) || a.empresa.localeCompare(b.empresa));
  }

  /** Planilha do pedido: uma linha por NF a desvincular e por item a alterar, com os campos da tela. */
  function exportarPedidoEFazenda(grupos) {
    const X = global.XLSX;
    const linhas = [];
    grupos.forEach(g => {
      const comum = { 'Empresa': g.empresa, 'IE': g.ie, 'Referência': U.refLabel(g.referencia), 'Tributo': `${g.tributoCodigo} - ${tribNome(g.tipo)}` };
      g.desvincular.forEach(n => linhas.push(Object.assign({}, comum, { 'Aba': 'Notas a Desvincular', 'NF': n.numero, 'CNPJ do remetente': U.fmtCNPJ(n.cnpj), 'Fornecedor': n.razao, 'NCM/SH': '', 'Descrição do item': '', 'Vlr total': '', 'Valor ICMS': n.icmsNF, 'A revisar': n.revisar, 'Motivo': n.motivo, 'Descrição (até 99)': n.descricao, 'Justificativa (até 199)': n.justificativa })));
      g.alterar.forEach(n => n.itens.forEach(i => linhas.push(Object.assign({}, comum, { 'Aba': 'Notas a Alterar', 'NF': n.numero, 'CNPJ do remetente': U.fmtCNPJ(n.cnpj), 'Fornecedor': n.razao, 'NCM/SH': U.digits(i.ncm), 'Descrição do item': i.descricaoItem, 'Vlr total': i.valorTotal, 'Valor ICMS': i.icms, 'A revisar': i.revisar, 'Motivo': i.motivo, 'Descrição (até 99)': i.descricao, 'Justificativa (até 199)': i.justificativa }))));
    });
    const ws = X.utils.json_to_sheet(linhas.length ? linhas : [{ 'Aviso': 'Nada a revisar no filtro.' }]);
    ws['!cols'] = [26, 11, 9, 24, 20, 9, 19, 26, 10, 40, 11, 11, 11, 34, 60, 90].map(w => ({ wch: w }));
    setMoneyFormat(ws, [10, 11, 12]);
    if (linhas.length) ws['!autofilter'] = { ref: ws['!ref'] };
    const wb = X.utils.book_new();
    X.utils.book_append_sheet(wb, ws, 'Pedido e-Fazenda');
    X.writeFile(wb, `pedido-efazenda-${U.today()}.xlsx`);
    return linhas.length;
  }

  /* ---------------- Produtos com ST (PGDAS-D) ---------------- */
  function exportarProdutosST(model, companyId) {
    const X = global.XLSX;
    const contestIntegral = new Set(model.findings.filter(f => f.integral && f.tipo === 'ST' && f.escopo === 'item' && !['descartado', 'indeferido'].includes(f.status)).map(f => f.itemId));
    const itens = model.items.filter(i => i.tipo === 'ST' && (!companyId || i.companyId === companyId) && !contestIntegral.has(i.id));
    const grupos = U.groupBy(itens, i => `${i.companyId}|${U.digits(i.gtin).length >= 8 ? U.digits(i.gtin) : U.normKey(i.descricao)}`);
    const linhas = Object.values(grupos).map(g => {
      const c = model.companies.get(g[0].companyId);
      return {
        'Empresa': nomeEmpresa(c), 'GTIN': U.digits(g[0].gtin).length >= 8 ? g[0].gtin : '', 'Descrição': g[0].descricao, 'NCM': U.fmtNCM(g[0].ncm), 'CEST': U.fmtCEST(g[0].cest),
        'NFs': U.uniq(g.map(i => i.numero)).join(', '), 'Referências': U.uniq(g.map(i => U.refLabel(i.referencia))).join(', '),
        'ICMS-ST cobrado (R$)': U.round2(U.sum(g, i => i.icms)), 'Tratamento na venda': 'CSOSN 500 — ICMS-ST já recolhido; segregar a receita no PGDAS-D como "com substituição tributária" (LC 123/2006, art. 18, § 4º-A, I)'
      };
    }).sort((a, b) => a['Descrição'].localeCompare(b['Descrição']));
    const ws = X.utils.json_to_sheet(linhas.length ? linhas : [{ 'Aviso': 'Nenhum item de ST no filtro.' }]);
    ws['!cols'] = [28, 16, 52, 12, 11, 24, 16, 16, 90].map(w => ({ wch: w }));
    setMoneyFormat(ws, [7]);
    const wb = X.utils.book_new();
    X.utils.book_append_sheet(wb, ws, 'Produtos com ST');
    X.writeFile(wb, `produtos-com-icms-st-${U.today()}.xlsx`);
    return linhas.length;
  }

  /* ---------------- Relação de itens para o SOS Reforma ----------------
   * Modelo do SOS Reforma: uma aba ("Sheet1") com CNPJ | NCM | Descrição | GTIN | Código do Produto — um produto por linha. */
  const gtinValido = g => { const d = U.digits(g); return [8, 12, 13, 14].includes(d.length) && !/^0+$/.test(d) ? d : ''; };

  /** Produtos (sem repetição) dos itens de ST e Equalização no escopo; o XML da NF-e, quando houver, completa descrição, GTIN e código. */
  function produtosSOSReforma(model, companyId, referencia) {
    const itens = model.items.filter(i => (i.tipo === 'ST' || i.tipo === 'EQ') && i.companyId && (!companyId || i.companyId === companyId) && (!referencia || i.referencia === referencia));
    const prods = new Map();
    itens.forEach(i => {
      const x = i.xmlItem || null;
      const gtin = gtinValido(x && x.gtin) || gtinValido(i.gtin);
      const ncm = U.digits((x && x.ncm) || i.ncm);
      const desc = String((x && x.descricao) || i.descricao || '').replace(/\s+/g, ' ').trim();
      const cProd = x && x.cProd ? String(x.cProd).trim() : '';
      const id = gtin ? `G${gtin}` : cProd ? `P${U.digits(i.cnpjRemetente)}:${cProd}` : `D${U.normKey(desc).slice(0, 60)}|${ncm}`;
      const chave = `${i.companyId}|${id}`;
      let p = prods.get(chave);
      if (!p) { p = { companyId: i.companyId, id, ncm, desc, gtin, cProd, remetente: U.digits(i.cnpjRemetente), tipos: new Set(), nfs: new Set() }; prods.set(chave, p); }
      if (ncm.length > p.ncm.length) p.ncm = ncm;      // NCM completo prevalece sobre o cortado
      if (desc.length > p.desc.length) p.desc = desc;  // descrição completa prevalece sobre a abreviada
      if (!p.gtin && gtin) p.gtin = gtin;
      if (!p.cProd && cProd) p.cProd = cProd;
      p.tipos.add(i.tipo); p.nfs.add(i.numero);
    });
    const lista = [...prods.values()];
    // código do produto: o da NF-e (XML); repetido entre produtos diferentes, ganha o final do CNPJ do fornecedor;
    // sem XML, um código fixo gerado a partir do produto (o mesmo a cada exportação)
    const usos = U.groupBy(lista.filter(p => p.cProd), p => `${p.companyId}|${p.cProd}`);
    lista.forEach(p => {
      const naDescricao = (p.desc.match(/^(\d{3,7})\s*-\s*(?=\S)/) || [])[1]; // "3377 - Sacola…": código do fornecedor na descrição
      if (p.cProd) p.codigo = usos[`${p.companyId}|${p.cProd}`].length > 1 ? `${p.cProd}-${p.remetente.slice(4, 8)}` : p.cProd;
      else if (naDescricao) p.codigo = naDescricao;
      else p.codigo = 'R' + U.hashText(p.id).toUpperCase();
    });
    return lista.sort((a, b) => a.desc.localeCompare(b.desc, 'pt-BR'));
  }

  /** Gera uma planilha por empresa no modelo do SOS Reforma. Devolve o resumo por empresa. */
  function exportarSOSReforma(model, companyId, referencia) {
    const X = global.XLSX;
    const prods = produtosSOSReforma(model, companyId, referencia);
    const porEmpresa = U.groupBy(prods, p => p.companyId);
    const resumo = [];
    Object.entries(porEmpresa).forEach(([cid, lista]) => {
      const c = model.companies.get(cid);
      const cnpj = U.digits(c && c.cnpj);
      if (cnpj.length !== 14) { resumo.push({ empresa: nomeEmpresa(c), erro: 'sem CNPJ' }); return; }
      const aoa = [['CNPJ', 'NCM', 'Descrição', 'GTIN', 'Código do Produto']].concat(lista.map(p => [cnpj, p.ncm, p.desc, p.gtin, p.codigo]));
      const ws = X.utils.aoa_to_sheet(aoa); // tudo como texto: preserva zeros à esquerda (NCM, CNPJ, GTIN)
      ws['!cols'] = [16, 11, 70, 16, 18].map(w => ({ wch: w }));
      const wb = X.utils.book_new();
      X.utils.book_append_sheet(wb, ws, 'Sheet1');
      const nome = `SOS Reforma - ${nomeEmpresa(c).replace(/[\\/:*?"<>|]+/g, ' ').trim()}${referencia ? ' - ' + U.refLabel(referencia).replace('/', '-') : ''} - itens.xlsx`;
      X.writeFile(wb, nome);
      resumo.push({ empresa: nomeEmpresa(c), produtos: lista.length, semGtin: lista.filter(p => !p.gtin).length, ncmIncompleto: lista.filter(p => p.ncm.length !== 8).length, arquivo: nome });
    });
    return resumo;
  }

  /* ---------------- Lista de itens (com ou sem agrupamento) para conferência em outros portais ---------------- */
  function exportarItens(model, rows, agrupado, referencia) {
    const X = global.XLSX, L = global.RST_LEGAL;
    const linhas = rows.map(r => {
      const it = r.it, c = model.companies.get(it.companyId);
      const o = it.oficial && it.oficial.cands.length ? ((it.oficial.especificos && it.oficial.especificos.length) ? it.oficial.especificos : it.oficial.cands) : [];
      const st = it.tipo === 'ST';
      return {
        'Empresa': nomeEmpresa(c), 'Referência': U.refLabel(it.referencia), 'Tributo': st ? 'ICMS-ST (333)' : 'Equalização (349)',
        'NF': it.numero, 'Emissão': U.brDate((r.nf && r.nf.dataEmissao) || ''), 'CNPJ do remetente': U.fmtCNPJ(it.cnpjRemetente), 'UF': it.ufRemetente || '',
        'Descrição': it.descricao, 'NCM': U.fmtNCM(it.ncm), 'CEST': U.fmtCEST(it.cest), 'GTIN': gtinValido(it.gtin || (it.xmlItem && it.xmlItem.gtin)),
        'CST': it.cst || '', 'CFOP': it.cfop || '',
        'Valor da mercadoria': it.valorTotal || 0, 'Frete': it.frete || 0, 'IPI': it.ipi || 0, 'Outros': it.outros || 0, 'Desconto': it.desconto || 0, 'Base / custo final': it.base || 0,
        'MVA aplicada (%)': st && it.mvaAj !== null && it.mvaAj !== undefined ? it.mvaAj : '',
        'MVA de referência (%)': st && it.mvaTab !== null && it.mvaTab !== undefined ? it.mvaTab : '',
        'Fonte da MVA de referência': st && it.mvaRef ? (it.mvaRef.oficial ? 'Subanexo I' : 'Tabela do usuário') : '',
        'Item do Subanexo I': o.slice(0, 3).map(e => `${e.item} (CEST ${U.fmtCEST(e.cest)})`).join('; '),
        'Alíq. interestadual (%)': st ? (it.aliqInter || '') : '', 'Crédito admitido': st ? (it.credito || 0) : '', 'Percentual EQ (%)': st ? '' : (it.percentual || 0),
        'ICMS cobrado': it.icms || 0, 'ICMS recalculado': it.icmsCalc !== null && it.icmsCalc !== undefined ? it.icmsCalc : '', 'A revisar': r.rev || 0,
        'Situação na revisão': r.forca ? L.FORCAS[r.forca].nome : 'Sem apontamento', 'Achados': U.uniq(r.fs.map(x => L.REGRAS[x.ruleId].nome)).join('; '),
        'CFOP escriturado': r.esc ? r.esc.cfop : '', 'Classificação na escrituração': r.esc ? ((global.RST_VENDAS.CLASSES_ENT[r.esc.classe] || {}).nome || '') : ''
      };
    });
    const wb = X.utils.book_new();
    if (agrupado) {
      const gl = agrupado.grupos.map(g => ({
        [agrupado.nome]: g.rot, 'Itens': g.itens, 'NFs': g.nfs, 'NCM': g.ncms.join(', '), 'CEST': g.cests.join(', '), 'MVA aplicada': g.mvas.join(', '),
        'Descrições': g.descs.slice(0, 5).join(' | ') + (g.descs.length > 5 ? ` (+${g.descs.length - 5})` : ''),
        'Valor da mercadoria': g.valor, 'ICMS cobrado': g.icms, 'A revisar': g.rev, 'Itens com apontamento': g.comAchado
      }));
      const wg = X.utils.json_to_sheet(gl.length ? gl : [{ 'Aviso': 'Nenhum item no filtro.' }]);
      wg['!cols'] = [48, 7, 6, 24, 14, 18, 70, 16, 14, 12, 12].map(w => ({ wch: w }));
      setMoneyFormat(wg, [7, 8, 9]);
      X.utils.book_append_sheet(wb, wg, ('Por ' + agrupado.nome).replace(/[:\\/?*[\]]/g, ' ').slice(0, 31));
    }
    const wi = X.utils.json_to_sheet(linhas.length ? linhas : [{ 'Aviso': 'Nenhum item no filtro.' }]);
    wi['!cols'] = [26, 9, 16, 9, 10, 19, 5, 52, 11, 11, 15, 6, 6, 13, 9, 9, 9, 9, 13, 10, 10, 15, 24, 9, 11, 10, 12, 12, 12, 18, 50, 10, 30].map(w => ({ wch: w }));
    setMoneyFormat(wi, [13, 14, 15, 16, 17, 18, 24, 26, 27, 28]);
    X.utils.book_append_sheet(wb, wi, 'Itens');
    X.writeFile(wb, `itens${agrupado ? '-por-' + U.slug(agrupado.nome) : ''}${referencia ? '-' + referencia : ''}-${U.today()}.xlsx`);
    return { itens: linhas.length, grupos: agrupado ? agrupado.grupos.length : 0 };
  }

  /* ---------------- Entradas escrituradas (Domínio ou SPED), item a item, com a cobrança da SEFAZ de cada um ---------------- */
  function exportarEntradas(model, rows, referencia) {
    const X = global.XLSX, L = global.RST_LEGAL, CL = global.RST_VENDAS.CLASSES_ENT;
    const tipoNome = t => ({ ST: 'ICMS-ST', EQ: 'Equalização', DIFAL: 'DIFAL' }[t] || t);
    const fsPorItem = U.groupBy(model.findings.filter(f => f.itemId && !['descartado', 'indeferido'].includes(f.status)), f => f.itemId);
    const origemDest = d => (d && d.origem === 'usuario' ? 'Marcada por você' : d && d.origem === 'cfop' ? 'CFOP escriturado' : '');
    const vazio = v => (v === null || v === undefined ? '' : v);
    const linhas = rows.map(r => {
      const N = r.nota, c = model.companies.get(N.companyId), s = r.sefaz, D = r.difal;
      const d = s.find(x => x.dest && x.dest.valor);
      const fs = s.flatMap(x => fsPorItem[x.id] || []);
      return {
        'Empresa': nomeEmpresa(c), 'Escrituração': `${N.formato} ${U.refLabel(N.ref)}`, 'NF': +N.nf || N.nf, 'Série': N.serie, 'Modelo': N.mod,
        'Emissão': U.brDate(N.emissao), 'Entrada': U.brDate(N.entrada), 'Fornecedor': N.fornecedor, 'CNPJ do fornecedor': U.fmtCNPJ(N.cnpj), 'UF': N.uf,
        'Origem': r.inter ? 'Outro estado' : 'Próprio estado', 'Item': r.item, 'Código': r.cod, 'Produto': r.nome, 'NCM': U.fmtNCM(r.ncm), 'CST/CSOSN': r.cst,
        'CFOP escriturado': r.cfop, 'Classificação pelo CFOP': (CL[r.classe] || {}).nome || '', 'CFOP x UF': r.cfopIncoerente ? 'CFOP não confere com a UF do fornecedor' : '',
        'Destinação': r.dest && r.dest.valor ? L.DESTINACOES[r.dest.valor] : '', 'Destinação definida por': origemDest(r.dest),
        'Quantidade': r.qtd, 'Valor (R$)': r.valor, 'Desconto (R$)': r.desconto, 'ICMS-ST na escrituração (R$)': r.icmsST,
        'Cobrança da SEFAZ na NF': U.uniq(N.cobrancas.map(ch => `${tipoNome(ch.tipo)} ${U.refLabel(ch.referencia)}`)).join('; ') || 'Sem cobrança',
        'Tributo cobrado no item': U.uniq(s.map(x => tipoNome(x.tipo))).join(' e '), 'ICMS cobrado no item (R$)': s.length ? U.round2(U.sum(s, x => x.icms)) : '',
        'Descrição na memória da SEFAZ': U.uniq(s.map(x => x.descricao)).join(' | '),
        'Destinação no item cobrado': d ? L.DESTINACOES[d.dest.valor] + (d.dest.origem === 'usuario' ? '' : ' (sugestão)') : '',
        'Achados': U.uniq(fs.map(f => L.REGRAS[f.ruleId].nome)).join('; '),
        'DIFAL: valor da operação (R$)': D ? D.valor : '', 'Frete, IPI e despesas rateados (R$)': D && D.fonte.startsWith('escrituração') && r.acessorios ? r.acessorios : '',
        'Alíq. interestadual (%)': D ? D.aliqInter : '', 'Fonte da alíq. interestadual': D ? D.aliqInterFonte : '', 'Alíq. interna (%)': D ? D.aliqIntra : '',
        'ICMS da origem (R$)': D ? D.icmsOrigem : '', 'Base do DIFAL (R$)': D ? D.base : '', 'DIFAL calculado (R$)': D ? D.difal : '',
        'DIFAL devido (R$)': D ? D.devido : '', 'Isenção': D ? D.motivoIsencao : '', 'Cobrado no item − DIFAL devido (R$)': D ? vazio(D.dif) : '',
        'Cálculo': D ? (D.metodo === 'simples' ? 'Diferença simples de alíquotas' : 'Base dupla, "por dentro"') : '', 'Dados do cálculo': D ? D.fonte : ''
      };
    });
    const moeda = l => (l ? Object.keys(l).map((k, i) => (/\(R\$\)/.test(k) ? i : -1)).filter(i => i >= 0) : []);
    const filtro = (ws, l) => { if (l.length) ws['!autofilter'] = { ref: X.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: l.length, c: Object.keys(l[0]).length - 1 } }) }; };
    const ws = X.utils.json_to_sheet(linhas.length ? linhas : [{ 'Aviso': 'Nenhum item no filtro.' }]);
    ws['!cols'] = [26, 16, 9, 6, 7, 10, 10, 34, 19, 5, 13, 5, 12, 44, 11, 9, 9, 28, 22, 16, 16, 10, 12, 11, 12, 22, 14, 12, 44, 20, 40, 14, 14, 10, 34, 10, 12, 12, 12, 12, 30, 14, 24, 40].map(w => ({ wch: w }));
    setMoneyFormat(ws, moeda(linhas[0]));
    filtro(ws, linhas);
    // DIFAL por nota: todos os itens com DIFAL de cada nota da lista, ao lado do DIFAL que a SEFAZ cobrou na NF
    const notas = U.uniq(rows.map(r => r.nota)).filter(N => N.nDifal);
    const pn = notas.map(N => {
      const c = model.companies.get(N.companyId), its = N.itens.filter(r => r.difal);
      const outras = N.cobrancas.filter(ch => ch.tipo !== 'DIFAL');
      return {
        'Empresa': nomeEmpresa(c), 'Escrituração': `${N.formato} ${U.refLabel(N.ref)}`, 'NF': +N.nf || N.nf, 'Emissão': U.brDate(N.emissao), 'Entrada': U.brDate(N.entrada),
        'Fornecedor': N.fornecedor, 'CNPJ do fornecedor': U.fmtCNPJ(N.cnpj), 'UF': N.uf, 'Itens com DIFAL': its.length,
        'Valor da operação (R$)': U.round2(U.sum(its, r => r.difal.valor)), 'DIFAL calculado (R$)': U.round2(U.sum(its, r => r.difal.difal)),
        'ICMS-ST retido na NF (R$)': U.round2(U.sum(its, r => r.difal.retido)), 'DIFAL devido (R$)': N.difal,
        'DIFAL cobrado pela SEFAZ na NF (R$)': N.difalCobrado || '', 'Cobrado − devido (R$)': N.difalCobrado ? U.round2(N.difalCobrado - N.difal) : '',
        'Outras cobranças da SEFAZ na NF': U.uniq(outras.map(ch => `${tipoNome(ch.tipo)} ${U.refLabel(ch.referencia)}: ${U.brl(+ch.valorICMS || 0)}`)).join('; ')
      };
    });
    const wn = X.utils.json_to_sheet(pn.length ? pn : [{ 'Aviso': 'Nenhum item com DIFAL nesta lista: uso e consumo, ativo ou brinde vindo de outro estado.' }]);
    wn['!cols'] = [26, 16, 9, 10, 10, 34, 19, 5, 9, 14, 14, 14, 14, 16, 14, 50].map(w => ({ wch: w }));
    setMoneyFormat(wn, moeda(pn[0]));
    filtro(wn, pn);
    const wb = X.utils.book_new();
    X.utils.book_append_sheet(wb, ws, 'Entradas escrituradas');
    X.utils.book_append_sheet(wb, wn, 'DIFAL por nota');
    X.writeFile(wb, `entradas-escrituradas${referencia ? '-' + referencia : ''}-${U.today()}.xlsx`);
    return { itens: linhas.length, notas: U.uniq(rows.map(r => r.nota.id)).length, difal: U.round2(U.sum(rows.filter(r => r.difal), r => r.difal.devido)) };
  }

  /* ---------------- Memória de cálculo (grade) — as colunas e linhas que estão na tela, com autofiltro ---------------- */
  function exportarMemoria(cols, linhas, agrupado, tipo, referencia) {
    const X = global.XLSX;
    const numerico = c => c.tipo === 'brl' || c.tipo === 'pct' || c.tipo === 'qtd';
    const valor = (c, r) => {
      const v = c.v(r);
      if (numerico(c)) return v === null || v === undefined || v === '' ? '' : (+v || 0);
      return v === null || v === undefined ? '' : String(v);
    };
    const off = agrupado ? 1 : 0;
    const aoa = [(agrupado ? [agrupado.nome] : []).concat(cols.map(c => c.t))];
    if (agrupado) agrupado.grupos.forEach(g => g.rows.forEach(r => aoa.push([g.rot].concat(cols.map(c => valor(c, r))))));
    else linhas.forEach(r => aoa.push(cols.map(c => valor(c, r))));
    const ws = X.utils.aoa_to_sheet(aoa);
    const range = X.utils.decode_range(ws['!ref']);
    for (let R = 1; R <= range.e.r; R++) {
      cols.forEach((c, j) => {
        const cell = ws[X.utils.encode_cell({ r: R, c: j + off })];
        if (cell && typeof cell.v === 'number') cell.z = c.tipo === 'qtd' ? '#,##0.####' : '#,##0.00';
      });
    }
    ws['!cols'] = (agrupado ? [{ wch: 40 }] : []).concat(cols.map(c => ({ wch: c.larga ? 48 : numerico(c) ? 13 : Math.max(9, Math.min(28, c.t.length + 2)) })));
    ws['!autofilter'] = { ref: X.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: range.e.r, c: range.e.c } }) };
    const wb = X.utils.book_new();
    X.utils.book_append_sheet(wb, ws, tipo === 'EQ' ? 'Memória Equalização' : 'Memória ICMS-ST');
    X.writeFile(wb, `memoria-${tipo === 'EQ' ? 'equalizacao' : 'icms-st'}${agrupado ? '-por-' + U.slug(agrupado.nome) : ''}${referencia ? '-' + referencia : ''}-${U.today()}.xlsx`);
    return { linhas: aoa.length - 1 };
  }

  global.RST_REPORTS = { consolidar, exportarExcel, requerimentoHTML, baixarWord, imprimirHTML, listaEFazenda, pedidoEFazenda, exportarPedidoEFazenda, entraNoPedido, LIM_DESC, LIM_JUST, exportarProdutosST, produtosSOSReforma, exportarSOSReforma, exportarItens, exportarEntradas, exportarMemoria, wrapDoc, CSS_DOC };
})(window);
