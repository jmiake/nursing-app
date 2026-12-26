import React, { useState, useMemo, useCallback } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { DISEASE_DB } from './data/diseaseDb';
import './App.css';

;

// ================================================================
// COMPONENTS
// ================================================================

function Arrow({ color }) {
  return (
    <div className="flow-arrow">
      <div className="arrow-line" style={{ background: color }} />
      <div className="arrow-head" style={{ borderLeft: `8px solid ${color}` }} />
    </div>
  );
}

function FlowBox({ label, sub, notes, borderColor, bgColor, textColor, width }) {
  return (
    <div
      className="flow-box"
      style={{
        borderColor,
        backgroundColor: bgColor,
        width: width || 'auto',
        minWidth: width || 120,
        maxWidth: width || 200,
      }}
    >
      <div className="flow-box-label" style={{ color: textColor || borderColor }}>
        {label}
      </div>
      {sub && <div className="flow-box-sub" style={{ color: textColor || borderColor }}>{sub}</div>}
      {notes && notes.length > 0 && (
        <div className="flow-box-refs">
          {notes.map((note, idx) => (
            <div key={idx} className="flow-box-ref" style={{ color: textColor || borderColor }}>
              {note}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function hexToRgba(hex, alpha) {
  if (!hex || typeof hex !== 'string') return `rgba(160, 174, 192, ${alpha})`;
  const normalized = hex.replace('#', '');
  if (normalized.length !== 6) return hex;
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function VerticalArrow({ color }) {
  return (
    <div className="patho-arrow" aria-hidden="true">
      <div className="patho-arrow-line" style={{ background: color }} />
      <div className="patho-arrow-head" style={{ borderTop: `6px solid ${color}` }} />
    </div>
  );
}

function resolveCausalChain(disease, symptom) {
  const pathoMap = new Map(
    disease.pathophysiology.map((p, index) => [p.id, { patho: p, index }])
  );
  const causeIdSet = new Set(disease.causes.map(c => c.id));

  const collectedPathoIds = new Set();
  const relatedCauseIds = new Set();

  function traverse(pathoId) {
    if (collectedPathoIds.has(pathoId)) return;
    const entry = pathoMap.get(pathoId);
    if (!entry) return;

    collectedPathoIds.add(pathoId);
    for (const cid of entry.patho.causeIds || []) {
      if (pathoMap.has(cid)) {
        traverse(cid);
      } else if (causeIdSet.has(cid)) {
        relatedCauseIds.add(cid);
      }
    }
  }

  for (const pid of symptom.pathoIds || []) {
    traverse(pid);
  }

  // 上流 -> 下流の順にトポロジカルソート（同順位は定義順を維持）
  const inDegree = new Map();
  const downstreamMap = new Map();
  for (const pid of collectedPathoIds) {
    inDegree.set(pid, 0);
    downstreamMap.set(pid, []);
  }

  for (const pid of collectedPathoIds) {
    const { patho } = pathoMap.get(pid);
    const uniqueUpstreamIds = new Set(patho.causeIds || []);
    for (const cid of uniqueUpstreamIds) {
      if (collectedPathoIds.has(cid)) {
        inDegree.set(pid, inDegree.get(pid) + 1);
        downstreamMap.get(cid).push(pid);
      }
    }
  }

  const ready = [...collectedPathoIds]
    .filter(pid => inDegree.get(pid) === 0)
    .sort((a, b) => pathoMap.get(a).index - pathoMap.get(b).index);

  const orderedPathos = [];
  while (ready.length > 0) {
    const currentId = ready.shift();
    orderedPathos.push(pathoMap.get(currentId).patho);

    for (const nextId of downstreamMap.get(currentId)) {
      const nextDegree = inDegree.get(nextId) - 1;
      inDegree.set(nextId, nextDegree);
      if (nextDegree === 0) {
        ready.push(nextId);
        ready.sort((a, b) => pathoMap.get(a).index - pathoMap.get(b).index);
      }
    }
  }

  if (orderedPathos.length < collectedPathoIds.size) {
    const placedIds = new Set(orderedPathos.map(p => p.id));
    const remaining = [...collectedPathoIds]
      .filter(pid => !placedIds.has(pid))
      .sort((a, b) => pathoMap.get(a).index - pathoMap.get(b).index)
      .map(pid => pathoMap.get(pid).patho);
    orderedPathos.push(...remaining);
  }

  return { pathos: orderedPathos, relatedCauseIds };
}

function buildPdfPagePlans(canvasHeight, maxPagePx, layoutMetrics, explicitScaleY) {
  const createSimplePages = () => {
    const pages = [];
    let offsetY = 0;
    while (offsetY < canvasHeight) {
      const height = Math.min(maxPagePx, canvasHeight - offsetY);
      pages.push({ items: [{ y: offsetY, height, gapBefore: 0 }], usedHeight: height });
      offsetY += height;
    }
    return pages;
  };

  if (
    !layoutMetrics ||
    !layoutMetrics.header ||
    !layoutMetrics.rows ||
    layoutMetrics.rows.length === 0
  ) {
    return createSimplePages();
  }

  const scaleY = explicitScaleY || (layoutMetrics.baseHeight ? canvasHeight / layoutMetrics.baseHeight : 0);
  if (!scaleY || scaleY <= 0) {
    return createSimplePages();
  }
  const clampY = (val) => Math.max(0, Math.min(canvasHeight, val));

  const headerTop = clampY(Math.floor(layoutMetrics.header.top * scaleY));
  const headerBottom = clampY(Math.ceil(layoutMetrics.header.bottom * scaleY));
  const headerHeight = headerBottom - headerTop;

  if (headerHeight <= 0 || headerHeight >= maxPagePx) {
    return createSimplePages();
  }

  const rows = [];
  let prevRowEnd = headerBottom;
  for (const r of layoutMetrics.rows) {
    const rawTop = clampY(Math.floor(r.top * scaleY));
    const top = Math.max(prevRowEnd, rawTop);
    const bottom = clampY(Math.ceil(r.bottom * scaleY));
    if (bottom > top) {
      rows.push({ top, bottom, height: bottom - top });
      prevRowEnd = bottom;
    }
  }

  if (rows.length === 0) {
    return createSimplePages();
  }

  const headerGapPx = Math.min(
    Math.max(0, rows[0].top - headerBottom),
    Math.floor(maxPagePx * 0.1)
  );
  const headerTotalPx = headerHeight + headerGapPx;
  const maxBodyAfterHeaderPx = maxPagePx - headerTotalPx;
  if (maxBodyAfterHeaderPx <= 0) {
    return createSimplePages();
  }

  const pages = [];
  let currentPage = { items: [], usedHeight: 0, hasHeader: false, hasRow: false, lastRowBottom: null };

  const pushCurrentAndStartNew = () => {
    if (currentPage.items.length > 0) {
      pages.push(currentPage);
    }
    currentPage = { items: [], usedHeight: 0, hasHeader: false, hasRow: false, lastRowBottom: null };
  };

  const appendItem = (y, height, gapBefore = 0) => {
    if (height <= 0) return;
    currentPage.items.push({ y, height, gapBefore });
    currentPage.usedHeight += gapBefore + height;
  };

  const appendHeader = () => {
    appendItem(headerTop, headerHeight, 0);
    currentPage.hasHeader = true;
    currentPage.hasRow = false;
    currentPage.lastRowBottom = null;
  };

  // 1. 列見出しより上の導入コンテンツ（メモ等）を配置
  if (headerTop > 0) {
    let introY = 0;
    while (introY < headerTop) {
      const remaining = maxPagePx - currentPage.usedHeight;
      if (remaining <= 0) {
        pushCurrentAndStartNew();
      }
      const sliceH = Math.min(maxPagePx - currentPage.usedHeight, headerTop - introY);
      appendItem(introY, sliceH, 0);
      introY += sliceH;
    }
  }

  // 最初の見出し＋1段目が現在ページに入らない場合は、孤立見出しを避けて改ページ
  const firstRowFitNeed = headerTotalPx + Math.min(rows[0].height, maxBodyAfterHeaderPx);
  if (currentPage.usedHeight > 0 && currentPage.usedHeight + firstRowFitNeed > maxPagePx) {
    pushCurrentAndStartNew();
  }
  appendHeader();

  // 2. 各フロー段（.flow-row）を段と段の間で改ページしながら配置
  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    const gapBefore = currentPage.hasRow
      ? Math.max(0, row.top - currentPage.lastRowBottom)
      : headerGapPx;

    if (row.height <= maxBodyAfterHeaderPx) {
      if (currentPage.usedHeight + gapBefore + row.height > maxPagePx) {
        pushCurrentAndStartNew();
        appendHeader();
      }
      const appliedGap = currentPage.hasRow
        ? Math.max(0, row.top - currentPage.lastRowBottom)
        : headerGapPx;
      appendItem(row.top, row.height, appliedGap);
      currentPage.hasRow = true;
      currentPage.lastRowBottom = row.bottom;
    } else {
      // 1段が1ページ（見出し付き）より高いときだけ、途中で分割を許可
      if (currentPage.hasRow) {
        pushCurrentAndStartNew();
        appendHeader();
      }
      let segOffset = 0;
      while (segOffset < row.height) {
        const appliedGap = currentPage.hasRow ? 0 : headerGapPx;
        let available = maxPagePx - currentPage.usedHeight - appliedGap;
        if (available <= 0) {
          pushCurrentAndStartNew();
          appendHeader();
          available = maxPagePx - currentPage.usedHeight - headerGapPx;
        }
        const segH = Math.min(available, row.height - segOffset);
        appendItem(row.top + segOffset, segH, currentPage.hasRow ? 0 : headerGapPx);
        currentPage.hasRow = true;
        currentPage.lastRowBottom = row.top + segOffset + segH;
        segOffset += segH;

        if (segOffset < row.height) {
          pushCurrentAndStartNew();
          appendHeader();
        }
      }
    }
  }

  // 3. 最終段より下のフッター表示（例：「8 フロー表示中」）
  const footerTop = rows[rows.length - 1].bottom;
  let footerY = footerTop;
  while (footerY < canvasHeight) {
    const footerRemaining = canvasHeight - footerY;
    if (currentPage.usedHeight + footerRemaining > maxPagePx && currentPage.usedHeight > 0) {
      pushCurrentAndStartNew();
    }
    const sliceH = Math.min(footerRemaining, maxPagePx - currentPage.usedHeight);
    appendItem(footerY, sliceH, 0);
    footerY += sliceH;
  }

  if (currentPage.items.length > 0) {
    pages.push(currentPage);
  }

  return pages;
}

function FlowRow({ disease, causes, pathos, symptom, gordons, nandas, index }) {
  const t = disease.theme;
  const delay = index * 40;
  const pathoPositionMap = new Map(pathos.map((item, idx) => [item.id, { patho: item, idx }]));

  return (
    <div className="flow-row" style={{ animationDelay: `${delay}ms` }}>
      {/* 原因 */}
      <div style={{ width: 148, flexShrink: 0 }}>
        {causes.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {causes.map(cause => (
              <FlowBox
                key={cause.id}
                label={cause.text}
                borderColor={t.primary}
                bgColor={t.light}
                textColor={t.dark}
                width={148}
              />
            ))}
          </div>
        ) : (
          <div className="flow-box flow-box-empty" style={{ width: 148, minWidth: 148, maxWidth: 148 }}>
            関連する原因が未選択
          </div>
        )}
      </div>

      <Arrow color={t.primary} />

      {/* 病態生理 */}
      <div style={{ width: 184, flexShrink: 0 }}>
        {pathos.length > 0 ? (
          <div
            className="patho-group"
            style={{
              borderColor: hexToRgba(t.mid, 0.55),
              backgroundColor: hexToRgba(t.mid, 0.07),
            }}
          >
            <div className="patho-chain">
              {pathos.map((p, i) => {
                const prevPatho = i > 0 ? pathos[i - 1] : null;
                const isLinkedFromPrev = prevPatho ? (p.causeIds || []).includes(prevPatho.id) : false;
                const nonAdjacentUpstreams = [...new Set(p.causeIds || [])]
                  .filter(cid => pathoPositionMap.has(cid) && (!prevPatho || cid !== prevPatho.id))
                  .sort((a, b) => pathoPositionMap.get(a).idx - pathoPositionMap.get(b).idx)
                  .map(cid => pathoPositionMap.get(cid).patho);

                return (
                  <React.Fragment key={p.id}>
                    {i > 0 && (
                      isLinkedFromPrev ? (
                        <VerticalArrow color={t.mid} />
                      ) : (
                        <div className="patho-branch-gap" aria-hidden="true" />
                      )
                    )}
                    <FlowBox
                      label={p.text}
                      notes={nonAdjacentUpstreams.map(u => `← ${u.text}から`)}
                      borderColor={t.mid}
                      bgColor={t.light}
                      textColor={t.dark}
                      width="100%"
                    />
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        ) : (
          <div style={{ color: '#cbd5e0', fontSize: 11, padding: '6px 8px' }}>—</div>
        )}
      </div>

      <Arrow color={t.mid} />

      {/* 症状 */}
      <div style={{ width: 168, flexShrink: 0 }}>
        <FlowBox
          label={symptom.text}
          borderColor="#744210"
          bgColor="#fffbeb"
          textColor="#744210"
          width={168}
        />
      </div>

      <Arrow color="#d69e2e" />

      {/* ゴードンパターン */}
      <div style={{ width: 175, flexShrink: 0 }}>
        {gordons.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {gordons.map(g => (
              <FlowBox
                key={g.id}
                label={`パターン${g.patternNo}：${g.pattern}`}
                sub={g.description.length > 28 ? g.description.slice(0, 28) + '…' : g.description}
                borderColor="#553c9a"
                bgColor="#faf5ff"
                textColor="#44337a"
                width={175}
              />
            ))}
          </div>
        ) : (
          <div style={{ color: '#cbd5e0', fontSize: 11, padding: '6px 8px' }}>—</div>
        )}
      </div>

      <Arrow color="#6b46c1" />

      {/* NANDA-I */}
      <div style={{ width: 185, flexShrink: 0 }}>
        {nandas.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {nandas.map(n => (
              <FlowBox
                key={n.id}
                label={n.label}
                sub={`NANDA #${n.code}`}
                borderColor="#276749"
                bgColor="#f0fff4"
                textColor="#22543d"
                width={185}
              />
            ))}
          </div>
        ) : (
          <div style={{ color: '#cbd5e0', fontSize: 11, padding: '6px 8px' }}>—</div>
        )}
      </div>
    </div>
  );
}

function NandaCard({ nanda, disease, checkedSymptoms, isExpanded, onToggle }) {
  const t = disease.theme;
  const relatedSymptoms = disease.symptoms.filter(
    s => nanda.symptomIds.includes(s.id) && checkedSymptoms[s.id]
  );
  const relatedGordon = disease.gordonPatterns.filter(
    g => nanda.gordonIds.includes(g.id)
  );
  const priorityClass = nanda.priority === '高' ? 'priority-high' : nanda.priority === '中' ? 'priority-mid' : 'priority-low';

  return (
    <div
      className={`nanda-card ${isExpanded ? 'expanded' : ''}`}
      onClick={onToggle}
      style={{ borderColor: isExpanded ? '#68d391' : undefined }}
    >
      <div className="nanda-card-header">
        <div className="nanda-badge">
          <span className="nanda-badge-hash">#</span>
          <span className="nanda-badge-code">{nanda.code}</span>
          <span className={`nanda-priority ${priorityClass}`}>{nanda.priority}優先</span>
        </div>
        <div className="nanda-info">
          <div className="nanda-title">{nanda.label}</div>
          <div className="nanda-def">{nanda.definition}</div>
          <div className="nanda-tags">
            {relatedGordon.map(g => (
              <span
                key={g.id}
                className="nanda-tag"
                style={{ background: '#6b46c1' }}
              >
                P{g.patternNo}：{g.pattern}
              </span>
            ))}
          </div>
        </div>
        <span className="nanda-chevron">▼</span>
      </div>

      {isExpanded && (
        <div className="nanda-detail">
          <div>
            <div className="detail-block-title" style={{ color: '#c53030' }}>📌 NANDA-I 定義</div>
            <div className="detail-block-text">{nanda.definition}</div>
          </div>
          <div>
            <div className="detail-block-title" style={{ color: t.dark }}>🩺 関連する症状</div>
            <div>
              {relatedSymptoms.map(s => (
                <span
                  key={s.id}
                  className="symptom-chip"
                  style={{ background: t.light, color: t.dark, border: `1px solid ${t.mid}` }}
                >
                  ▸ {s.text}
                </span>
              ))}
              {relatedSymptoms.length === 0 && (
                <span style={{ fontSize: 11, color: '#a0aec0' }}>症状が選択されていません</span>
              )}
            </div>
          </div>
          <div>
            <div className="detail-block-title" style={{ color: '#276749' }}>🎯 NOC（看護成果指標）</div>
            <div className="detail-block-text">{nanda.noc}</div>
          </div>
          <div>
            <div className="detail-block-title" style={{ color: '#744210' }}>⚙️ NIC（看護介入分類）</div>
            <div className="detail-block-text">{nanda.nic}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ================================================================
// MAIN APP
// ================================================================
function App() {
  const [selectedDiseaseId, setSelectedDiseaseId] = useState("pneumonia");
  const [checkedCauses, setCheckedCauses] = useState({});
  const [checkedSymptoms, setCheckedSymptoms] = useState({});
  const [activeTab, setActiveTab] = useState("map");
  const [expandedNanda, setExpandedNanda] = useState(null);

  const disease = DISEASE_DB[selectedDiseaseId];
  const t = disease.theme;

  const selectDisease = useCallback((id) => {
    setSelectedDiseaseId(id);
    setCheckedCauses({});
    setCheckedSymptoms({});
    setExpandedNanda(null);
    setActiveTab("map");
  }, []);

  const toggleCause = useCallback((id) => {
    setCheckedCauses(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const toggleSymptom = useCallback((id) => {
    setCheckedSymptoms(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const selectAll = useCallback(() => {
    const c = {};
    disease.causes.forEach(x => c[x.id] = true);
    const s = {};
    disease.symptoms.forEach(x => s[x.id] = true);
    setCheckedCauses(c);
    setCheckedSymptoms(s);
  }, [disease]);

  const clearAll = useCallback(() => {
    setCheckedCauses({});
    setCheckedSymptoms({});
  }, []);

  // Build diagram rows from checked items
  const diagramRows = useMemo(() => {
    const activeCauseIds = new Set(
      disease.causes.filter(c => checkedCauses[c.id]).map(c => c.id)
    );
    const activeSymptomIds = new Set(
      disease.symptoms.filter(s => checkedSymptoms[s.id]).map(s => s.id)
    );

    const rows = [];
    disease.symptoms.forEach(symptom => {
      if (!activeSymptomIds.has(symptom.id)) return;

      const { pathos: relatedPathos, relatedCauseIds } = resolveCausalChain(disease, symptom);
      const selectedRelatedCauses = disease.causes.filter(
        c => relatedCauseIds.has(c.id) && activeCauseIds.has(c.id)
      );

      const relatedGordon = disease.gordonPatterns.filter(g =>
        g.symptomIds.includes(symptom.id)
      );
      const relatedNanda = disease.nandaDiagnoses.filter(n =>
        n.symptomIds.includes(symptom.id)
      );

      rows.push({
        id: symptom.id,
        causes: selectedRelatedCauses,
        pathos: relatedPathos,
        symptom,
        gordons: relatedGordon,
        nandas: relatedNanda,
      });
    });
    return rows;
  }, [disease, checkedCauses, checkedSymptoms]);

  const activeNandas = useMemo(() => {
    const activeSymptomIds = new Set(
      disease.symptoms.filter(s => checkedSymptoms[s.id]).map(s => s.id)
    );
    return disease.nandaDiagnoses.filter(n =>
      n.symptomIds.some(sid => activeSymptomIds.has(sid))
    );
  }, [disease, checkedSymptoms]);

  const causeCount = Object.values(checkedCauses).filter(Boolean).length;
  const symptomCount = Object.values(checkedSymptoms).filter(Boolean).length;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* ── HEADER ── */}
      <header className="app-header">
        <div className="header-brand">
          <div className="header-icon">🏥</div>
          <div>
            <div className="header-title">看護関連図・看護過程 学習支援アプリ</div>
            <div className="header-sub">Nursing Process Learning Support App — Ver.12</div>
          </div>
        </div>

        <div className="disease-tabs">
          {Object.values(DISEASE_DB).map(d => (
            <button
              key={d.id}
              className="disease-tab-btn"
              onClick={() => selectDisease(d.id)}
              style={{
                backgroundColor: selectedDiseaseId === d.id ? d.theme.primary : 'rgba(255,255,255,0.1)',
                borderColor: selectedDiseaseId === d.id ? d.theme.primary : 'rgba(255,255,255,0.25)',
                color: 'white',
                transform: selectedDiseaseId === d.id ? 'translateY(-1px)' : 'none',
                boxShadow: selectedDiseaseId === d.id ? `0 4px 15px ${d.theme.primary}60` : 'none',
              }}
            >
              <span>{d.icon}</span>
              {d.label}
            </button>
          ))}
          <span className="header-badge">NANDA-I 第12版準拠</span>
        </div>
      </header>

      {/* ── MAIN ── */}
      <div className="app-main">

        {/* ── LEFT PANEL ── */}
        <aside className="left-panel">
          <div className="left-panel-header" style={{ background: t.gradient }}>
            <div className="left-panel-icon">{disease.icon}</div>
            <div>
              <div className="left-panel-title" style={{ color: 'white' }}>
                {disease.label}
              </div>
              <div className="left-panel-hint" style={{ color: 'rgba(255,255,255,0.8)' }}>
                症状・原因を選択してください
              </div>
            </div>
          </div>

          <div className="panel-actions">
            <button
              className="action-btn"
              onClick={selectAll}
              style={{ backgroundColor: t.primary, borderColor: t.primary, color: 'white' }}
            >
              ✅ すべて選択
            </button>
            <button
              className="action-btn"
              onClick={clearAll}
              style={{ borderColor: t.primary, color: t.primary, background: 'white' }}
            >
              🗑 クリア
            </button>
          </div>

          <div className="left-panel-scroll">
            {/* 原因セクション */}
            <div
              className="panel-section-label"
              style={{ color: t.primary }}
            >
              <span>●</span> 疾患・原因
            </div>
            {disease.causes.map(cause => (
              <label
                key={cause.id}
                className={`check-item ${checkedCauses[cause.id] ? 'checked' : ''}`}
                style={checkedCauses[cause.id] ? { background: t.light, borderLeft: `3px solid ${t.primary}` } : {}}
              >
                <input
                  type="checkbox"
                  checked={!!checkedCauses[cause.id]}
                  onChange={() => toggleCause(cause.id)}
                  style={{ accentColor: t.primary }}
                />
                <span className="check-item-text">{cause.text}</span>
              </label>
            ))}

            <div className="section-divider" style={{ margin: '10px 12px' }} />

            {/* 症状セクション */}
            <div
              className="panel-section-label"
              style={{ color: t.primary }}
            >
              <span>●</span> 症状・生活障害
            </div>
            {disease.symptoms.map(symptom => (
              <label
                key={symptom.id}
                className={`check-item ${checkedSymptoms[symptom.id] ? 'checked' : ''}`}
                style={checkedSymptoms[symptom.id] ? { background: t.light, borderLeft: `3px solid ${t.primary}` } : {}}
              >
                <input
                  type="checkbox"
                  checked={!!checkedSymptoms[symptom.id]}
                  onChange={() => toggleSymptom(symptom.id)}
                  style={{ accentColor: t.primary }}
                />
                <span className="check-item-text">{symptom.text}</span>
              </label>
            ))}
          </div>

          <div className="stats-bar" style={{ color: t.primary }}>
            <span>原因 {causeCount}/{disease.causes.length} 選択</span>
            <span>症状 {symptomCount}/{disease.symptoms.length} 選択</span>
          </div>
        </aside>

        {/* ── RIGHT PANEL ── */}
        <main className="right-panel">

          {/* タブバー */}
          <div className="tab-bar">
            {[
              { key: 'map', label: '🗺 関連図ビューアー' },
              { key: 'nanda', label: '📋 看護診断候補' },
              { key: 'guide', label: '📖 看護過程ガイド' },
            ].map(tab => (
              <button
                key={tab.key}
                className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  color: activeTab === tab.key ? (tab.key === 'guide' ? '#1a365d' : t.primary) : undefined,
                  borderBottom: activeTab === tab.key ? `2.5px solid ${tab.key === 'guide' ? '#1a365d' : t.primary}` : '2.5px solid transparent',
                }}
              >
                {tab.label}
                {tab.key === 'nanda' && activeNandas.length > 0 && (
                  <span className="tab-badge" style={{ background: '#276749' }}>
                    {activeNandas.length}
                  </span>
                )}
              </button>
            ))}

            <div className="tab-spacer" />

            {/* PDF出力ボタン */}
            {activeTab === 'map' && diagramRows.length > 0 && (
              <button
                onClick={async () => {
                  const el = document.getElementById('diagram-export-area');
                  if (!el) return;
                  const btn = document.getElementById('pdf-btn');
                  if (btn) { btn.textContent = '⏳ PDF作成中...'; btn.disabled = true; }
                  const prevScrollTop = el.scrollTop;
                  const prevScrollLeft = el.scrollLeft;
                  el.classList.add('pdf-exporting');
                  el.scrollTop = 0;
                  el.scrollLeft = 0;
                  try {
                    const captureWidth = Math.max(el.scrollWidth, el.clientWidth);
                    const captureHeight = Math.max(el.scrollHeight, el.clientHeight);
                    let layoutMetrics = null;
                    const canvas = await html2canvas(el, {
                      scale: 2,
                      backgroundColor: '#ffffff',
                      useCORS: true,
                      width: captureWidth,
                      height: captureHeight,
                      windowWidth: captureWidth,
                      windowHeight: captureHeight,
                      scrollX: 0,
                      scrollY: 0,
                      onclone: (clonedDoc) => {
                        const clonedEl = clonedDoc.getElementById('diagram-export-area');
                        if (!clonedEl) return;
                        clonedEl.classList.add('pdf-exporting');
                        clonedEl.scrollTop = 0;
                        clonedEl.scrollLeft = 0;
                        clonedEl.style.overflow = 'visible';
                        clonedEl.style.width = `${captureWidth}px`;
                        clonedEl.style.height = 'auto';
                        clonedEl.style.maxHeight = 'none';

                        let parent = clonedEl.parentElement;
                        while (parent && parent !== clonedDoc.body) {
                          parent.style.overflow = 'visible';
                          parent.style.height = 'auto';
                          parent.style.maxHeight = 'none';
                          parent = parent.parentElement;
                        }

                        clonedEl.querySelectorAll('.col-headers').forEach(header => {
                          header.style.position = 'static';
                        });
                        clonedEl.querySelectorAll('.flow-row, .flow-arrow, .col-header-dot, .fade-in').forEach(node => {
                          node.style.animation = 'none';
                          node.style.animationDelay = '0s';
                          node.style.transition = 'none';
                          node.style.opacity = '1';
                          node.style.transform = 'none';
                        });

                        const baseRect = clonedEl.getBoundingClientRect();
                        const headerEl = clonedEl.querySelector('.col-headers');
                        const rowEls = Array.from(clonedEl.querySelectorAll('.flow-row'));
                        if (baseRect.height > 0) {
                          layoutMetrics = {
                            baseHeight: baseRect.height,
                            header: headerEl
                              ? {
                                  top: headerEl.getBoundingClientRect().top - baseRect.top,
                                  bottom: headerEl.getBoundingClientRect().bottom - baseRect.top,
                                }
                              : null,
                            rows: rowEls.map(rowEl => {
                              const rowRect = rowEl.getBoundingClientRect();
                              return {
                                top: rowRect.top - baseRect.top,
                                bottom: rowRect.bottom - baseRect.top,
                              };
                            }),
                          };
                        }
                      },
                    });

                    // Imported jsPDF from module instead of window
                    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
                    const pageW = pdf.internal.pageSize.getWidth();
                    const pageH = pdf.internal.pageSize.getHeight();
                    const margin = 8;
                    const printableW = pageW - margin * 2;
                    const printableH = pageH - margin * 2;

                    // jsPDF標準フォントでは日本語テキストが文字化けしやすいため、
                    // PDF上には直接文字を書かず、関連図エリアを画像として出力する。
                    // 縦横比を保ち、各段（.flow-row）の境目で改ページし、2ページ目以降にも列見出しを付ける。
                    const pxPerMm = canvas.width / printableW;
                    const maxSliceHeightPx = Math.max(1, Math.floor(printableH * pxPerMm));
                    const scaleY = captureHeight > 0 ? canvas.height / captureHeight : 2;
                    const effectiveCanvasHeight =
                      layoutMetrics && layoutMetrics.baseHeight > 0
                        ? Math.min(canvas.height, Math.ceil(layoutMetrics.baseHeight * scaleY))
                        : canvas.height;

                    const pages = buildPdfPagePlans(
                      effectiveCanvasHeight,
                      maxSliceHeightPx,
                      layoutMetrics,
                      scaleY
                    );

                    pages.forEach((page, pageIndex) => {
                      const pageCanvasHeight = Math.max(1, page.usedHeight);
                      const pageCanvas = document.createElement('canvas');
                      pageCanvas.width = canvas.width;
                      pageCanvas.height = pageCanvasHeight;

                      const ctx = pageCanvas.getContext('2d');
                      if (ctx) {
                        ctx.fillStyle = '#ffffff';
                        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
                        let cursorY = 0;
                        for (const item of page.items) {
                          cursorY += item.gapBefore || 0;
                          ctx.drawImage(
                            canvas,
                            0, item.y, canvas.width, item.height,
                            0, cursorY, canvas.width, item.height
                          );
                          cursorY += item.height;
                        }
                      }

                      const sliceImgData = pageCanvas.toDataURL('image/png');
                      const sliceHeightMm = pageCanvasHeight / pxPerMm;

                      if (pageIndex > 0) {
                        pdf.addPage();
                      }
                      pdf.addImage(sliceImgData, 'PNG', margin, margin, printableW, sliceHeightMm);

                      pageCanvas.width = 0;
                      pageCanvas.height = 0;
                    });

                    pdf.save(`看護関連図_${disease.label}.pdf`);
                  } catch(e) { console.error(e); alert('PDF出力に失敗しました。もう一度お試しください。'); }
                  finally {
                    el.classList.remove('pdf-exporting');
                    el.scrollTop = prevScrollTop;
                    el.scrollLeft = prevScrollLeft;
                    if (btn) { btn.textContent = '📄 関連図をPDF出力'; btn.disabled = false; }
                  }
                }}
                id="pdf-btn"
                style={{
                  margin: '6px 8px', padding: '6px 14px', borderRadius: 8,
                  border: `1.5px solid ${t.primary}`, background: t.primary,
                  color: 'white', fontSize: 12, fontWeight: 700, cursor: 'pointer',
                  fontFamily: 'inherit', whiteSpace: 'nowrap', flexShrink: 0,
                  transition: 'opacity 0.2s',
                }}
              >
                📄 関連図をPDF出力
              </button>
            )}

            <div className="legend-bar">
              <span>
                <span className="legend-dot" style={{ background: t.primary }} />
                疾患系統
              </span>
              <span>
                <span className="legend-dot" style={{ background: '#744210' }} />
                症状
              </span>
              <span>
                <span className="legend-dot" style={{ background: '#6b46c1' }} />
                Gordonパターン
              </span>
              <span>
                <span className="legend-dot" style={{ background: '#276749' }} />
                NANDA-I
              </span>
            </div>
          </div>

          {/* ── 関連図タブ ── */}
          {activeTab === 'map' && (
            diagramRows.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">{disease.icon}</div>
                <div className="empty-title">症状を選択すると関連図が表示されます</div>
                <div className="empty-desc">
                  左側のチェックボックスで症状を選択してください。<br />
                  選択した症状が「原因 ➔ 病態生理 ➔ 症状 ➔ Gordonパターン ➔ NANDA-I診断候補」の<br />
                  フローとしてリアルタイムに描画されます（学習用候補です）。
                </div>
                <button
                  className="empty-cta"
                  onClick={selectAll}
                  style={{ background: t.gradient }}
                >
                  ✅ すべての症状を表示する
                </button>
              </div>
            ) : (
              <div className="diagram-scroll" id="diagram-export-area">
                {disease.reviewStatus?.reviewed && (
                  <div style={{
                    background: '#f0fff4',
                    border: '1.5px solid #9ae6b4',
                    borderRadius: 10,
                    padding: '10px 12px',
                    marginBottom: 12,
                    fontSize: 11,
                    color: '#22543d',
                    lineHeight: 1.7
                  }}>
                    <div style={{fontWeight: 900, marginBottom: 4}}>
                      ✅ {disease.reviewStatus.label} v{disease.reviewStatus.version}
                    </div>
                    <div>{disease.reviewStatus.note}</div>
                  </div>
                )}

                {disease.normalPhysiology && (
                  <div style={{
                    background: '#ebf8ff',
                    border: '1.5px solid #90cdf4',
                    borderRadius: 10,
                    padding: '10px 12px',
                    marginBottom: 12,
                    fontSize: 11,
                    color: '#1a365d',
                    lineHeight: 1.7
                  }}>
                    <div style={{fontWeight: 900, marginBottom: 6}}>
                      🧬 正常生理メモ：正常では何が保たれているか
                    </div>
                    <ul style={{margin: 0, paddingLeft: 18}}>
                      {disease.normalPhysiology.map((note, i) => (
                        <li key={i}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {disease.basicScienceBridge && (
                  <div style={{
                    background: '#f7f0ff',
                    border: '1.5px solid #c4b5fd',
                    borderRadius: 10,
                    padding: '10px 12px',
                    marginBottom: 12,
                    fontSize: 11,
                    color: '#44337a',
                    lineHeight: 1.7
                  }}>
                    <div style={{fontWeight: 900, marginBottom: 8}}>
                      🧩 基礎医学ブリッジ：解剖生理・生化学・薬理学から看護へ
                    </div>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: 10
                    }}>
                      {[
                        { key: 'anatomyPhysiology', title: '🔵 解剖生理', color: '#2b6cb0' },
                        { key: 'biochemistry', title: '🟣 生化学', color: '#6b46c1' },
                        { key: 'pharmacology', title: '🟢 薬理学', color: '#2f855a' },
                        { key: 'nursingBridge', title: '🟠 看護への接続', color: '#c05621' },
                      ].map(section => (
                        <div key={section.key} style={{
                          background: 'rgba(255,255,255,0.72)',
                          border: '1px solid rgba(107,70,193,0.18)',
                          borderRadius: 8,
                          padding: '8px 10px'
                        }}>
                          <div style={{fontWeight: 900, color: section.color, marginBottom: 5}}>
                            {section.title}
                          </div>
                          <ul style={{margin: 0, paddingLeft: 18}}>
                            {disease.basicScienceBridge[section.key].map((note, i) => (
                              <li key={i}>{note}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {disease.learningNotes && (
                  <div style={{
                    background: '#fffaf0',
                    border: '1.5px solid #fbd38d',
                    borderRadius: 10,
                    padding: '10px 12px',
                    marginBottom: 12,
                    fontSize: 11,
                    color: '#744210',
                    lineHeight: 1.7
                  }}>
                    <div style={{fontWeight: 900, marginBottom: 6}}>
                      💡 学習メモ：この疾患で見るポイント
                    </div>
                    <ul style={{margin: 0, paddingLeft: 18}}>
                      {disease.learningNotes.map((note, i) => (
                        <li key={i}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div style={{
                  fontSize: 10,
                  color: '#718096',
                  marginBottom: 10
                }}>
                  関連図が縦に長い場合は、PDF内で複数ページに分けて出力されます。
                </div>

                {/* 列ヘッダー */}
                <div className="col-headers">
                  {[
                    { label: '疾患・原因', color: t.primary, w: 148 },
                    { label: '', color: 'transparent', w: 30 },
                    { label: '病態生理', color: t.mid, w: 184 },
                    { label: '', color: 'transparent', w: 30 },
                    { label: '症 状', color: '#d69e2e', w: 168 },
                    { label: '', color: 'transparent', w: 30 },
                    { label: 'Gordonパターン', color: '#6b46c1', w: 175 },
                    { label: '', color: 'transparent', w: 30 },
                    { label: 'NANDA-I 看護診断', color: '#276749', w: 185 },
                  ].map((col, i) => (
                    <div key={i} className="col-header" style={{ width: col.w, minWidth: col.w, flexShrink: 0 }}>
                      {col.label && (
                        <>
                          <span className="col-header-dot" style={{ background: col.color }} />
                          {col.label}
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {/* フロー行 */}
                {diagramRows.map((row, i) => (
                  <FlowRow
                    key={row.id}
                    disease={disease}
                    index={i}
                    {...row}
                  />
                ))}

                <div style={{ textAlign: 'right', fontSize: 10, color: '#cbd5e0', marginTop: 8, paddingRight: 4 }}>
                  {diagramRows.length} フロー表示中
                </div>
              </div>
            )
          )}

          {/* ── NANDA-Iタブ ── */}
          {activeTab === 'nanda' && (
            <div className="nanda-scroll">
              <div style={{
                background: '#fffaf0',
                border: '1.5px solid #fbd38d',
                borderRadius: 10,
                padding: '10px 12px',
                marginBottom: 12,
                fontSize: 11,
                color: '#744210',
                lineHeight: 1.7
              }}>
                <div style={{fontWeight: 900, marginBottom: 4}}>⚠️ 学習用候補として使用してください</div>
                <div>
                  表示される看護診断は、選択された症状・生活障害に基づく学習用の候補です。
                  実際の看護診断は、患者の個別情報、検査値、治療方針、生活背景、心理社会的背景を統合して判断してください。
                </div>
                <div style={{marginTop: 6}}>
                  NOC/NICは、看護計画を考えるためのヒントとして提示しています。実際の看護目標・看護介入は、患者の状態、看護目標、施設方針、教員指導に基づいて学生自身が検討してください。
                </div>
              </div>
              {activeNandas.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📋</div>
                  <div className="empty-title">症状を選択すると看護診断候補が表示されます</div>
                  <div className="empty-desc">
                    左側の症状チェックボックスを選択すると、<br />
                    対応する看護診断候補が表示されます。
                  </div>
                  <button className="empty-cta" onClick={selectAll} style={{ background: t.gradient }}>
                    ✅ すべての症状を選択する
                  </button>
                </div>
              ) : (
                <>
                  <div className="nanda-summary">
                    <span style={{ fontWeight: 700, color: '#276749', fontSize: 14 }}>
                      {activeNandas.length} 件
                    </span>
                    の看護診断候補が表示されています。各カードをクリックして、根拠や関連する症状を確認してください。
                  </div>
                  {activeNandas.map(nanda => (
                    <NandaCard
                      key={nanda.id}
                      nanda={nanda}
                      disease={disease}
                      checkedSymptoms={checkedSymptoms}
                      isExpanded={expandedNanda === nanda.id}
                      onToggle={() => setExpandedNanda(expandedNanda === nanda.id ? null : nanda.id)}
                    />
                  ))}
                </>
              )}
            </div>
          )}

          {/* ガイドタブ */}
          {activeTab === 'guide' && (
            <div className="nanda-scroll" style={{padding: '20px 24px'}}>

              {/* タイトル */}
              <div style={{marginBottom: 24}}>
                <div style={{fontSize: 20, fontWeight: 900, color: '#1a365d', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8}}>
                  <span>📖</span> 看護過程（5ステップ）とこのアプリの位置づけ
                </div>
                <div style={{fontSize: 12, color: '#718096', lineHeight: 1.7}}>
                  看護過程（Nursing Process）は、科学的・系統的に患者の健康問題を解決するための思考プロセスです。<br />
                  アセスメント→看護診断→計画立案→実施→評価の5ステップを循環させる構造を持っています。
                </div>
              </div>

              {/* フロー図：看護過程全体 */}
              <div style={{background: 'linear-gradient(135deg, #ebf8ff, #e9d8fd)', borderRadius: 16, padding: '20px 24px', marginBottom: 24, border: '1px solid #bee3f8'}}>
                <div style={{fontSize: 11, fontWeight: 700, color: '#2c5282', letterSpacing: '0.08em', marginBottom: 16, textTransform: 'uppercase'}}>看護過程全体のサイクル</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap', rowGap: 12}}>
                  {[
                    { step: '①', label: 'アセスメント', sub: '情報収集・分析', color: '#2b6cb0', bg: '#ebf8ff', app: true },
                    { step: '②', label: '看護診断', sub: '健康問題の特定', color: '#276749', bg: '#f0fff4', app: true },
                    { step: '③', label: '計画立案', sub: '目標・介入の立案', color: '#744210', bg: '#fffbeb', app: false, hint: true },
                    { step: '④', label: '実施', sub: 'ケアの実践・記録', color: '#553c9a', bg: '#faf5ff', app: false },
                    { step: '⑤', label: '評価', sub: '目標達成度の確認', color: '#742a2a', bg: '#fff5f5', app: false },
                  ].map((item, i) => (
                    <React.Fragment key={i}>
                      <div style={{
                        background: item.bg,
                        border: `2px solid ${item.color}`,
                        borderRadius: 12,
                        padding: '12px 14px',
                        minWidth: 100,
                        position: 'relative',
                        boxShadow: item.app ? `0 0 0 3px ${item.color}30` : 'none',
                      }}>
                        <div style={{fontSize: 18, fontWeight: 900, color: item.color, lineHeight: 1}}>{item.step}</div>
                        <div style={{fontSize: 13, fontWeight: 700, color: item.color, marginTop: 4}}>{item.label}</div>
                        <div style={{fontSize: 10, color: '#718096', marginTop: 2}}>{item.sub}</div>
                        {item.app && (
                          <div style={{
                            position: 'absolute', top: -10, right: -6,
                            background: '#2b6cb0', color: 'white',
                            fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 6,
                            letterSpacing: '0.05em'
                          }}>アプリ対応</div>
                        )}
                        {item.hint && (
                          <div style={{
                            position: 'absolute', top: -10, right: -6,
                            background: '#d69e2e', color: 'white',
                            fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 6
                          }}>ヒントあり</div>
                        )}
                      </div>
                      {i < 4 && (
                        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 4px'}}>
                          <div style={{width: 24, height: 2, background: '#a0aec0'}} />
                          <div style={{width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '7px solid #a0aec0'}} />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                  <div style={{display: 'flex', alignItems: 'center', padding: '0 4px'}}>
                    <div style={{fontSize: 20, color: '#a0aec0', fontWeight: 700}}>↺</div>
                  </div>
                </div>
                <div style={{marginTop: 12, fontSize: 11, color: '#2c5282', background: 'rgba(255,255,255,0.6)', borderRadius: 8, padding: '8px 12px'}}>
                  <span style={{fontWeight: 700}}>アプリ対応：</span>アセスメント（情報分析）と看護診断（NANDA-I特定）を自動化。計画立案はNOC/NICのヒントに対応。実施・評価は学生が実習で実践。
                </div>
              </div>

              {/* アプリ内のフロー詳細 */}
              <div style={{marginBottom: 24}}>
                <div style={{fontSize: 14, fontWeight: 900, color: '#2b6cb0', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6}}>
                  <span>🔍</span> このアプリの関連図が示す各ステップの意味
                </div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                  {[
                    {
                      color: '#c0392b', bg: '#fff5f5', icon: '🧬',
                      title: '疾患・原因',
                      step: '① アセスメント（情報収集）',
                      desc: '「なぜこの疾患になったのか」の背景。生活習慣・大気・遺伝など多角的に見る。実習では病歴・家族歴・生活習慣の問診等から収集。'
                    },
                    {
                      color: '#b7791f', bg: '#fffbeb', icon: '🧬',
                      title: '病態生理',
                      step: '① アセスメント（情報分析）',
                      desc: '「疾患が何を起こしているのか」の山区。医学的知識を基盤に情報を分析・解釈する局面。相互の因果関係を理解することが看護診断の根拠になる。'
                    },
                    {
                      color: '#c0392b', bg: '#fff5f5', icon: '🧬',
                      title: '症状',
                      step: '① アセスメント（客観的・主観的情報）',
                      desc: '患者から実際に観察・問診・測定で得る情報。S情報（患者の言葉）とO情報（観察・検査数値）の両方を含む。このアプリのチェックボックスが該当する。'
                    },
                    {
                      color: '#553c9a', bg: '#faf5ff', icon: '📊',
                      title: 'Gordonの11パターン',
                      step: '① アセスメント（情報整理・構造化）',
                      desc: '収集した症状・生活機能情報をゴードンの11分類に整理する局面。「どの生活機能に変調があるか」を捉え、看護診断への橋渡しになる重要な工程。'
                    },
                    {
                      color: '#276749', bg: '#f0fff4', icon: '🎯',
                      title: 'NANDA-I 看護診断',
                      step: '② 看護診断（健康問題の特定）',
                      desc: 'アセスメントの結果を踏まえ、患者の健康問題をNANDA-Iの言語で名前をつける。「関連因子」を明確にし、優先順位を決める。アプリはNOC/NICのヒントも表示。'
                    },
                  ].map((item, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: 14, background: item.bg,
                      border: `1.5px solid ${item.color}30`,
                      borderLeft: `4px solid ${item.color}`,
                      borderRadius: 10, padding: '12px 16px',
                      alignItems: 'flex-start'
                    }}>
                      <div style={{fontSize: 22, flexShrink: 0, marginTop: 2}}>{item.icon}</div>
                      <div style={{flex: 1}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap'}}>
                          <span style={{fontSize: 14, fontWeight: 900, color: item.color}}>{item.title}</span>
                          <span style={{fontSize: 10, background: item.color, color: 'white', padding: '2px 8px', borderRadius: 20, fontWeight: 700}}>{item.step}</span>
                        </div>
                        <div style={{fontSize: 12, color: '#4a5568', lineHeight: 1.7}}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* この先に学生が行うこと */}
              <div style={{marginBottom: 20}}>
                <div style={{fontSize: 14, fontWeight: 900, color: '#744210', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6}}>
                  <span>✍️</span> アプリの先：学生が実習で実践する部分
                </div>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10}}>
                  {[
                    {
                      step: '③', title: '計画立案', color: '#744210', bg: '#fffbeb',
                      items: [
                        '看護目標の設定（短期・長期）',
                        '看護介入の具体的計画（NICを参考）',
                        '優先順位の決定（マズローの欲求階層等）',
                        '患者・家族参加型計画の立案',
                      ]
                    },
                    {
                      step: '④', title: '実施', color: '#553c9a', bg: '#faf5ff',
                      items: [
                        '計画した看護介入の実行',
                        '実施記録（経過記録）の作成',
                        '患者の反応・状態変化の観察',
                        '多職種連携（医師・ PT/OT・ST等）',
                      ]
                    },
                    {
                      step: '⑤', title: '評価', color: '#742a2a', bg: '#fff5f5',
                      items: [
                        '看護目標の達成度の確認',
                        '看護診断の妥当性の再検討',
                        '計画の修正・継続・終了の判断',
                        'アセスメントに戻るサイクル',
                      ]
                    },
                    {
                      step: '★', title: '関連図の全体像', color: '#1a365d', bg: '#ebf8ff',
                      items: [
                        '全ステップを観察可能な1枚の図にまとめる',
                        '「疾患→症状→問題→介入」の流れを視覚化',
                        '看護学校で指定される記録物の一つ',
                        '実習前の事前学習・実習中の思考整理に活用',
                      ]
                    },
                  ].map((block, i) => (
                    <div key={i} style={{
                      background: block.bg,
                      border: `1.5px solid ${block.color}30`,
                      borderRadius: 10, padding: '12px 14px'
                    }}>
                      <div style={{fontSize: 13, fontWeight: 900, color: block.color, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6}}>
                        <span style={{
                          width: 24, height: 24, borderRadius: '50%', background: block.color,
                          color: 'white', fontSize: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900
                        }}>{block.step}</span>
                        {block.title}
                      </div>
                      <ul style={{margin: 0, paddingLeft: 16}}>
                        {block.items.map((item, j) => (
                          <li key={j} style={{fontSize: 11, color: '#4a5568', lineHeight: 1.8}}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gordon 11パターン一覧 */}
              <div>
                <div style={{fontSize: 14, fontWeight: 900, color: '#553c9a', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6}}>
                  <span>📊</span> Gordonの機能的健康パターン11領域一覧
                </div>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6}}>
                  {[
                    { no: 1, name: '健康知覚―健康管理', desc: '健康に関する認知・管理行動' },
                    { no: 2, name: '栄養―代謝', desc: '食事摂取・消化吸収・体重・皮膚の状態' },
                    { no: 3, name: '排泄', desc: '排便・排尿のパターン・機能' },
                    { no: 4, name: '活動―運動', desc: '活動レベル・ADL・効果的な運動・心肺機能' },
                    { no: 5, name: '睡眠―休息', desc: '睡眠・休息・リラクゼーションのパターン' },
                    { no: 6, name: '認知―知覚', desc: '理解・記憶・意思決定・疼痛・感覚・言語' },
                    { no: 7, name: '自己知覚―自己概念', desc: '自己認識・ボディイメージ・自尊感・感情パターン' },
                    { no: 8, name: '役割―関係', desc: '家族・社会的役割・対人関係・コミュニケーション' },
                    { no: 9, name: 'セクシュアリティ―生殖', desc: '性機能・性意識・生殖機能のパターン' },
                    { no: 10, name: 'コーピング―ストレス耐性', desc: 'ストレス対処・サポートシステム・対処行動' },
                    { no: 11, name: '価値―信念', desc: '価値観・信念・宗教・スピリチュアリティ' },
                  ].map(p => (
                    <div key={p.no} style={{
                      display: 'flex', gap: 10, alignItems: 'flex-start',
                      background: '#faf5ff', border: '1px solid #e9d8fd',
                      borderRadius: 8, padding: '8px 12px'
                    }}>
                      <span style={{
                        width: 22, height: 22, borderRadius: '50%', background: '#553c9a',
                        color: 'white', fontSize: 10, fontWeight: 900,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                      }}>{p.no}</span>
                      <div>
                        <div style={{fontSize: 12, fontWeight: 700, color: '#44337a'}}>{p.name}</div>
                        <div style={{fontSize: 10, color: '#718096', marginTop: 1}}>{p.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* ── FOOTER ── */}
      <footer className="app-footer">
        香川大学医学部看護学科 ｜ 看護関連図・看護過程 学習支援アプリ Ver.12 ｜ NANDA-Iを参考にした学習用候補 ｜ Gordon's Functional Health Patterns 対応
      </footer>
    </div>
  );
}



export default App;
