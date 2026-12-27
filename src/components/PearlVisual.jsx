// Precision inline SVG clinical visuals for Bedside Pearls (ICP waveform & EVD zeroing)

export function PearlVisual({ visualType, revealed }) {
  if (visualType === 'icp_waveform') {
    return (
      <figure className="pearl-visual-card">
        <svg viewBox="0 0 440 152" className="pearl-svg" role="img" aria-label="Comparison of normal ICP compliance waveform versus abnormal P2 greater than P1 waveform">
          {/* Titles with generous vertical clearance above waveforms */}
          <text x="111" y="18" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-secondary)">
            Normal Compliance (P1 &gt; P2 &gt; P3)
          </text>
          <text x="329" y="18" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
            This Patient (P2 &gt; P1 — Low Compliance)
          </text>

          {/* Baseline grids */}
          <line x1="16" y1="122" x2="206" y2="122" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="234" y1="122" x2="424" y2="122" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="2 3" />

          {/* Left: Normal compliance P1 > P2 > P3 */}
          <path
            d="M18 118 L42 118 L56 56 L70 90 L86 76 L104 100 L118 94 L142 118 L166 118 L180 60 L194 92 L206 82"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="56" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">P1</text>
          <text x="86" y="68" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--accent)">P2</text>
          <text x="118" y="86" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--accent)">P3</text>

          {/* Divider */}
          <line x1="220" y1="14" x2="220" y2="136" stroke="var(--border)" strokeWidth="1" />

          {/* Right: Exhausted compliance P2 > P1 */}
          <path
            d="M236 114 L256 114 L270 72 L282 82 L302 48 L328 84 L340 80 L364 114 L382 114 L396 72 L416 50"
            fill="none"
            stroke="var(--danger)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="270" y="64" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--danger)">P1</text>
          <text x="302" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">P2 ↑</text>
          <text x="340" y="72" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--danger)">P3</text>

          <text x="111" y="140" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">
            Mean ICP: 12 mmHg (Buffered)
          </text>
          <text x="329" y="140" textAnchor="middle" fontSize="9" fontWeight="600" fill={revealed ? 'var(--danger)' : 'var(--ink-muted)'}>
            Mean ICP: 17 mmHg {revealed ? '— Steep Monro-Kellie Inflection' : '(Current Monitor)'}
          </text>
        </svg>
      </figure>
    );
  }

  if (visualType === 'evd_schematic') {
    return (
      <figure className="pearl-visual-card">
        <svg viewBox="0 0 440 128" className="pearl-svg" role="img" aria-label="EVD zeroing level at external auditory meatus">
          <circle cx="88" cy="54" r="24" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="1.8" />
          <circle cx="94" cy="58" r="4" fill="var(--accent)" />
          <line x1="94" y1="58" x2="292" y2="58" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" />
          <text x="88" y="96" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ink-secondary)">Foramen of Monro</text>
          <text x="88" y="108" textAnchor="middle" fontSize="8.5" fill="var(--ink-muted)">(External Auditory Meatus)</text>

          <line x1="304" y1="16" x2="304" y2="114" stroke="var(--diag-stroke)" strokeWidth="3" />
          <rect x="292" y="52" width="24" height="12" rx="3" fill="var(--accent)" />
          <text x="304" y="61" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">0</text>
          <rect x="294" y="22" width="20" height="22" rx="4" fill="var(--diag-csf)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="322" y="36" fontSize="9" fontWeight="600" fill="var(--accent)">+15 cmH₂O (~11 mmHg)</text>
          <text x="322" y="61" fontSize="9" fontWeight="600" fill="var(--ink-secondary)">Laser-level 0 to Tragus</text>
          <text x="322" y="88" fontSize="8.8" fill="var(--danger)">1.36 cm height error = 1 mmHg</text>
          <text x="322" y="101" fontSize="8.5" fill="var(--ink-muted)">Always clamp EVD before HOB change</text>
        </svg>
      </figure>
    );
  }

  return null;
}
