// Anatomically accurate, radiologic-orientation vector neuroanatomy schematics
// for all 8 localization cases. Clean neutral baseline before reveal;
// crimson lesion zone + teal vascular territory + labeled callouts after reveal.
// All callouts sit strictly within viewBox 0..480 x 0..268 with zero edge clipping.

export function AnatomyDiagram({ diagramId, revealed, attribution }) {
  return (
    <figure className="anatomy-figure">
      <div className="anatomy-svg-frame">
        {diagramId === 'lateral_medulla' && <LateralMedullaSvg revealed={revealed} />}
        {diagramId === 'pons_one_and_half' && <PonsOneAndHalfSvg revealed={revealed} />}
        {diagramId === 'percheron_thalamus' && <PercheronSvg revealed={revealed} />}
        {diagramId === 'vein_of_labbe' && <VeinOfLabbeSvg revealed={revealed} />}
        {diagramId === 'fetal_pca' && <FetalPcaSvg revealed={revealed} />}
        {diagramId === 'midbrain_claude' && <MidbrainClaudeSvg revealed={revealed} />}
        {diagramId === 'anterior_choroidal' && <AnteriorChoroidalSvg revealed={revealed} />}
        {diagramId === 'deep_venous_system' && <DeepVenousSvg revealed={revealed} />}
        {diagramId === 'medial_medulla' && <MedialMedullaSvg revealed={revealed} />}
        {diagramId === 'lateral_pons_aica' && <LateralPonsAicaSvg revealed={revealed} />}
        {diagramId === 'pca_splenium' && <PcaSpleniumSvg revealed={revealed} />}
        {diagramId === 'heubner_caudate' && <HeubnerCaudateSvg revealed={revealed} />}
        {diagramId === 'sss_parasagittal' && <SssParasagittalSvg revealed={revealed} />}
        {diagramId === 'azygos_aca' && <AzygosAcaSvg revealed={revealed} />}
      </div>
      <figcaption className="anatomy-caption">
        <span className="anatomy-caption-status">
          {revealed
            ? 'Lesion & territory highlighted (radiologic orientation)'
            : 'Reference anatomy — predict side, structure & territory before reveal'}
        </span>
        <span className="anatomy-attribution">{attribution}</span>
      </figcaption>
    </figure>
  );
}

function OrientationBar({ top = 'ANT (Ventral)', bottom = 'POST (Dorsal)', left = 'R', right = 'L' }) {
  return (
    <g className="svg-orient" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--ink-muted)">
      <text x="240" y="16" textAnchor="middle" fontWeight="600">{top}</text>
      <text x="240" y="258" textAnchor="middle" fontWeight="600">{bottom}</text>
      <rect x="8" y="22" width="22" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="19" y="34" textAnchor="middle" fontWeight="700">{left}</text>
      <rect x="450" y="22" width="22" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="461" y="34" textAnchor="middle" fontWeight="700">{right}</text>
    </g>
  );
}

/* 1. Axial Rostral Medulla — Right Wallenberg (radiologic: R on viewer's left, Ant at top) */
function LateralMedullaSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial cross-section of rostral medulla">
      <OrientationBar />
      <g transform="translate(30, 4)">
        {/* Medulla outer contour */}
        <path
          d="M150 48 C178 36, 242 36, 270 48 C312 66, 332 104, 326 144 C320 184, 286 210, 246 202 L210 182 L174 202 C134 210, 100 184, 94 144 C88 104, 108 66, 150 48 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="2"
        />
        {/* 4th ventricle dorsal */}
        <path d="M174 202 L210 178 L246 202" fill="none" stroke="var(--diag-stroke)" strokeWidth="1.6" />
        <text x="210" y="220" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">4th Ventricle</text>

        {/* Pyramids (ventral) */}
        <ellipse cx="188" cy="68" rx="18" ry="12" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <ellipse cx="232" cy="68" rx="18" ry="12" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        {/* Inferior Olives */}
        <path d="M138 92 C152 84, 168 96, 158 112 C148 122, 134 114, 138 92 Z" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <path d="M282 92 C268 84, 252 96, 262 112 C272 122, 286 114, 282 92 Z" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        {/* Medial lemnisci */}
        <rect x="197" y="88" width="9" height="44" rx="4" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1" />
        <rect x="214" y="88" width="9" height="44" rx="4" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1" />
        {/* ICPs dorsolateral */}
        <ellipse cx="122" cy="156" rx="22" ry="16" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <ellipse cx="298" cy="156" rx="22" ry="16" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.2" />

        <text x="210" y="49" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">Pyramids (CST)</text>
        <text x="210" y="150" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">ML</text>

        {revealed && (
          <g className="diag-reveal">
            {/* Right dorsolateral PICA/VA lesion zone (viewer left) */}
            <path
              d="M100 112 C126 106, 158 120, 166 152 C170 174, 154 192, 128 190 C102 184, 92 152, 100 112 Z"
              fill="var(--diag-lesion-fill)"
              stroke="var(--diag-lesion)"
              strokeWidth="2.2"
              strokeDasharray="4 2"
            />
            <circle cx="136" cy="134" r="4.5" fill="var(--diag-lesion)" />
            <circle cx="118" cy="146" r="4.5" fill="var(--diag-lesion)" />
            <circle cx="124" cy="166" r="4.5" fill="var(--diag-lesion)" />

            {/* Left-aligned callouts inside x >= -22 (actual SVG x >= 8) */}
            <line x1="114" y1="142" x2="64" y2="86" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="88" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Spinal V + STT</text>

            <line x1="132" y1="134" x2="72" y2="134" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="132" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Symp. Fibers +</text>
            <text x="-20" y="144" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Nuc. Ambiguus</text>

            <line x1="120" y1="168" x2="70" y2="196" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="198" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">ICP &amp; Vestibular</text>

            {/* PICA territory tag on right */}
            <rect x="304" y="48" width="136" height="24" rx="5" fill="var(--diag-territory-bg)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="372" y="63" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--accent)">R PICA / V4 Territory</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 2. Axial Caudal Pons — Right One-and-a-Half / Eight-and-a-Half Syndrome */
function PonsOneAndHalfSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial cross-section of caudal pons">
      <OrientationBar />
      <g transform="translate(30, 4)">
        <path
          d="M116 74 C144 40, 276 40, 304 74 C334 108, 330 162, 294 188 C264 206, 240 202, 210 184 C180 202, 156 206, 126 188 C90 162, 86 108, 116 74 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="2"
        />
        <path d="M104 128 Q210 116 316 128" fill="none" stroke="var(--diag-stroke)" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="210" y="88" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">Basis Pontis (CST)</text>
        <text x="210" y="220" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">4th Ventricle</text>

        <rect x="197" y="156" width="9" height="16" rx="3" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.1" />
        <rect x="214" y="156" width="9" height="16" rx="3" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.1" />
        <circle cx="182" cy="170" r="8" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <circle cx="238" cy="170" r="8" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <ellipse cx="172" cy="148" rx="12" ry="8" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1" />
        <ellipse cx="248" cy="148" rx="12" ry="8" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1" />
        <path d="M168 176 C174 186, 192 186, 192 168" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" />
        <path d="M252 176 C246 186, 228 186, 228 168" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" />

        {revealed && (
          <g className="diag-reveal">
            <ellipse
              cx="186"
              cy="162"
              rx="28"
              ry="24"
              fill="var(--diag-lesion-fill)"
              stroke="var(--diag-lesion)"
              strokeWidth="2.2"
              strokeDasharray="4 2"
            />
            <line x1="176" y1="168" x2="72" y2="178" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="176" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R CN VI Nuc</text>
            <text x="-20" y="188" textAnchor="start" fontSize="9" fill="var(--diag-lesion)">+ CN VII Genu</text>

            <line x1="170" y1="146" x2="72" y2="128" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="131" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R PPRF</text>

            <line x1="204" y1="158" x2="328" y2="132" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="334" y="135" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R MLF (R INO)</text>

            <rect x="298" y="42" width="144" height="24" rx="5" fill="var(--diag-territory-bg)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="370" y="57" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--accent)">Basilar Paramedian Perf.</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 3. Axial Thalamic / Upper Midbrain Schematic — Artery of Percheron */
function PercheronSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Bilateral thalami and P1 perforator schematic">
      <OrientationBar top="SUPERIOR / THALAMI" bottom="BASILAR TIP / P1" />
      <g transform="translate(30, 4)">
        <ellipse cx="164" cy="102" rx="44" ry="52" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="1.8" />
        <ellipse cx="256" cy="102" rx="44" ry="52" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="1.8" />
        <rect x="206" y="64" width="8" height="72" rx="4" fill="var(--diag-csf)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <text x="210" y="42" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">3rd Ventricle</text>

        <path d="M210 232 V190" stroke="var(--diag-vessel)" strokeWidth="5" strokeLinecap="round" />
        <path d="M210 192 C188 188, 152 184, 118 194" stroke="var(--diag-vessel)" strokeWidth="3.2" fill="none" />
        <path d="M210 192 C232 188, 268 184, 302 194" stroke="var(--diag-vessel)" strokeWidth="3.2" fill="none" />
        <text x="134" y="210" fontSize="9" fill="var(--ink-muted)">R P1 / PCA</text>
        <text x="256" y="210" fontSize="9" fill="var(--ink-muted)">L P1 / PCA</text>
        <text x="220" y="228" fontSize="9" fill="var(--ink-muted)">Basilar</text>

        {revealed && (
          <g className="diag-reveal">
            <ellipse cx="184" cy="104" rx="22" ry="30" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2" strokeDasharray="4 2" />
            <ellipse cx="236" cy="104" rx="22" ry="30" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2" strokeDasharray="4 2" />
            <path d="M188 188 C192 164, 206 154, 210 144" stroke="var(--diag-lesion)" strokeWidth="2.8" fill="none" />
            <path d="M210 144 C202 132, 192 122, 186 112" stroke="var(--diag-lesion)" strokeWidth="2.2" fill="none" />
            <path d="M210 144 C218 132, 228 122, 234 112" stroke="var(--diag-lesion)" strokeWidth="2.2" fill="none" />

            <line x1="176" y1="90" x2="94" y2="74" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="72" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Bilateral</text>
            <text x="-20" y="84" textAnchor="start" fontSize="9" fill="var(--diag-lesion)">Paramedian Thalami</text>

            <line x1="205" y1="158" x2="314" y2="154" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="318" y="152" textAnchor="start" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Single-Trunk</text>
            <text x="318" y="164" textAnchor="start" fontSize="9" fill="var(--diag-lesion)">Artery of Percheron</text>
            <text x="318" y="176" textAnchor="start" fontSize="8.5" fill="var(--ink-muted)">(+ rostral midbrain)</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 4. Lateral Left Hemisphere — Vein of Labbe */
function VeinOfLabbeSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Lateral view of left cerebral hemisphere and superficial veins">
      <OrientationBar top="SUPERIOR (SSS)" bottom="INFERIOR / TENTORIUM" left="ANT" right="POST" />
      <g transform="translate(30, 4)">
        <path
          d="M90 132 C86 80, 134 44, 212 44 C284 44, 336 78, 336 128 C336 164, 310 192, 266 196 C234 198, 212 194, 186 196 C144 198, 126 178, 138 158 C110 160, 92 150, 90 132 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="2"
        />
        <path d="M138 152 C164 134, 198 122, 232 114" fill="none" stroke="var(--diag-stroke)" strokeWidth="1.6" />
        <path d="M112 52 C170 30, 260 30, 326 78" fill="none" stroke="var(--diag-vein)" strokeWidth="3.5" />
        <path d="M336 146 C310 184, 266 198, 224 204" fill="none" stroke="var(--diag-vein)" strokeWidth="3.8" />
        <path d="M214 42 C210 74, 206 96, 196 122" fill="none" stroke="var(--diag-vein)" strokeWidth="2.2" />
        <path d="M144 150 C168 134, 198 122, 228 116" fill="none" stroke="var(--diag-vein)" strokeWidth="2.2" />
        <path
          d="M226 118 C248 136, 268 164, 274 194"
          fill="none"
          stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vein)'}
          strokeWidth={revealed ? '4' : '2.4'}
        />

        <text x="210" y="34" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">Superior Sagittal Sinus</text>
        <text x="190" y="76" fontSize="8.8" fill="var(--ink-muted)">Vein of Trolard</text>
        <text x="122" y="114" fontSize="9" fill="var(--ink-muted)">Frontal</text>
        <text x="282" y="116" fontSize="9" fill="var(--ink-muted)">Occipital</text>

        {revealed && (
          <g className="diag-reveal">
            <ellipse cx="246" cy="162" rx="34" ry="22" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" strokeDasharray="4 2" />
            <line x1="258" y1="146" x2="342" y2="104" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="346" y="102" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Vein of Labbé</text>
            <text x="346" y="114" fontSize="8.8" fill="var(--diag-lesion)">Thrombosis</text>

            <line x1="234" y1="176" x2="146" y2="218" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="142" y="218" textAnchor="end" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Temporal Hemorrhagic</text>
            <text x="142" y="230" textAnchor="end" fontSize="8.8" fill="var(--diag-lesion)">Edema + Meyer’s Loop</text>

            <text x="316" y="214" fontSize="9" fontWeight="600" fill="var(--accent)">L Transverse Sinus</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 5. Circle of Willis — Right Fetal PCA */
function FetalPcaSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Circle of Willis schematic showing persistent fetal PCA">
      <OrientationBar top="ANTERIOR (ACA)" bottom="POSTERIOR (Basilar)" left="R" right="L" />
      <g transform="translate(30, 4)">
        <path d="M180 112 L192 66 L186 34" stroke="var(--diag-vessel)" strokeWidth="3" fill="none" />
        <path d="M240 112 L228 66 L234 34" stroke="var(--diag-vessel)" strokeWidth="3" fill="none" />
        <line x1="192" y1="68" x2="228" y2="68" stroke="var(--diag-vessel)" strokeWidth="2.8" />
        <path d="M180 112 L106 102" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vessel)'} strokeWidth="3.6" />
        <path d="M240 112 L314 102" stroke="var(--diag-vessel)" strokeWidth="3.6" />
        <circle cx="180" cy="112" r="7" fill={revealed ? 'var(--diag-lesion)' : 'var(--diag-vessel)'} />
        <circle cx="240" cy="112" r="7" fill="var(--diag-vessel)" />
        <path d="M210 232 V176" stroke="var(--diag-vessel)" strokeWidth="4.4" />
        <path d="M210 176 L246 164 L310 184" stroke="var(--diag-vessel)" strokeWidth="3.2" fill="none" />
        <path d="M240 118 L244 164" stroke="var(--diag-vessel)" strokeWidth="1.8" strokeDasharray="3 2" />
        <path d="M180 118 C176 146, 162 166, 108 184" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vessel)'} strokeWidth="3.6" fill="none" />
        <path d="M210 176 L176 162" stroke="var(--ink-muted)" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.6" />

        <text x="122" y="92" fontSize="9.2" fill="var(--ink-muted)">R MCA</text>
        <text x="278" y="92" fontSize="9.2" fill="var(--ink-muted)">L MCA</text>
        <text x="284" y="198" fontSize="9.2" fill="var(--ink-muted)">L PCA (Basilar)</text>
        <text x="220" y="224" fontSize="9" fill="var(--ink-muted)">Basilar</text>

        {revealed && (
          <g className="diag-reveal">
            <circle cx="180" cy="112" r="14" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2" />
            <text x="-18" y="138" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R ICA Occlusion</text>
            <text x="-18" y="150" fontSize="8.8" fill="var(--diag-lesion)">→ R MCA + R PCA</text>
            <text x="-18" y="198" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R Fetal PCA (PComA)</text>
            <text x="136" y="182" fontSize="8.5" fontWeight="600" fill="var(--accent)">Absent R P1</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 6. Axial Midbrain — Left Claude Syndrome */
function MidbrainClaudeSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial cross-section of midbrain at superior colliculus">
      <OrientationBar />
      <g transform="translate(30, 4)">
        <path
          d="M114 82 C126 52, 166 44, 196 68 L210 82 L224 68 C254 44, 294 52, 306 82 C318 114, 302 152, 282 178 C264 202, 236 212, 210 200 C184 212, 156 202, 138 178 C118 152, 102 114, 114 82 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="2"
        />
        <path d="M124 88 C144 68, 174 68, 192 92" fill="none" stroke="var(--diag-stroke)" strokeWidth="2" />
        <path d="M296 88 C276 68, 246 68, 228 92" fill="none" stroke="var(--diag-stroke)" strokeWidth="2" />
        <circle cx="176" cy="126" r="18" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.4" />
        <circle cx="244" cy="126" r="18" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.4" />
        <circle cx="210" cy="166" r="6" fill="var(--diag-csf)" stroke="var(--diag-stroke)" strokeWidth="1.4" />
        <path d="M204 152 C194 134, 192 108, 202 78" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeDasharray="3 2" />
        <path d="M216 152 C226 134, 228 108, 218 78" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeDasharray="3 2" />

        <text x="148" y="64" textAnchor="middle" fontSize="8.8" fill="var(--ink-muted)">R Peduncle</text>
        <text x="272" y="64" textAnchor="middle" fontSize="8.8" fill="var(--ink-muted)">L Peduncle (Spared)</text>
        <text x="210" y="186" textAnchor="middle" fontSize="8.8" fill="var(--ink-muted)">Aqueduct</text>

        {revealed && (
          <g className="diag-reveal">
            <ellipse cx="238" cy="126" rx="26" ry="24" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" strokeDasharray="4 2" />
            <line x1="258" y1="120" x2="324" y2="104" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="328" y="102" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">L Red Nuc / SCP</text>
            <text x="328" y="114" fontSize="8.8" fill="var(--diag-lesion)">→ R Limb Ataxia</text>

            <line x1="224" y1="106" x2="324" y2="146" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="328" y="146" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">L CN III Fascicle</text>
            <text x="328" y="158" fontSize="8.8" fill="var(--diag-lesion)">→ L Pupil-Involving III</text>

            <rect x="-18" y="194" width="134" height="24" rx="5" fill="var(--diag-territory-bg)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="49" y="209" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--accent)">P1 Paramedian Perf.</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 7. Axial Internal Capsule — Left Anterior Choroidal Artery */
function AnteriorChoroidalSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial schematic of internal capsule and deep gray nuclei">
      <OrientationBar />
      <g transform="translate(30, 4)">
        <ellipse cx="210" cy="128" rx="134" ry="96" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="2" />
        <line x1="210" y1="34" x2="210" y2="222" stroke="var(--diag-stroke)" strokeWidth="1" strokeDasharray="3 3" />

        <ellipse cx="186" cy="86" rx="12" ry="18" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />
        <polygon points="164,106 134,126 164,148" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />
        <ellipse cx="188" cy="154" rx="16" ry="24" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />

        <ellipse cx="234" cy="86" rx="12" ry="18" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />
        <polygon points="256,106 286,126 256,148" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />
        <ellipse cx="232" cy="154" rx="16" ry="24" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />

        <text x="148" y="92" fontSize="8.8" fill="var(--ink-muted)">Lentiform</text>
        <text x="156" y="182" fontSize="8.8" fill="var(--ink-muted)">Thalamus</text>
        <text x="260" y="88" fontSize="8.8" fill="var(--ink-muted)">Caudate</text>

        {revealed && (
          <g className="diag-reveal">
            <path d="M242 126 L262 152 L254 174 L236 160 Z" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" />
            <line x1="254" y1="154" x2="346" y2="146" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="350" y="142" fontSize="9.3" fontWeight="600" fill="var(--diag-lesion)">L PLIC + LGN</text>
            <text x="350" y="154" fontSize="8.6" fill="var(--diag-lesion)">(Left AChA)</text>
            <text x="350" y="166" fontSize="8.4" fill="var(--ink-muted)">Cortex spared</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 8. Deep Cerebral Venous System — ICV / Vein of Galen / Straight Sinus */
function DeepVenousSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Sagittal schematic of deep cerebral venous system">
      <OrientationBar top="SUPERIOR" bottom="TENTORIUM / TORCULA" left="ANT" right="POST" />
      <g transform="translate(30, 4)">
        <path
          d="M84 146 C84 78, 140 38, 224 40 C300 42, 344 88, 344 142 C344 178, 314 202, 272 204 L216 196 L154 186 C108 184, 84 168, 84 146 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="1.8"
        />
        <ellipse cx="198" cy="128" rx="40" ry="26" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.4" />
        <text x="198" y="132" textAnchor="middle" fontSize="9.2" fill="var(--ink-muted)">Thalami / Deep Nuclei</text>

        <path d="M168 106 C192 98, 218 104, 240 120" fill="none" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vein)'} strokeWidth={revealed ? '4' : '2.8'} />
        <path d="M240 120 C252 128, 258 134, 266 138" fill="none" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vein)'} strokeWidth={revealed ? '5' : '3.5'} />
        <path d="M266 138 L334 176" fill="none" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vein)'} strokeWidth={revealed ? '5' : '3.8'} />
        <path d="M104 64 C166 28, 276 32, 336 174" fill="none" stroke="var(--diag-vein)" strokeWidth="3.2" opacity="0.7" />

        {revealed && (
          <g className="diag-reveal">
            <ellipse cx="198" cy="128" rx="44" ry="30" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" strokeDasharray="4 2" />
            <line x1="202" y1="102" x2="156" y2="66" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-18" y="68" textAnchor="start" fontSize="9.3" fontWeight="600" fill="var(--diag-lesion)">Internal Cerebral Veins</text>

            <line x1="256" y1="130" x2="324" y2="96" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="328" y="96" fontSize="9.3" fontWeight="600" fill="var(--diag-lesion)">Vein of Galen</text>

            <line x1="300" y1="158" x2="334" y2="210" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="334" y="224" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Hyperdense Straight Sinus</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 9. Axial Rostral Medulla — Right Medial Medullary (Dejerine / ASA) */
function MedialMedullaSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial cross-section of medulla highlighting right medial medullary syndrome">
      <OrientationBar />
      <g transform="translate(30, 4)">
        <path
          d="M150 48 C178 36, 242 36, 270 48 C312 66, 332 104, 326 144 C320 184, 286 210, 246 202 L210 182 L174 202 C134 210, 100 184, 94 144 C88 104, 108 66, 150 48 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="2"
        />
        <ellipse cx="188" cy="68" rx="18" ry="12" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <ellipse cx="232" cy="68" rx="18" ry="12" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <rect x="197" y="88" width="9" height="46" rx="4" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1" />
        <rect x="214" y="88" width="9" height="46" rx="4" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1" />
        <path d="M138 92 C152 84, 168 96, 158 112 C148 122, 134 114, 138 92 Z" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <path d="M282 92 C268 84, 252 96, 262 112 C272 122, 286 114, 282 92 Z" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <text x="210" y="220" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">4th Ventricle</text>
        <text x="282" y="154" fontSize="8.8" fill="var(--ink-muted)">Lateral Medulla (Spared)</text>

        {revealed && (
          <g className="diag-reveal">
            {/* Right paramedian pyramid + ML + CN XII rootlets (viewer left of midline) */}
            <path
              d="M170 50 L209 50 L209 156 L184 150 L170 112 Z"
              fill="var(--diag-lesion-fill)"
              stroke="var(--diag-lesion)"
              strokeWidth="2.2"
              strokeDasharray="4 2"
            />
            <line x1="176" y1="68" x2="78" y2="66" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="64" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R Pyramid (CST)</text>
            <text x="-20" y="76" fontSize="8.6" fill="var(--diag-lesion)">→ L Hemiparesis</text>

            <line x1="196" y1="112" x2="78" y2="122" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="122" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R Medial Lemniscus</text>
            <text x="-20" y="134" fontSize="8.6" fill="var(--diag-lesion)">→ L Vib/Prop Loss</text>

            <line x1="186" y1="146" x2="78" y2="180" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="182" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">R CN XII Rootlets</text>
            <text x="-20" y="194" fontSize="8.6" fill="var(--diag-lesion)">→ Tongue Deviates R</text>

            <rect x="300" y="48" width="140" height="24" rx="5" fill="var(--diag-territory-bg)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="370" y="63" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--accent)">Anterior Spinal Artery</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 10. Axial Caudal Pons — Left Lateral Pontine (AICA) Syndrome */
function LateralPonsAicaSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial cross-section of caudal pons showing left AICA territory">
      <OrientationBar />
      <g transform="translate(30, 4)">
        <path
          d="M116 74 C144 40, 276 40, 304 74 C334 108, 330 162, 294 188 C264 206, 240 202, 210 184 C180 202, 156 206, 126 188 C90 162, 86 108, 116 74 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="2"
        />
        <path d="M104 128 Q210 116 316 128" fill="none" stroke="var(--diag-stroke)" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="210" y="86" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">Basis Pontis</text>
        <text x="210" y="220" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">4th Ventricle</text>
        <circle cx="152" cy="156" r="10" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />
        <circle cx="268" cy="156" r="10" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.1" />

        {revealed && (
          <g className="diag-reveal">
            {/* Left dorsolateral caudal pons (viewer right) */}
            <path
              d="M254 120 C286 116, 316 130, 318 160 C314 184, 286 196, 256 186 C244 170, 244 138, 254 120 Z"
              fill="var(--diag-lesion-fill)"
              stroke="var(--diag-lesion)"
              strokeWidth="2.2"
              strokeDasharray="4 2"
            />
            <line x1="290" y1="138" x2="342" y2="106" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="346" y="102" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">L CN VII Nuc/Fasc.</text>
            <text x="346" y="114" fontSize="8.6" fill="var(--diag-lesion)">→ L Complete Facial</text>

            <line x1="306" y1="158" x2="342" y2="154" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="346" y="152" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">L CN VIII + Labyrinth</text>
            <text x="346" y="164" fontSize="8.6" fill="var(--diag-lesion)">→ Sudden L Deafness</text>

            <line x1="282" y1="180" x2="342" y2="202" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="346" y="200" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Spinal V + STT + MCP</text>

            <rect x="-18" y="48" width="128" height="24" rx="5" fill="var(--diag-territory-bg)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="46" y="63" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--accent)">Left AICA Territory</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 11. Axial Occipital + Splenium Disconnection — Alexia Without Agraphia */
function PcaSpleniumSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial brain schematic of left PCA and splenium disconnection">
      <OrientationBar />
      <g transform="translate(30, 4)">
        <ellipse cx="210" cy="128" rx="134" ry="96" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="2" />
        <line x1="210" y1="34" x2="210" y2="222" stroke="var(--diag-stroke)" strokeWidth="1" strokeDasharray="3 3" />
        {/* Splenium of corpus callosum */}
        <path d="M174 148 Q210 132 246 148 Q210 162 174 148 Z" fill="var(--diag-tract)" stroke="var(--diag-stroke)" strokeWidth="1.4" />
        {/* Intact Left Angular Gyrus */}
        <circle cx="294" cy="144" r="16" fill="var(--diag-nucleus)" stroke="var(--accent)" strokeWidth="1.4" />
        <text x="294" y="147" textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--accent)">Ang. Gyrus</text>
        <text x="150" y="192" textAnchor="middle" fontSize="8.8" fill="var(--ink-muted)">R Visual Cortex (Intact)</text>

        {revealed && (
          <g className="diag-reveal">
            {/* Left calcarine + splenium infarct (viewer right posterior) */}
            <path
              d="M210 138 C236 138, 266 164, 274 202 C252 218, 224 222, 210 220 Z"
              fill="var(--diag-lesion-fill)"
              stroke="var(--diag-lesion)"
              strokeWidth="2.2"
              strokeDasharray="4 2"
            />
            {/* Blocked callosal fiber */}
            <path d="M158 180 Q186 150 212 148" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
            <text x="212" y="151" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--diag-lesion)">×</text>

            <line x1="252" y1="186" x2="344" y2="196" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="348" y="194" fontSize="9.4" fontWeight="600" fill="var(--diag-lesion)">L Visual Cortex +</text>
            <text x="348" y="206" fontSize="9" fill="var(--diag-lesion)">Splenium (L PCA)</text>

            <text x="-18" y="88" fontSize="9.2" fontWeight="600" fill="var(--accent)">Intact L Angular Gyrus</text>
            <text x="-18" y="100" fontSize="8.5" fill="var(--ink-muted)">→ Writing preserved</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 12. Axial Striatocapsular — Left Recurrent Artery of Heubner */
function HeubnerCaudateSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Axial schematic of caudate head and anterior internal capsule">
      <OrientationBar />
      <g transform="translate(30, 4)">
        <ellipse cx="210" cy="128" rx="134" ry="96" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="2" />
        <line x1="210" y1="34" x2="210" y2="222" stroke="var(--diag-stroke)" strokeWidth="1" strokeDasharray="3 3" />
        {/* Caudate heads & lentiform nuclei */}
        <ellipse cx="186" cy="84" rx="13" ry="20" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <ellipse cx="234" cy="84" rx="13" ry="20" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <polygon points="164,106 134,128 164,150" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <polygon points="256,106 286,128 256,150" fill="var(--diag-nucleus)" stroke="var(--diag-stroke)" strokeWidth="1.2" />
        <text x="148" y="86" fontSize="8.6" fill="var(--ink-muted)">R Caudate</text>
        <text x="150" y="176" fontSize="8.6" fill="var(--ink-muted)">PLIC (Spared)</text>

        {revealed && (
          <g className="diag-reveal">
            {/* Left caudate head + anterior limb/genu of internal capsule (viewer right) */}
            <path
              d="M222 66 C244 64, 256 84, 260 112 L242 122 L222 104 Z"
              fill="var(--diag-lesion-fill)"
              stroke="var(--diag-lesion)"
              strokeWidth="2.2"
              strokeDasharray="4 2"
            />
            <line x1="252" y1="88" x2="346" y2="80" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="350" y="78" fontSize="9.4" fontWeight="600" fill="var(--diag-lesion)">L Caudate Head +</text>
            <text x="350" y="90" fontSize="9" fill="var(--diag-lesion)">ALIC / Genu</text>
            <text x="350" y="102" fontSize="8.5" fill="var(--ink-muted)">→ Abulia + Face/Arm</text>

            <rect x="296" y="182" width="144" height="24" rx="5" fill="var(--diag-territory-bg)" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="368" y="197" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--accent)">Recurrent Art. of Heubner</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 13. Coronal High Convexity — Superior Sagittal Sinus Thrombosis */
function SssParasagittalSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Coronal schematic of superior sagittal sinus and parasagittal hemispheres">
      <OrientationBar top="SUPERIOR (VERTEX)" bottom="INFERIOR (BASE)" left="R" right="L" />
      <g transform="translate(30, 4)">
        {/* Coronal cerebral hemispheres */}
        <path
          d="M206 54 C146 48, 96 86, 98 144 C100 186, 134 206, 180 198 L206 168 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="1.8"
        />
        <path
          d="M214 54 C274 48, 324 86, 322 144 C320 186, 286 206, 240 198 L214 168 Z"
          fill="var(--diag-tissue)"
          stroke="var(--diag-stroke)"
          strokeWidth="1.8"
        />
        {/* Superior Sagittal Sinus triangle at vertex */}
        <polygon
          points="210,36 196,58 224,58"
          fill={revealed ? 'var(--diag-lesion)' : 'var(--diag-vein)'}
          stroke="var(--diag-stroke)"
          strokeWidth="1.5"
        />
        <text x="210" y="218" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">Coronal Paracentral Section</text>

        {revealed && (
          <g className="diag-reveal">
            {/* Bilateral high-convexity parasagittal flame hemorrhages */}
            <ellipse cx="176" cy="84" rx="22" ry="16" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" strokeDasharray="4 2" />
            <ellipse cx="244" cy="84" rx="22" ry="16" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" strokeDasharray="4 2" />

            <line x1="224" y1="48" x2="328" y2="48" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="332" y="46" fontSize="9.4" fontWeight="600" fill="var(--diag-lesion)">Thrombosed SSS</text>
            <text x="332" y="58" fontSize="8.6" fill="var(--diag-lesion)">(Empty Delta Sign)</text>

            <line x1="158" y1="84" x2="76" y2="76" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="-20" y="74" fontSize="9.4" fontWeight="600" fill="var(--diag-lesion)">Bilateral Parasagittal</text>
            <text x="-20" y="86" fontSize="8.6" fill="var(--diag-lesion)">Venous Hemorrhage</text>
            <text x="-20" y="98" fontSize="8.4" fill="var(--ink-muted)">(Leg Motor Cortex)</text>
          </g>
        )}
      </g>
    </svg>
  );
}

/* 14. Anterior Circle of Willis — Azygos ACA (Single Unpaired A2) */
function AzygosAcaSvg({ revealed }) {
  return (
    <svg viewBox="0 0 480 268" className="anatomy-svg" role="img" aria-label="Circle of Willis schematic showing single unpaired azygos A2 anterior cerebral artery">
      <OrientationBar top="MEDIAL FRONTAL LOBES" bottom="ICAs / A1 SEGMENTS" left="R" right="L" />
      <g transform="translate(30, 4)">
        {/* Medial frontal lobes */}
        <ellipse cx="164" cy="86" rx="40" ry="44" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="1.6" />
        <ellipse cx="256" cy="86" rx="40" ry="44" fill="var(--diag-tissue)" stroke="var(--diag-stroke)" strokeWidth="1.6" />
        {/* ICAs + A1 segments */}
        <circle cx="154" cy="202" r="7" fill="var(--diag-vessel)" />
        <circle cx="266" cy="202" r="7" fill="var(--diag-vessel)" />
        <path d="M154 202 L210 166 L266 202" fill="none" stroke="var(--diag-vessel)" strokeWidth="3.2" />
        <path d="M154 202 L98 192" stroke="var(--diag-vessel)" strokeWidth="3.2" />
        <path d="M266 202 L322 192" stroke="var(--diag-vessel)" strokeWidth="3.2" />
        {/* Single unpaired Azygos A2 trunk bifurcating distally */}
        <path d="M210 166 V108" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vessel)'} strokeWidth="4.4" />
        <path d="M210 108 L184 74" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vessel)'} strokeWidth="3" />
        <path d="M210 108 L236 74" stroke={revealed ? 'var(--diag-lesion)' : 'var(--diag-vessel)'} strokeWidth="3" />

        <text x="150" y="222" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">R ICA / A1</text>
        <text x="270" y="222" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">L ICA / A1</text>

        {revealed && (
          <g className="diag-reveal">
            <ellipse cx="182" cy="86" rx="20" ry="30" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" strokeDasharray="4 2" />
            <ellipse cx="238" cy="86" rx="20" ry="30" fill="var(--diag-lesion-fill)" stroke="var(--diag-lesion)" strokeWidth="2.2" strokeDasharray="4 2" />

            <line x1="210" y1="138" x2="322" y2="140" stroke="var(--diag-lesion)" strokeWidth="1.2" />
            <text x="326" y="138" fontSize="9.5" fontWeight="600" fill="var(--diag-lesion)">Unpaired Azygos A2</text>
            <text x="326" y="150" fontSize="8.6" fill="var(--diag-lesion)">Single-Trunk Occlusion</text>

            <text x="-18" y="76" fontSize="9.4" fontWeight="600" fill="var(--diag-lesion)">Bilateral Medial</text>
            <text x="-18" y="88" fontSize="9" fill="var(--diag-lesion)">Frontal / Cingulate</text>
            <text x="-18" y="100" fontSize="8.4" fill="var(--ink-muted)">→ Akinetic Mutism + Legs</text>
          </g>
        )}
      </g>
    </svg>
  );
}

