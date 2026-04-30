import { useState } from "react";

const font = "Arial, sans-serif";

const C = {
  blue: "#1495cc",
  green: "#2ba14a",
  teal: "#1e9a9f",
  orange: "#d66f06",
  purple: "#a246b9",
  yellow: "#fbcd15",
  bg: "#f4f6f8",
  pageBg: "#f4f6f8",
  card: "#ffffff",
  border: "rgba(30,154,159,0.25)",
  borderSubtle: "rgba(20,149,204,0.15)",
  textPrimary: "#1a2530",
  textSecondary: "#3d5566",
  textMuted: "#7a96a8",
  headerBg: "#ffffff",
  progressBg: "#ffffff",
};

const GS_STATES = ["Absent", "Present", "Viable", "Functional"];
const GS_COLORS = {
  Absent: "#8a9aaa",
  Present: "#d63b3b",
  Viable: "#d66f06",
  Functional: "#2ba14a",
};
const GS_ICONS = { Absent: "✕", Present: "●", Viable: "◆", Functional: "★" };

const RL_COLORS = {
  RE: "#a246b9",
  EW: "#a246b9",
  CR: "#d63b3b",
  EN: "#d66f06",
  VU: "#c8a800",
  NT: "#2ba14a",
  LC: "#1e9a9f",
};
const RL_LABELS = {
  RE: "Regionally Extinct",
  EW: "Extinct in the Wild",
  CR: "Critically Endangered",
  EN: "Endangered",
  VU: "Vulnerable",
  NT: "Near Threatened",
  LC: "Least Concern",
};

const THREATENED_CATS = ["CR", "EN", "VU", "RE", "EW"];

const INIT = {
  speciesName: "",
  numSites: "",
  historicalRange: "",
  historicalRangeTarget: "",
  siteRLCategory: "",
  populationTrend: "",
  functionalityBarriers: [],
  functionalityOther: "",
  speciesAbsent: "",
  reintroWithin5: "",
  sourcePopulation: "",
  causeAddressed: "",
  survivalConfidence: "",
  enablingConditions_site: [],
  rangeExpansion: "",
  additionalSites: "",
  sitesProtected: "",
  habitatRestorationNeeded: "",
  enablingConditions_range: [],
  supplementationNeeded: "",
  sourceAvailable: "",
  supplementationWithin5: "",
  individualsPerYear: "",
  supplementationType: "",
  activeThreats: "",
  threatsAddressed: "",
  threatReductionConfidence: "",
  enablingThreatReduction: "",
  habitatRestorationRequired: "",
  restorationTimeframe: "",
};

// ─── Shared components ────────────────────────────────────────────────────────

const InstructionBox = ({ children }) => (
  <div
    style={{
      background: `${C.blue}0d`,
      border: `1px solid ${C.blue}33`,
      borderRadius: 10,
      padding: "14px 18px",
      marginBottom: 20,
      fontSize: 13,
      color: "#1a3d52",
      lineHeight: 1.8,
      fontFamily: font,
    }}
  >
    {children}
  </div>
);

const NoteBox = ({ children }) => (
  <div
    style={{
      background: "#fffbea",
      border: `1px solid ${C.yellow}`,
      borderRadius: 8,
      padding: "10px 14px",
      marginTop: 12,
      marginBottom: 4,
      fontSize: 12,
      color: "#6b4e00",
      lineHeight: 1.7,
      fontFamily: font,
    }}
  >
    {children}
  </div>
);

const SectionTitle = ({ children, icon }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginTop: 28,
      marginBottom: 14,
      paddingTop: 20,
      borderTop: `1px solid ${C.borderSubtle}`,
    }}
  >
    {icon && <span style={{ fontSize: 18 }}>{icon}</span>}
    <div
      style={{
        fontSize: 15,
        color: C.blue,
        fontWeight: "bold",
        fontFamily: font,
      }}
    >
      {children}
    </div>
  </div>
);

const Q = ({ label, hint, children, mt = 22 }) => (
  <div style={{ marginTop: mt }}>
    <div
      style={{
        fontSize: 14,
        color: C.textPrimary,
        marginBottom: hint ? 5 : 10,
        fontFamily: font,
        lineHeight: 1.6,
        fontWeight: "600",
      }}
    >
      {label}
    </div>
    {hint && (
      <div
        style={{
          fontSize: 12,
          color: C.textMuted,
          marginBottom: 10,
          fontFamily: font,
          lineHeight: 1.6,
        }}
      >
        {hint}
      </div>
    )}
    {children}
  </div>
);

const Chip = ({ label, color, selected, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: "8px 16px",
      borderRadius: 8,
      fontFamily: font,
      fontSize: 13,
      cursor: "pointer",
      border: selected ? `2px solid ${color}` : `1.5px solid #cdd8e0`,
      background: selected ? `${color}18` : "#ffffff",
      color: selected ? color : C.textSecondary,
      fontWeight: selected ? "600" : "normal",
      boxShadow: selected
        ? `0 0 0 1px ${color}22`
        : "0 1px 2px rgba(0,0,0,0.06)",
      transition: "all 0.15s",
    }}
  >
    {label}
  </button>
);

const SelectGroup = ({ options, value, onChange }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
    {options.map((opt) => {
      const val = typeof opt === "string" ? opt : opt.value;
      const label = typeof opt === "string" ? opt : opt.label;
      const color = (typeof opt === "object" && opt.color) || C.teal;
      return (
        <Chip
          key={val}
          label={label}
          color={color}
          selected={value === val}
          onClick={() => onChange(val)}
        />
      );
    })}
  </div>
);

const YesNo = ({ value, onChange, options }) => {
  const opts = options || [
    { value: "yes", label: "Yes", color: C.green },
    { value: "no", label: "No", color: "#c0392b" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {opts.map((opt) => (
        <Chip
          key={opt.value}
          label={opt.label}
          color={opt.color || C.teal}
          selected={value === opt.value}
          onClick={() => onChange(opt.value)}
        />
      ))}
    </div>
  );
};

const MultiToggle = ({ options, values, onChange }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    {options.map((opt) => {
      const on = values.includes(opt.value);
      return (
        <button
          key={opt.value}
          onClick={() =>
            onChange(
              on
                ? values.filter((v) => v !== opt.value)
                : [...values, opt.value]
            )
          }
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 16px",
            borderRadius: 9,
            cursor: "pointer",
            textAlign: "left",
            fontFamily: font,
            border: on ? `2px solid ${C.teal}` : `1.5px solid #cdd8e0`,
            background: on ? `${C.teal}0f` : "#ffffff",
            boxShadow: on
              ? `0 0 0 1px ${C.teal}22`
              : "0 1px 2px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 5,
              background: on ? C.teal : "#f0f4f6",
              border: `2px solid ${on ? C.teal : "#beccda"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {on && (
              <span style={{ color: "#fff", fontSize: 12, fontWeight: "bold" }}>
                ✓
              </span>
            )}
          </div>
          <div style={{ flex: 1 }}>
            {opt.icon && (
              <span style={{ marginRight: 8, fontSize: 15 }}>{opt.icon}</span>
            )}
            <span
              style={{
                fontSize: 13,
                color: on ? C.teal : C.textSecondary,
                fontWeight: on ? "600" : "normal",
              }}
            >
              {opt.label}
            </span>
            {opt.desc && (
              <div
                style={{
                  fontSize: 11,
                  color: C.textMuted,
                  marginTop: 3,
                  lineHeight: 1.5,
                }}
              >
                {opt.desc}
              </div>
            )}
          </div>
        </button>
      );
    })}
  </div>
);

const NumInput = ({ value, onChange, placeholder, unit, width = 120 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
    <input
      type="text"
      inputMode="numeric"
      placeholder={placeholder}
      value={value || ""}
      onChange={(e) => {
        const v = e.target.value;
        if (v === "" || /^\d*$/.test(v)) onChange(v);
      }}
      style={{
        width,
        padding: "10px 12px",
        borderRadius: 8,
        border: `1.5px solid #beccda`,
        background: "#f8fafc",
        color: C.textPrimary,
        fontSize: 15,
        fontFamily: font,
        outline: "none",
      }}
      onFocus={(e) => (e.target.style.borderColor = C.teal)}
      onBlur={(e) => (e.target.style.borderColor = "#beccda")}
    />
    {unit && (
      <span style={{ color: C.textSecondary, fontSize: 13, fontFamily: font }}>
        {unit}
      </span>
    )}
  </div>
);

const TxtInput = ({ value, onChange, placeholder }) => (
  <input
    type="text"
    placeholder={placeholder}
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    style={{
      width: "100%",
      padding: "10px 12px",
      borderRadius: 8,
      border: `1.5px solid #beccda`,
      background: "#f8fafc",
      color: C.textPrimary,
      fontSize: 14,
      fontFamily: font,
      outline: "none",
      boxSizing: "border-box",
    }}
    onFocus={(e) => (e.target.style.borderColor = C.teal)}
    onBlur={(e) => (e.target.style.borderColor = "#beccda")}
  />
);

// ─── Green Status Trajectory Visual ──────────────────────────────────────────
const GSTTrajectory = ({ currentState, state5yr, state100yr }) => {
  const idxOf = (s) => GS_STATES.indexOf(s);
  const cIdx = idxOf(currentState);
  const g5Idx = idxOf(state5yr);
  const g100Idx = idxOf(state100yr);

  return (
    <div
      style={{
        background: "#f8fafc",
        border: `1.5px solid #d4e2ea`,
        borderRadius: 12,
        padding: "22px 24px 18px",
        marginBottom: 24,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: C.textMuted,
          letterSpacing: 2,
          textTransform: "uppercase",
          marginBottom: 20,
          fontFamily: font,
        }}
      >
        Green Status Trajectory
      </div>
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        {GS_STATES.map((state, i) => {
          const color = GS_COLORS[state];
          const isCurrent = i === cIdx;
          const is5yr = i === g5Idx && g5Idx > cIdx;
          const is100yr = i === g100Idx && g100Idx > g5Idx && i !== cIdx;
          const isPast = i < cIdx;
          const isInGain = i > cIdx && i <= g5Idx;
          const isInPotential = i > g5Idx && i <= g100Idx;
          const isLast = i === GS_STATES.length - 1;

          return (
            <div
              key={state}
              style={{
                display: "flex",
                alignItems: "flex-start",
                flex: isLast ? "0 0 auto" : "1",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 72,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background:
                      isCurrent || isPast
                        ? `${color}22`
                        : isInGain
                        ? `${color}0f`
                        : isInPotential
                        ? `${color}08`
                        : "#f0f4f6",
                    border: isCurrent
                      ? `3px solid ${color}`
                      : is5yr
                      ? `2.5px dashed ${color}`
                      : is100yr
                      ? `2px dotted ${color}`
                      : isPast
                      ? `2px solid ${color}`
                      : `1.5px solid #d0dce6`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: isCurrent ? `0 0 14px ${color}44` : "none",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: 18,
                      color:
                        isCurrent || isPast
                          ? color
                          : isInGain || isInPotential
                          ? color
                          : "#b0c0cc",
                    }}
                  >
                    {GS_ICONS[state]}
                  </span>
                </div>
                <div style={{ marginTop: 8, textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: "bold",
                      color:
                        isCurrent || isPast
                          ? color
                          : isInGain || isInPotential
                          ? color
                          : "#b0c0cc",
                      fontFamily: font,
                    }}
                  >
                    {state}
                  </div>
                  {isCurrent && (
                    <div
                      style={{
                        fontSize: 9,
                        color: C.orange,
                        marginTop: 2,
                        fontFamily: font,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        fontWeight: "700",
                      }}
                    >
                      Now
                    </div>
                  )}
                  {is5yr && (
                    <div
                      style={{
                        fontSize: 9,
                        color: C.green,
                        marginTop: 2,
                        fontFamily: font,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        fontWeight: "700",
                      }}
                    >
                      5yr gain
                    </div>
                  )}
                  {is100yr && (
                    <div
                      style={{
                        fontSize: 9,
                        color: C.blue,
                        marginTop: 2,
                        fontFamily: font,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        fontWeight: "700",
                      }}
                    >
                      100yr
                    </div>
                  )}
                </div>
              </div>
              {!isLast && (
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    height: 52,
                    paddingBottom: 28,
                    margin: "0 -2px",
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      height: 2,
                      borderRadius: 1,
                      background: isPast
                        ? `${GS_COLORS[GS_STATES[i + 1]]}88`
                        : isInGain
                        ? `${GS_COLORS[GS_STATES[i + 1]]}44`
                        : isInPotential
                        ? `${GS_COLORS[GS_STATES[i + 1]]}22`
                        : "#d0dce6",
                    }}
                  />
                  <span
                    style={{
                      color:
                        isInGain || isPast
                          ? GS_COLORS[GS_STATES[i + 1]]
                          : isInPotential
                          ? `${GS_COLORS[GS_STATES[i + 1]]}99`
                          : "#b0c0cc",
                      fontSize: 14,
                      lineHeight: 1,
                      marginLeft: 1,
                    }}
                  >
                    ›
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 8, flexWrap: "wrap" }}>
        {[
          { style: "3px solid", color: C.orange, label: "Current" },
          {
            style: "2.5px dashed",
            color: C.green,
            label: "Conservation Gain (5 yr)",
          },
          {
            style: "2px dotted",
            color: C.blue,
            label: "Recovery Potential (100 yr)",
          },
        ].map((item, i) => (
          <div
            key={i}
            style={{ display: "flex", alignItems: "center", gap: 6 }}
          >
            <div
              style={{
                width: 20,
                height: 0,
                border: `${item.style} ${item.color}`,
                opacity: 0.85,
              }}
            />
            <span
              style={{ fontSize: 10, color: C.textMuted, fontFamily: font }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Pathway generation logic ─────────────────────────────────────────────────
function generatePathway(a) {
  const sp = a.speciesName || "the species";
  const gains = [];
  const potential = [];

  const ecMap = {
    captive_breeding: "a captive breeding program",
    translocation: "translocation capacity",
    natural_recolonization: "enabling conditions for natural recolonization",
  };

  if (a.speciesAbsent === "yes") {
    if (a.reintroWithin5 === "yes") {
      const conf =
        {
          high: " (high confidence of survival and reproduction)",
          med: " (medium confidence of survival and reproduction)",
          low: " (lower confidence — monitoring and adaptive management recommended)",
        }[a.survivalConfidence] || "";
      const cause =
        a.causeAddressed === "yes"
          ? " The primary cause of previous loss has been addressed."
          : a.causeAddressed === "partially"
          ? " The primary cause of previous loss is being partially addressed."
          : "";
      gains.push(
        `Reintroduce ${sp} to the project site, re-establishing a population and moving the spatial unit from Absent to Present status${conf}.${cause}`
      );
    } else if (
      a.reintroWithin5 === "no" &&
      a.enablingConditions_site?.length > 0
    ) {
      const conds = a.enablingConditions_site
        .map((c) => ecMap[c] || c)
        .join(", ");
      potential.push(
        `Establish enabling conditions for future reintroduction of ${sp} to the project site, through development of ${conds}.`
      );
    }
  }

  if (a.rangeExpansion === "yes") {
    const n = a.additionalSites
      ? `${a.additionalSites} additional site(s)`
      : "additional sites";
    const prot =
      {
        yes: " within protected or managed areas",
        some: " (some within protected or managed areas)",
        no: "",
      }[a.sitesProtected] || "";
    const hab =
      a.habitatRestorationNeeded === "yes"
        ? ", following habitat restoration"
        : "";
    gains.push(
      `Expand the range of ${sp} to ${n}${prot}${hab}, increasing the total number of occupied spatial units within 5 years.`
    );
  } else if (
    a.rangeExpansion === "no" &&
    a.enablingConditions_range?.length > 0
  ) {
    const conds = a.enablingConditions_range
      .map((c) => ecMap[c] || c)
      .join(", ");
    potential.push(
      `Build long-term enabling conditions for ${sp} range expansion, including ${conds}.`
    );
  }

  if (a.supplementationNeeded === "yes" && a.supplementationWithin5 === "yes") {
    const n = a.individualsPerYear
      ? `~${a.individualsPerYear} individuals per year`
      : "individuals annually";
    const dur =
      {
        short_term:
          ", as a time-limited intervention with the population expected to become self-sustaining following the intervention",
        ongoing:
          " as an ongoing management requirement to sustain the population",
      }[a.supplementationType] || "";
    gains.push(`Supplement the ${sp} population with ${n}${dur}.`);
  }

  if (a.activeThreats === "yes") {
    if (a.threatsAddressed !== "no") {
      if (a.threatReductionConfidence === "high") {
        gains.push(
          `Meaningfully reduce the active threats currently limiting ${sp} recovery, improving the population's trajectory within the project period.`
        );
      } else if (a.threatReductionConfidence === "moderate") {
        gains.push(
          `Partially address the active threats limiting ${sp} recovery, with further work planned to achieve full threat abatement.`
        );
      }
    }
    if (a.enablingThreatReduction === "yes") {
      potential.push(
        `Create the enabling conditions for sustained long-term threat reduction, underpinning ${sp} recovery beyond the project period (within 10 years).`
      );
    }
  }

  if (a.habitatRestorationRequired === "yes") {
    const tfMap = {
      within5: {
        type: "gain",
        text: `Complete habitat restoration that will directly benefit ${sp} within the project period (within 5 years).`,
      },
      "5to10": {
        type: "both",
        gainText: `Initiate habitat restoration expected to directly benefit ${sp} within 5–10 years.`,
        potText: `Habitat restoration initiated during this project will provide increasing benefits to ${sp} recovery over the medium to long term.`,
      },
      "10to50": {
        type: "potential",
        text: `Undertake habitat restoration that will create conditions for meaningful ${sp} range and population recovery over 10–50 years.`,
      },
      "50to100": {
        type: "potential",
        text: `Invest in long-term habitat restoration to support ${sp} recovery toward its full potential range over a 50–100 year horizon.`,
      },
    };
    const tf = tfMap[a.restorationTimeframe];
    if (tf) {
      if (tf.type === "gain") gains.push(tf.text);
      else if (tf.type === "both") {
        gains.push(tf.gainText);
        potential.push(tf.potText);
      } else potential.push(tf.text);
    }
  }

  const isThreatened = THREATENED_CATS.includes(a.siteRLCategory);
  if (isThreatened && potential.length === 0) {
    const catLabel = RL_LABELS[a.siteRLCategory] || a.siteRLCategory;
    if (a.activeThreats === "yes") {
      potential.push(
        `With sustained threat reduction and conservation management, the ${sp} population — currently ${catLabel} at the project site — has the potential to recover to a viable, self-sustaining state over the long term, increasing its Green Status from Present toward Viable.`
      );
    } else if (a.supplementationNeeded === "yes") {
      potential.push(
        `Through continued population management and supplementation, the ${sp} population has the potential to grow beyond current levels and achieve long-term viability (Viable state in the Green Status framework), reducing its dependence on ongoing intervention over time.`
      );
    } else {
      potential.push(
        `As a ${catLabel} species, ${sp} has significant long-term recovery potential. With sustained conservation action across its range — including protection, monitoring, and adaptive management — the population at this site has the potential to recover toward a viable, self-sustaining state over the next 100 years.`
      );
    }
  }

  let currentState = "Present";
  if (a.speciesAbsent === "yes" || ["EW", "RE"].includes(a.siteRLCategory))
    currentState = "Absent";
  else if (
    a.siteRLCategory === "LC" ||
    (a.siteRLCategory === "NT" && a.populationTrend !== "declining")
  )
    currentState = "Viable";

  const ORDER = { Absent: 0, Present: 1, Viable: 2, Functional: 3 };
  let state5yr = currentState;
  if (gains.length > 0) {
    if (
      currentState === "Absent" &&
      gains.some((g) => g.includes("Reintroduce") || g.includes("Supplement"))
    )
      state5yr = "Present";
    else if (
      currentState === "Present" &&
      gains.filter((g) => !g.includes("habitat")).length >= 2
    )
      state5yr = "Viable";
  }

  let state100yr = state5yr;
  if (potential.length > 0) {
    const base = ORDER[state5yr];
    if (
      potential.some(
        (p) => p.includes("range expansion") || p.includes("range of")
      )
    )
      state100yr = base >= 2 ? "Functional" : "Viable";
    else if (potential.length >= 2)
      state100yr = base >= 2 ? "Functional" : "Viable";
    else state100yr = base >= 1 ? "Viable" : "Present";
  }

  return { gains, potential, currentState, state5yr, state100yr };
}

// ─── Steps ────────────────────────────────────────────────────────────────────
const steps = [
  { id: "intro", title: "Species & Range" },
  { id: "functionality", title: "Functionality" },
  { id: "reintroduction", title: "Reintroduction" },
  { id: "supplementation", title: "Supplementation" },
  { id: "threats", title: "Threats" },
  { id: "habitat", title: "Habitat" },
  { id: "result", title: "Recovery Pathway" },
];

const ENABLING_OPTS = [
  {
    value: "captive_breeding",
    icon: "🧬",
    label: "Establishing a captive breeding program",
  },
  {
    value: "translocation",
    icon: "🚁",
    label:
      "Developing translocation capacity (e.g. source population, protocols)",
  },
  {
    value: "natural_recolonization",
    icon: "🌱",
    label: "Improving habitat connectivity to enable natural recolonization",
  },
];

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({ ...INIT });
  const [pathway, setPathway] = useState(null);
  const [copied, setCopied] = useState(null);

  const set = (k, v) => setA((prev) => ({ ...prev, [k]: v }));

  const next = () => {
    if (step === steps.length - 2) setPathway(generatePathway(a));
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const restart = () => {
    setStep(0);
    setA({ ...INIT });
    setPathway(null);
    setCopied(null);
  };
  const progress = Math.round((step / (steps.length - 1)) * 100);

  const copyText = (text, id) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const renderStep = () => {
    const s = steps[step].id;

    // ── INTRO ────────────────────────────────────────────────────────────────
    if (s === "intro")
      return (
        <div>
          <div style={{ fontSize: 48, textAlign: "center", marginBottom: 12 }}>
            🌿
          </div>
          <h2
            style={{
              color: C.textPrimary,
              fontSize: 22,
              marginBottom: 8,
              fontFamily: font,
              textAlign: "center",
            }}
          >
            Green Status Recovery Pathway
          </h2>
          <p
            style={{
              color: C.textSecondary,
              lineHeight: 1.8,
              marginBottom: 16,
              fontSize: 14,
              fontFamily: font,
              textAlign: "center",
            }}
          >
            Answer questions about your target species and project site to
            generate a structured recovery pathway based on the IUCN Green
            Status of Species framework.
          </p>
          <InstructionBox>
            <strong style={{ color: C.blue }}>About this tool:</strong> The IUCN
            Green Status of Species measures recovery on a scale from{" "}
            <strong>Absent → Present → Viable → Functional</strong>. This tool
            identifies your species' current status and helps define the{" "}
            <strong>Conservation Gain</strong> (5-year impact) and{" "}
            <strong>Recovery Potential</strong> (long-term impact) your project
            can contribute to. The output can be used directly in your project
            proposal.
            <br />
            <br />
            <a
              href="https://www.iucnredlist.org/resources/green-status-assessment-materials"
              target="_blank"
              rel="noreferrer"
              style={{ color: C.blue }}
            >
              IUCN Green Status of Species Guidelines
            </a>
          </InstructionBox>

          <Q label="Species name" mt={16}>
            <TxtInput
              value={a.speciesName}
              onChange={(v) => set("speciesName", v)}
              placeholder="e.g. Dicerorhinus sumatrensis"
            />
          </Q>
          <Q
            label="How many working areas does the species currently occupy?"
            hint={
              <>
                The Green Status framework divides a species' historical range
                into logical working areas — typically defined by subpopulation
                boundaries, countries, or major habitat types. The goal is to
                capture variation across the range, not to count every fragment
                or reserve. For example, three small adjacent reserves that
                formed a single population prior to habitat loss would count as
                one working area. How many of these broader units currently
                harbor the species?
              </>
            }
          >
            <NumInput
              value={a.numSites}
              onChange={(v) => set("numSites", v)}
              placeholder="e.g. 3"
              unit="working areas"
            />
          </Q>
          <Q
            label="What proportion of the species' historical range does it currently occupy?"
            hint="Estimate to the nearest 10%. Historical range is assessed at 1750 CE by default (pre-Industrial era)."
          >
            <NumInput
              value={a.historicalRange}
              onChange={(v) => set("historicalRange", v)}
              placeholder="e.g. 20"
              unit="%"
              width={100}
            />
          </Q>
          <Q
            label="What is the IUCN Red List Category at the project site?"
            hint="Use Regional Guidelines to determine the category at the spatial unit level."
          >
            <SelectGroup
              value={a.siteRLCategory}
              onChange={(v) => set("siteRLCategory", v)}
              options={[
                { value: "RE", label: "RE", color: C.purple },
                { value: "EW", label: "EW", color: C.purple },
                { value: "CR", label: "CR", color: "#c0392b" },
                { value: "EN", label: "EN", color: C.orange },
                { value: "VU", label: "VU", color: "#c8a800" },
                { value: "NT", label: "NT", color: C.green },
                { value: "LC", label: "LC", color: C.teal },
              ]}
            />
            {a.siteRLCategory && (
              <div
                style={{
                  marginTop: 8,
                  fontSize: 13,
                  color: RL_COLORS[a.siteRLCategory],
                  fontFamily: font,
                  fontWeight: "600",
                }}
              >
                {RL_LABELS[a.siteRLCategory]}
              </div>
            )}
          </Q>
          <Q label="Is the population at the project site declining, stable, or increasing?">
            <SelectGroup
              value={a.populationTrend}
              onChange={(v) => set("populationTrend", v)}
              options={[
                { value: "declining", label: "📉 Declining", color: "#c0392b" },
                { value: "stable", label: "➡️ Stable", color: "#c8a800" },
                { value: "increasing", label: "📈 Increasing", color: C.green },
                { value: "unknown", label: "❓ Unknown", color: C.textMuted },
              ]}
            />
          </Q>
        </div>
      );

    // ── FUNCTIONALITY ────────────────────────────────────────────────────────
    if (s === "functionality")
      return (
        <div>
          <InstructionBox>
            <strong style={{ color: C.blue }}>Ecological Functionality:</strong>{" "}
            In the Green Status framework, a fully recovered species is not just
            present and viable — it also fulfils its ecological role (e.g. as a
            predator, pollinator, seed disperser, or ecosystem engineer).
            Identifying what is currently preventing the species from fulfilling
            this function helps define the pathway to full recovery.
          </InstructionBox>
          <Q
            label="What is currently preventing this species from fulfilling its ecological function?"
            hint="Select all that apply."
            mt={8}
          >
            <MultiToggle
              values={a.functionalityBarriers}
              onChange={(v) => set("functionalityBarriers", v)}
              options={[
                {
                  value: "pop_too_small",
                  icon: "📉",
                  label: "Population size too small",
                  desc: "Below the threshold needed to fulfil its ecological role",
                },
                {
                  value: "too_fragmented",
                  icon: "🧩",
                  label: "Population too fragmented",
                  desc: "Fragmentation prevents effective ecological interactions across the range",
                },
                {
                  value: "interactions_disrupted",
                  icon: "🔗",
                  label: "Key ecological interactions disrupted",
                  desc: "e.g. prey base absent, pollinators absent, mutualistic partners lost",
                },
                {
                  value: "range_too_small",
                  icon: "📍",
                  label: "Range too small or restricted",
                  desc: "Insufficient area for the species to fulfil its full ecological function",
                },
                {
                  value: "other",
                  icon: "📝",
                  label: "Other",
                  desc: "Specify in the field below",
                },
              ]}
            />
          </Q>
          {a.functionalityBarriers.includes("other") && (
            <Q
              label="Please describe the other barrier to ecological functionality:"
              mt={14}
            >
              <TxtInput
                value={a.functionalityOther}
                onChange={(v) => set("functionalityOther", v)}
                placeholder="Describe the barrier..."
              />
            </Q>
          )}
        </div>
      );

    // ── REINTRODUCTION ───────────────────────────────────────────────────────
    if (s === "reintroduction")
      return (
        <div>
          <InstructionBox>
            <strong style={{ color: C.blue }}>
              Reintroduction & Range Expansion:
            </strong>{" "}
            Range recovery is central to the Green Status framework. This
            section covers two aspects: (1) whether the species needs to be
            reintroduced to the current project site, and (2) whether the
            project can support expansion into additional working areas.
          </InstructionBox>

          <SectionTitle icon="📍">Current Project Site</SectionTitle>
          <Q
            label="Is the species currently absent from the project site?"
            mt={8}
          >
            <YesNo
              value={a.speciesAbsent}
              onChange={(v) => set("speciesAbsent", v)}
            />
          </Q>

          {a.speciesAbsent === "yes" && (
            <>
              <Q
                label="Could the species be reintroduced to this site within 5 years?"
                hint="Consider whether habitat, regulatory approvals, and source populations are available or achievable within this timeframe."
              >
                <YesNo
                  value={a.reintroWithin5}
                  onChange={(v) => set("reintroWithin5", v)}
                />
              </Q>

              {a.reintroWithin5 === "yes" && (
                <>
                  <Q label="Is a suitable source population available?">
                    <YesNo
                      value={a.sourcePopulation}
                      onChange={(v) => set("sourcePopulation", v)}
                      options={[
                        { value: "yes", label: "Yes", color: C.green },
                        {
                          value: "in_development",
                          label: "In development",
                          color: C.orange,
                        },
                        { value: "no", label: "No", color: "#c0392b" },
                      ]}
                    />
                  </Q>
                  <Q label="Has the primary cause of the species' disappearance from this site been addressed, or is it being addressed as part of this proposal?">
                    <YesNo
                      value={a.causeAddressed}
                      onChange={(v) => set("causeAddressed", v)}
                      options={[
                        { value: "yes", label: "Yes", color: C.green },
                        {
                          value: "partially",
                          label: "Partially",
                          color: C.orange,
                        },
                        { value: "no", label: "No", color: "#c0392b" },
                      ]}
                    />
                  </Q>
                  <Q label="How confident are you that reintroduced individuals would survive and reproduce?">
                    <SelectGroup
                      value={a.survivalConfidence}
                      onChange={(v) => set("survivalConfidence", v)}
                      options={[
                        { value: "high", label: "High", color: C.green },
                        { value: "med", label: "Medium", color: C.orange },
                        { value: "low", label: "Low", color: "#c0392b" },
                        {
                          value: "unknown",
                          label: "Unknown",
                          color: C.textMuted,
                        },
                      ]}
                    />
                  </Q>
                </>
              )}

              {a.reintroWithin5 === "no" && (
                <>
                  <Q
                    label="Is your project creating enabling conditions for future recovery at this site?"
                    hint="Select all actions that apply. These will be captured as Recovery Potential in the pathway output."
                  >
                    <MultiToggle
                      values={a.enablingConditions_site}
                      onChange={(v) => set("enablingConditions_site", v)}
                      options={ENABLING_OPTS}
                    />
                  </Q>
                  <NoteBox>
                    💡{" "}
                    <strong>
                      If active threats (e.g. invasive predators, disease,
                      poaching) are preventing reintroduction
                    </strong>
                    , these will be captured in the <strong>Threats</strong>{" "}
                    step. Threat reduction actions — including invasive species
                    control, fencing, or biosecurity — that are needed to enable
                    future reintroduction will be reflected in the Recovery
                    Potential output for this site.
                  </NoteBox>
                </>
              )}
            </>
          )}

          <SectionTitle icon="🗺️">Range Expansion</SectionTitle>
          <Q
            label="Could the species be reintroduced to expand its range into additional working areas within the next 5 years?"
            hint="Beyond the current project site — are there other areas where range expansion is feasible within the project period?"
            mt={8}
          >
            <YesNo
              value={a.rangeExpansion}
              onChange={(v) => set("rangeExpansion", v)}
            />
          </Q>

          {a.rangeExpansion === "yes" && (
            <>
              <Q label="How many additional working areas are feasible?">
                <NumInput
                  value={a.additionalSites}
                  onChange={(v) => set("additionalSites", v)}
                  placeholder="e.g. 2"
                  unit="areas"
                />
              </Q>
              <Q label="Are those additional areas protected or managed?">
                <YesNo
                  value={a.sitesProtected}
                  onChange={(v) => set("sitesProtected", v)}
                  options={[
                    { value: "yes", label: "Yes — all", color: C.green },
                    { value: "some", label: "Some", color: C.orange },
                    { value: "no", label: "No", color: "#c0392b" },
                  ]}
                />
              </Q>
              <Q label="Would habitat restoration be required before reintroduction at those areas?">
                <YesNo
                  value={a.habitatRestorationNeeded}
                  onChange={(v) => set("habitatRestorationNeeded", v)}
                />
              </Q>
            </>
          )}

          {a.rangeExpansion === "no" && (
            <Q
              label="Is your project creating enabling conditions for future range expansion?"
              hint="Select all that apply."
            >
              <MultiToggle
                values={a.enablingConditions_range}
                onChange={(v) => set("enablingConditions_range", v)}
                options={ENABLING_OPTS}
              />
            </Q>
          )}
        </div>
      );

    // ── SUPPLEMENTATION ──────────────────────────────────────────────────────
    if (s === "supplementation")
      return (
        <div>
          <InstructionBox>
            <strong style={{ color: C.blue }}>
              Population Supplementation:
            </strong>{" "}
            Adding individuals from an external source population to boost an
            existing wild population. This differs from reintroduction —
            supplementation applies when the species is present at a site but
            the population needs support to grow or persist.
          </InstructionBox>
          <Q
            label="Does the population at this site require supplementation to support its recovery?"
            mt={8}
          >
            <YesNo
              value={a.supplementationNeeded}
              onChange={(v) => set("supplementationNeeded", v)}
            />
          </Q>

          {a.supplementationNeeded === "yes" && (
            <>
              <Q label="Is the source population currently available and sufficient?">
                <YesNo
                  value={a.sourceAvailable}
                  onChange={(v) => set("sourceAvailable", v)}
                  options={[
                    { value: "yes", label: "Yes", color: C.green },
                    {
                      value: "in_development",
                      label: "In development",
                      color: C.orange,
                    },
                    { value: "no", label: "No", color: "#c0392b" },
                  ]}
                />
              </Q>
              <Q label="Could supplementation occur at this site within 5 years?">
                <YesNo
                  value={a.supplementationWithin5}
                  onChange={(v) => set("supplementationWithin5", v)}
                />
              </Q>
              {a.supplementationWithin5 === "yes" && (
                <>
                  <Q label="How many individuals per year are expected to be supplemented?">
                    <NumInput
                      value={a.individualsPerYear}
                      onChange={(v) => set("individualsPerYear", v)}
                      placeholder="e.g. 20"
                      unit="individuals / yr"
                      width={130}
                    />
                  </Q>
                  <Q label="Is supplementation expected to be a short-term or ongoing requirement?">
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      {[
                        {
                          value: "short_term",
                          label: "Short-term intervention",
                          desc: "Population is expected to become self-sustaining following supplementation",
                          color: C.green,
                        },
                        {
                          value: "ongoing",
                          label: "Ongoing / long-term requirement",
                          desc: "Supplementation will be required indefinitely to sustain the population",
                          color: C.orange,
                        },
                      ].map((opt) => {
                        const sel = a.supplementationType === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() =>
                              set("supplementationType", opt.value)
                            }
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 14,
                              padding: "12px 16px",
                              borderRadius: 10,
                              cursor: "pointer",
                              textAlign: "left",
                              fontFamily: font,
                              border: sel
                                ? `2px solid ${opt.color}`
                                : `1.5px solid #cdd8e0`,
                              background: sel ? `${opt.color}0f` : "#ffffff",
                              boxShadow: sel
                                ? `0 0 0 1px ${opt.color}22`
                                : "0 1px 2px rgba(0,0,0,0.05)",
                            }}
                          >
                            <div
                              style={{
                                width: 14,
                                height: 14,
                                borderRadius: "50%",
                                border: `2px solid ${
                                  sel ? opt.color : "#beccda"
                                }`,
                                background: sel ? opt.color : "transparent",
                                flexShrink: 0,
                              }}
                            />
                            <div style={{ flex: 1 }}>
                              <div
                                style={{
                                  color: sel ? opt.color : C.textPrimary,
                                  fontWeight: sel ? "700" : "normal",
                                  fontSize: 14,
                                }}
                              >
                                {opt.label}
                              </div>
                              <div
                                style={{
                                  color: C.textMuted,
                                  fontSize: 12,
                                  marginTop: 2,
                                }}
                              >
                                {opt.desc}
                              </div>
                            </div>
                            {sel && (
                              <span style={{ color: opt.color, fontSize: 16 }}>
                                ✓
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </Q>
                </>
              )}
            </>
          )}
        </div>
      );

    // ── THREATS ──────────────────────────────────────────────────────────────
    if (s === "threats")
      return (
        <div>
          <InstructionBox>
            <strong style={{ color: C.blue }}>Threat Reduction:</strong> Active
            threats limiting recovery must be addressed for conservation gains
            to be sustained. This section captures both short-term gains (within
            5 years) and the longer-term enabling conditions created by the
            project.{" "}
            <strong>
              If threat reduction is required to enable reintroduction
            </strong>{" "}
            (e.g. invasive predator control), that link will be captured here
            and reflected in the Recovery Potential output.
          </InstructionBox>
          <Q
            label="Are there active threats at this site currently limiting the species' recovery?"
            mt={8}
          >
            <YesNo
              value={a.activeThreats}
              onChange={(v) => set("activeThreats", v)}
            />
          </Q>

          {a.activeThreats === "yes" && (
            <>
              <Q label="Are those threats being addressed as part of this proposal?">
                <YesNo
                  value={a.threatsAddressed}
                  onChange={(v) => set("threatsAddressed", v)}
                  options={[
                    { value: "yes", label: "Yes", color: C.green },
                    { value: "partially", label: "Partially", color: C.orange },
                    { value: "no", label: "No", color: "#c0392b" },
                  ]}
                />
              </Q>
              {(a.threatsAddressed === "yes" ||
                a.threatsAddressed === "partially") && (
                <Q label="How confident are you that the proposed actions will meaningfully reduce the identified threats within 5 years?">
                  <SelectGroup
                    value={a.threatReductionConfidence}
                    onChange={(v) => set("threatReductionConfidence", v)}
                    options={[
                      {
                        value: "high",
                        label: "High confidence",
                        color: C.green,
                      },
                      {
                        value: "moderate",
                        label: "Moderate confidence",
                        color: C.orange,
                      },
                      {
                        value: "low",
                        label: "Low confidence",
                        color: "#c0392b",
                      },
                    ]}
                  />
                </Q>
              )}
              <Q label="Is your project creating enabling conditions for future threat-reduction efforts beyond the project period?">
                <YesNo
                  value={a.enablingThreatReduction}
                  onChange={(v) => set("enablingThreatReduction", v)}
                />
              </Q>
            </>
          )}
        </div>
      );

    // ── HABITAT ──────────────────────────────────────────────────────────────
    if (s === "habitat")
      return (
        <div>
          <InstructionBox>
            <strong style={{ color: C.blue }}>Habitat Restoration:</strong> The
            timeframe for restoration to benefit the species determines whether
            it counts as Conservation Gain (short-term) or Recovery Potential
            (long-term). Even slow-acting restoration has significant value over
            longer horizons and can be captured in the Recovery Potential
            metric.
          </InstructionBox>
          <Q
            label="Is habitat restoration required at this site or within the species' range to support recovery?"
            mt={8}
          >
            <YesNo
              value={a.habitatRestorationRequired}
              onChange={(v) => set("habitatRestorationRequired", v)}
            />
          </Q>

          {a.habitatRestorationRequired === "yes" && (
            <Q
              label="Over what timeframe is restoration expected to directly benefit the species?"
              hint="Select the most appropriate timeframe for when the species will meaningfully benefit."
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  {
                    value: "within5",
                    label: "Within 5 years",
                    desc: "Conservation Gain — direct benefit within the project period",
                    color: C.green,
                  },
                  {
                    value: "5to10",
                    label: "5–10 years",
                    desc: "Conservation Gain + Recovery Potential — medium-term benefit",
                    color: C.teal,
                  },
                  {
                    value: "10to50",
                    label: "10–50 years",
                    desc: "Recovery Potential — long-term benefit",
                    color: C.orange,
                  },
                  {
                    value: "50to100",
                    label: "50–100 years",
                    desc: "Recovery Potential — very long-term benefit",
                    color: C.purple,
                  },
                ].map((opt) => {
                  const sel = a.restorationTimeframe === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => set("restorationTimeframe", opt.value)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        padding: "12px 16px",
                        borderRadius: 10,
                        cursor: "pointer",
                        textAlign: "left",
                        fontFamily: font,
                        border: sel
                          ? `2px solid ${opt.color}`
                          : `1.5px solid #cdd8e0`,
                        background: sel ? `${opt.color}0f` : "#ffffff",
                        boxShadow: sel
                          ? `0 0 0 1px ${opt.color}22`
                          : "0 1px 2px rgba(0,0,0,0.05)",
                      }}
                    >
                      <div
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          border: `2px solid ${sel ? opt.color : "#beccda"}`,
                          background: sel ? opt.color : "transparent",
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            color: sel ? opt.color : C.textPrimary,
                            fontWeight: sel ? "700" : "normal",
                            fontSize: 14,
                          }}
                        >
                          {opt.label}
                        </div>
                        <div
                          style={{
                            color: C.textMuted,
                            fontSize: 12,
                            marginTop: 2,
                          }}
                        >
                          {opt.desc}
                        </div>
                      </div>
                      {sel && (
                        <span style={{ color: opt.color, fontSize: 16 }}>
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </Q>
          )}

          <Q
            label="If conservation efforts are sustained over 100 years, what proportion of historical range could the species realistically reoccupy?"
            hint="Optional. Estimate to the nearest 10%. Informs the long-term Recovery Potential narrative."
          >
            <NumInput
              value={a.historicalRangeTarget}
              onChange={(v) => set("historicalRangeTarget", v)}
              placeholder="e.g. 40"
              unit="%"
              width={100}
            />
          </Q>
        </div>
      );

    // ── RESULT ───────────────────────────────────────────────────────────────
    if (s === "result" && pathway) {
      const { gains, potential, currentState, state5yr, state100yr } = pathway;
      const sp = a.speciesName || "the species";

      const gainText =
        gains.length > 0
          ? gains.map((g, i) => `${i + 1}. ${g}`).join("\n")
          : "No conservation gains identified based on current inputs.";
      const potText =
        potential.length > 0
          ? potential.map((p, i) => `${i + 1}. ${p}`).join("\n")
          : "No recovery potential statements generated based on current inputs.";
      const fullText = `RECOVERY PATHWAY — ${sp.toUpperCase()}\n\nCONSERVATION GAIN (5-year project period)\n${gainText}\n\nRECOVERY POTENTIAL (long-term, up to 100 years)\n${potText}${
        a.historicalRangeTarget
          ? `\n\nLong-term range target: With sustained effort over 100 years, ${sp} has the potential to reoccupy ~${
              a.historicalRangeTarget
            }% of its historical range (up from the current ${
              a.historicalRange || "estimated"
            }%).`
          : ""
      }`;

      const PathwayBlock = ({ items, color, emptyMsg }) =>
        items.length > 0 ? (
          <div
            style={{
              background: `${color}08`,
              border: `1.5px solid ${color}30`,
              borderRadius: 10,
              padding: "16px 18px",
            }}
          >
            {items.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 12,
                  marginBottom: i < items.length - 1 ? 14 : 0,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: `${color}18`,
                    border: `1.5px solid ${color}55`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 11,
                    color,
                    fontWeight: "bold",
                    fontFamily: font,
                  }}
                >
                  {i + 1}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: C.textSecondary,
                    lineHeight: 1.75,
                    fontFamily: font,
                    paddingTop: 3,
                  }}
                >
                  {item}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              background: "#f4f6f8",
              border: `1.5px solid #d0dce6`,
              borderRadius: 10,
              padding: "16px 18px",
              fontSize: 13,
              color: C.textMuted,
              fontFamily: font,
              fontStyle: "italic",
            }}
          >
            {emptyMsg}
          </div>
        );

      return (
        <div>
          {a.speciesName && (
            <div
              style={{
                fontStyle: "italic",
                fontSize: 18,
                color: C.textPrimary,
                marginBottom: 20,
                fontFamily: font,
                textAlign: "center",
              }}
            >
              {a.speciesName}
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 20,
              justifyContent: "center",
            }}
          >
            {a.siteRLCategory && (
              <span
                style={{
                  background: `${RL_COLORS[a.siteRLCategory]}15`,
                  border: `1.5px solid ${RL_COLORS[a.siteRLCategory]}55`,
                  borderRadius: 6,
                  padding: "3px 12px",
                  fontSize: 12,
                  color: RL_COLORS[a.siteRLCategory],
                  fontFamily: font,
                  fontWeight: "600",
                }}
              >
                {a.siteRLCategory} — {RL_LABELS[a.siteRLCategory]}
              </span>
            )}
            {a.numSites && (
              <span
                style={{
                  background: `${C.teal}10`,
                  border: `1.5px solid ${C.teal}44`,
                  borderRadius: 6,
                  padding: "3px 12px",
                  fontSize: 12,
                  color: C.teal,
                  fontFamily: font,
                  fontWeight: "600",
                }}
              >
                {a.numSites} working area{a.numSites !== "1" ? "s" : ""}{" "}
                occupied
              </span>
            )}
            {a.historicalRange && (
              <span
                style={{
                  background: `${C.blue}0f`,
                  border: `1.5px solid ${C.blue}33`,
                  borderRadius: 6,
                  padding: "3px 12px",
                  fontSize: 12,
                  color: C.blue,
                  fontFamily: font,
                  fontWeight: "600",
                }}
              >
                {a.historicalRange}% of historical range
              </span>
            )}
            {a.populationTrend && (
              <span
                style={{
                  background: "#f0f4f6",
                  border: `1.5px solid #cdd8e0`,
                  borderRadius: 6,
                  padding: "3px 12px",
                  fontSize: 12,
                  color: C.textSecondary,
                  fontFamily: font,
                }}
              >
                {
                  {
                    declining: "📉 Declining",
                    stable: "➡️ Stable",
                    increasing: "📈 Increasing",
                    unknown: "❓ Unknown trend",
                  }[a.populationTrend]
                }
              </span>
            )}
          </div>

          <GSTTrajectory
            currentState={currentState}
            state5yr={state5yr}
            state100yr={state100yr}
          />

          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: C.green,
                  }}
                />
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: "700",
                    color: C.green,
                    fontFamily: font,
                  }}
                >
                  Conservation Gain — 5 years
                </div>
              </div>
              <button
                onClick={() => copyText(gainText, "gain")}
                style={{
                  padding: "5px 14px",
                  borderRadius: 6,
                  border: `1.5px solid ${C.green}55`,
                  background: `${C.green}0f`,
                  color: C.green,
                  fontFamily: font,
                  fontSize: 12,
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                {copied === "gain" ? "✓ Copied" : "Copy"}
              </button>
            </div>
            <PathwayBlock
              items={gains}
              color={C.green}
              emptyMsg="No conservation gains identified. Consider whether reintroduction, supplementation, or threat reduction could generate gains within 5 years."
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    border: `2px dotted ${C.blue}`,
                  }}
                />
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: "700",
                    color: C.blue,
                    fontFamily: font,
                  }}
                >
                  Recovery Potential — up to 100 years
                </div>
              </div>
              <button
                onClick={() => copyText(potText, "potential")}
                style={{
                  padding: "5px 14px",
                  borderRadius: 6,
                  border: `1.5px solid ${C.blue}55`,
                  background: `${C.blue}0f`,
                  color: C.blue,
                  fontFamily: font,
                  fontSize: 12,
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                {copied === "potential" ? "✓ Copied" : "Copy"}
              </button>
            </div>
            <PathwayBlock
              items={potential}
              color={C.blue}
              emptyMsg="No recovery potential statements generated. Consider whether enabling conditions for long-term recovery (habitat restoration, captive breeding, translocation) are part of this project."
            />
          </div>

          {a.historicalRangeTarget && (
            <div
              style={{
                background: `${C.purple}08`,
                border: `1.5px solid ${C.purple}33`,
                borderRadius: 10,
                padding: "14px 18px",
                marginBottom: 20,
                fontFamily: font,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: C.purple,
                  fontWeight: "700",
                  marginBottom: 5,
                }}
              >
                📊 Long-term Range Target
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: C.textSecondary,
                  lineHeight: 1.75,
                }}
              >
                With sustained conservation effort over 100 years, <em>{sp}</em>{" "}
                has the potential to reoccupy approximately{" "}
                <strong style={{ color: C.purple }}>
                  {a.historicalRangeTarget}%
                </strong>{" "}
                of its historical range — up from the current{" "}
                {a.historicalRange
                  ? `${a.historicalRange}%`
                  : "estimated proportion"}
                .
              </div>
            </div>
          )}

          <button
            onClick={() => copyText(fullText, "all")}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 8,
              border: `1.5px solid ${C.teal}`,
              background: `${C.teal}0f`,
              color: C.teal,
              fontFamily: font,
              fontSize: 13,
              cursor: "pointer",
              fontWeight: "700",
              marginBottom: 16,
            }}
          >
            {copied === "all"
              ? "✓ Copied to clipboard!"
              : "📋 Copy full recovery pathway to clipboard"}
          </button>

          <p
            style={{
              color: C.textMuted,
              fontSize: 12,
              fontStyle: "italic",
              lineHeight: 1.7,
              fontFamily: font,
            }}
          >
            This pathway is a planning tool based on the IUCN Green Status of
            Species framework. Statements should be reviewed and adapted by the
            project team before inclusion in a formal proposal. For a full Green
            Status assessment, refer to the{" "}
            <a
              href="https://www.iucnredlist.org/resources/green-status-assessment-materials"
              target="_blank"
              rel="noreferrer"
              style={{ color: C.teal }}
            >
              IUCN Green Status assessment materials
            </a>
            .
          </p>
          <button
            onClick={restart}
            style={{
              marginTop: 12,
              padding: "12px 28px",
              borderRadius: 8,
              border: `1.5px solid #cdd8e0`,
              background: "transparent",
              color: C.textSecondary,
              fontFamily: font,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            ↺ Start New Assessment
          </button>
        </div>
      );
    }

    if (s === "result" && !pathway)
      return (
        <div
          style={{ color: C.textMuted, fontFamily: font, padding: "20px 0" }}
        >
          Generating pathway…
        </div>
      );
  };

  return (
    <div
      style={{
        fontFamily: font,
        background: C.pageBg,
        minHeight: "100vh",
        color: C.textPrimary,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#ffffff",
          borderBottom: `1px solid #dde8ee`,
          padding: "16px 28px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
        }}
      >
        <span style={{ fontSize: 26 }}>🟢</span>
        <div
          style={{
            fontSize: 17,
            fontWeight: "700",
            color: C.textPrimary,
            fontFamily: font,
          }}
        >
          IUCN Green Status Recovery Pathway
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          background: "#ffffff",
          padding: "10px 28px",
          borderBottom: `1px solid #dde8ee`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          {steps.map((ss, i) => (
            <div
              key={ss.id}
              style={{
                fontSize: 11,
                color: i === step ? C.green : i < step ? C.teal : "#b0c4d0",
                textTransform: "uppercase",
                letterSpacing: 1,
                textAlign: "center",
                flex: 1,
                fontFamily: font,
                fontWeight: i === step ? "700" : "normal",
              }}
            >
              {i < step ? "✓" : i === step ? "●" : "○"}
            </div>
          ))}
        </div>
        <div style={{ background: "#e4ecf0", borderRadius: 4, height: 3 }}>
          <div
            style={{
              background: `linear-gradient(90deg,${C.green},${C.teal})`,
              borderRadius: 4,
              height: 3,
              width: `${progress}%`,
              transition: "width 0.4s ease",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 4,
          }}
        >
          {steps.map((ss, i) => (
            <div
              key={ss.id}
              style={{
                fontSize: 9,
                color: i === step ? C.green : "#b0c4d0",
                textAlign: "center",
                flex: 1,
                overflow: "hidden",
                fontFamily: font,
                fontWeight: i === step ? "700" : "normal",
              }}
            >
              {ss.title}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 24px" }}>
        <div
          style={{
            background: "#ffffff",
            border: `1px solid #dde8ee`,
            borderRadius: 12,
            padding: "28px 28px 24px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          <h2
            style={{
              color: C.textPrimary,
              fontSize: 20,
              margin: "0 0 20px",
              paddingBottom: 14,
              borderBottom: `1px solid #e8eff4`,
              fontFamily: font,
              fontWeight: "700",
            }}
          >
            {steps[step].title}
          </h2>
          {renderStep()}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 20,
          }}
        >
          {step > 0 && step < steps.length - 1 ? (
            <button
              onClick={back}
              style={{
                padding: "12px 24px",
                borderRadius: 8,
                border: `1.5px solid #cdd8e0`,
                background: "#ffffff",
                color: C.textSecondary,
                fontFamily: font,
                fontSize: 15,
                cursor: "pointer",
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
              }}
            >
              ← Back
            </button>
          ) : (
            <div />
          )}
          {step < steps.length - 1 && (
            <button
              onClick={next}
              style={{
                padding: "12px 28px",
                borderRadius: 8,
                border: `none`,
                background: `linear-gradient(135deg,${C.green},${C.teal})`,
                color: "#ffffff",
                fontFamily: font,
                fontSize: 15,
                cursor: "pointer",
                fontWeight: "700",
                boxShadow: `0 3px 10px ${C.green}44`,
              }}
            >
              {step === steps.length - 2
                ? "🌿 Generate Recovery Pathway"
                : "Next →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
