import { useState } from "react";

const referenceConfig = {
  1: { id: 1, page: 3 },
  2: { id: 2, page: 5 },
  3: { id: 3, page: 15 }, // internal PDF page 15
};

function App() {
  // Start on first page, no highlight
  const [pdfPage, setPdfPage] = useState(1);
  const [activeRef, setActiveRef] = useState(null);

  const handleRefClick = (id) => {
    const ref = referenceConfig[id];
    if (!ref) return;
    setPdfPage(ref.page);
    setActiveRef((prev) => (prev === id ? null : id));
  };

  const pdfSrc = `/Maersk_Q2_2025_Interim_Report.pdf?page=${pdfPage}#page=${pdfPage}&zoom=125`;
  const isHighlightVisible = pdfPage === 15 && activeRef === 3;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Maersk Q2 2025 – EBITDA Analysis</h1>
       
      </header>

      <main className="layout">
        {/* LEFT: PDF */}
        <section className="panel pdf-panel">
          <div className="panel-header">
            <h2>Financials – Maersk Q2 2025 Interim Report</h2>
            <span className="page-indicator">Page {pdfPage}</span>
          </div>

          <div className="pdf-wrapper">
            <iframe
              key={pdfPage}
              title="Maersk Q2 2025 Interim Report"
              src={pdfSrc}
              className="pdf-frame"
            />
            {isHighlightVisible && <div className="highlight-box" />}
          </div>
        </section>

        {/* RIGHT: TEXT */}
        <section className="panel text-panel">
          <h2>Analysis</h2>
          <p>
            No extraordinary or one-off items affecting EBITDA were reported in
            Maersk’s Q2 2025 results. The report explicitly notes that EBITDA
            improvements stemmed from operational performance — including volume
            growth, cost control, and margin improvement across Ocean, Logistics
            &amp; Services, and Terminals segments{" "}
            <RefTag id={1} onClick={handleRefClick} />{" "}
            <RefTag id={2} onClick={handleRefClick} />.
          </p>
          <p>
            Gains or losses from asset sales, which could qualify as
            extraordinary items, are shown separately under EBIT and not
            included in EBITDA. The gain on sale of non-current assets was USD
            25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but
            these affect EBIT, not EBITDA{" "}
            <RefTag id={3} onClick={handleRefClick} />. Hence, Q2 2025 EBITDA
            reflects core operating activities without one-off extraordinary
            adjustments.
          </p>

          <h3>Findings</h3>
          <ul>
            <li>
              <strong>Page 3 — Highlights Q2 2025</strong> — EBITDA increase
              (USD 2.3 bn vs USD 2.1 bn prior year) is attributed to operational
              improvements; there is no mention of extraordinary or one-off
              items. <RefTag id={1} onClick={handleRefClick} />
            </li>
            <li>
              <strong>Page 5 — Review Q2 2025</strong> — EBITDA rise is driven
              by higher revenue and cost control across all segments; no
              extraordinary gains or losses are included.{" "}
              <RefTag id={2} onClick={handleRefClick} />
            </li>
            <li>
              <strong>Page 15 — Condensed Income Statement</strong> — “Gain on
              sale of non-current assets, etc.” of USD 25 m (vs USD 208 m prior
              year) is reported separately below EBITDA and therefore does not
              form part of EBITDA.{" "}
              <RefTag id={3} onClick={handleRefClick} />
            </li>
          </ul>

          <h3>Supporting evidence</h3>
          <ol className="support-list">
            <li>
              <strong>[1] Page 3 — Highlights Q2 2025:</strong> Describes that
              EBITDA of USD 2.3 bn (USD 2.1 bn) is driven by volume and revenue
              growth in Ocean, margin improvements in Logistics &amp; Services,
              and top line growth in Terminals.{" "}
              
            </li>
            <li>
              <strong>[2] Page 5 — Review Q2 2025:</strong> Explains that
              EBITDA increased to USD 2.3 bn, driven by higher revenue and cost
              management, with Ocean, Logistics &amp; Services, and Terminals
              all contributing. 
            </li>
            <li>
              <strong>[3] Page 15 — Condensed Income Statement:</strong>{" "}
              Summarises that “Gain on sale of non-current assets, etc., net 25
              (208) … Profit before depreciation, amortisation and impairment
              losses, etc. (EBITDA) 2,298”, meaning these gains impact EBIT but
              not EBITDA. 
            </li>
          </ol>
        </section>
      </main>
    </div>
  );
}

function RefTag({ id, onClick }) {
  return (
    <button
      type="button"
      className="ref-pill clickable"
      onClick={() => onClick(id)}
    >
      [{id}]
    </button>
  );
}

export default App;
