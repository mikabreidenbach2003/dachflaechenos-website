/* @ds-bundle: {"format":3,"namespace":"DachflChenOSDesignSystem_9ae4b5","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Button","sourcePath":"components/controls/Button.jsx"},{"name":"GlassBadge","sourcePath":"components/controls/GlassBadge.jsx"},{"name":"Input","sourcePath":"components/controls/Input.jsx"},{"name":"Pill","sourcePath":"components/controls/Pill.jsx"},{"name":"ScoreChip","sourcePath":"components/controls/ScoreChip.jsx"},{"name":"SegmentedControl","sourcePath":"components/controls/SegmentedControl.jsx"},{"name":"StatusPill","sourcePath":"components/controls/StatusPill.jsx"},{"name":"TagChip","sourcePath":"components/controls/TagChip.jsx"},{"name":"ComplianceNote","sourcePath":"components/display/ComplianceNote.jsx"},{"name":"DataTable","sourcePath":"components/display/DataTable.jsx"},{"name":"Eyebrow","sourcePath":"components/display/Eyebrow.jsx"},{"name":"ProgressDots","sourcePath":"components/display/ProgressDots.jsx"},{"name":"StatCard","sourcePath":"components/display/StatCard.jsx"},{"name":"WizardCard","sourcePath":"components/display/WizardCard.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"7ec293c00faf","components/controls/Button.jsx":"2f2b9f96a822","components/controls/GlassBadge.jsx":"c3686abf2977","components/controls/Input.jsx":"8441dd367362","components/controls/Pill.jsx":"70822464dc3f","components/controls/ScoreChip.jsx":"bc2a27343455","components/controls/SegmentedControl.jsx":"746ae867e6a3","components/controls/StatusPill.jsx":"1b49d598b5b4","components/controls/TagChip.jsx":"457f480e9111","components/controls/useStyleOnce.js":"3fc3faa1ce5b","components/display/ComplianceNote.jsx":"417265114d9b","components/display/DataTable.jsx":"398ad92d4e11","components/display/Eyebrow.jsx":"5fa16806536b","components/display/ProgressDots.jsx":"cbf9a920dccb","components/display/StatCard.jsx":"796a89979d57","components/display/WizardCard.jsx":"4339d43dad6f","ui_kits/app/LeadsView.jsx":"576685817f29","ui_kits/app/MailView.jsx":"4a4d92eacb3b","ui_kits/app/ScanView.jsx":"fe8dba6b6d85","ui_kits/app/Shell.jsx":"e50ec110ec3a"},"inlinedExternals":[],"unexposedExports":[{"name":"scoreColor","sourcePath":"components/controls/ScoreChip.jsx"},{"name":"useStyleOnce","sourcePath":"components/controls/useStyleOnce.js"}]} */

(() => {

const __ds_ns = (window.DachflChenOSDesignSystem_9ae4b5 = window.DachflChenOSDesignSystem_9ae4b5 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Dachflächen OS logo. Icon tile (roof/house mark, gold→petrol gradient rim)
 * + "DACHFLÄCHEN" wordmark with the "OS" bubble beside it and an "· Akquise"
 * subline. Built from tokens; pass `src` to swap in final artwork later.
 *
 * variant: "horizontal" (tile + lockup), "wordmark" (lockup only),
 *          "mark" (tile only), "stacked" (tile above lockup).
 * tone:    "dark" = light ink (navy bar / dark surfaces), "light" = dark ink.
 */
function Logo({
  variant = "horizontal",
  tone = "dark",
  size = 15,
  subtitle = "Akquise",
  showSubtitle = true,
  src = null,
  alt = "Dachflächen OS · Akquise",
  className = "",
  style,
  ...rest
}) {
  const dark = tone === "dark";
  const ink = dark ? "var(--off, #eef3f9)" : "var(--ink, #1a3050)";
  const sub = dark ? "rgba(232,237,245,.60)" : "rgba(26,48,80,.56)";
  const bubbleLine = dark ? "rgba(200,168,75,.55)" : "rgba(154,127,46,.55)";
  const bubbleInk = dark ? "#d8bd6a" : "var(--gold-d, #9a7f2e)";
  const dot = "var(--gold, #c8a84b)";
  if (src) {
    return /*#__PURE__*/React.createElement("img", _extends({
      src: src,
      alt: alt,
      className: className,
      style: {
        height: size * 2.6,
        width: "auto",
        display: "block",
        ...style
      }
    }, rest));
  }

  // --- Icon tile: gradient rim + navy face + petrol roof/house mark ---
  const tile = size * 2.55;
  const iconPx = tile * 0.56;
  const mark = /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-grid",
      placeItems: "center",
      flex: "none",
      width: tile,
      height: tile,
      borderRadius: size * 0.72,
      background: "linear-gradient(150deg, var(--gold, #c8a84b), var(--blue-strong, #3f8fbf))",
      padding: 1.6,
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "grid",
      placeItems: "center",
      width: "100%",
      height: "100%",
      borderRadius: size * 0.62,
      background: "var(--navy, #0b1628)",
      color: "var(--blue-l, #79bcd9)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: iconPx,
    height: iconPx,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3.4 11.3 12 4l8.6 7.3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5.9 9.8V20h12.2V9.8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.1 16.4 12 13.5l2.9 2.9"
  }))));

  // --- Wordmark lock-up: DACHFLÄCHEN + OS bubble / · Akquise ---
  const osBubble = /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
      fontSize: size * 0.6,
      fontWeight: 600,
      letterSpacing: ".12em",
      color: bubbleInk,
      border: `1px solid ${bubbleLine}`,
      borderRadius: 999,
      padding: `${size * 0.12}px ${size * 0.4}px`,
      lineHeight: 1
    }
  }, "OS");
  const lockup = /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      gap: size * 0.24,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
      fontSize: size,
      fontWeight: 600,
      letterSpacing: ".15em",
      textTransform: "uppercase",
      color: ink,
      lineHeight: 1
    }
  }, "Dachfl\xE4chen"), osBubble), showSubtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.34
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: size * 0.32,
      height: size * 0.32,
      borderRadius: 999,
      background: dot,
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body, "DM Sans", sans-serif)',
      fontSize: size * 0.56,
      fontWeight: 500,
      letterSpacing: ".26em",
      textTransform: "uppercase",
      color: sub,
      lineHeight: 1
    }
  }, subtitle)));
  if (variant === "mark") return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    role: "img",
    "aria-label": alt,
    style: style
  }, rest), mark);
  if (variant === "wordmark") return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    role: "img",
    "aria-label": alt,
    style: style
  }, rest), lockup);
  if (variant === "stacked") return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    role: "img",
    "aria-label": alt,
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      gap: size * 0.6,
      ...style
    }
  }, rest), mark, lockup);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    role: "img",
    "aria-label": alt,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.85,
      ...style
    }
  }, rest), mark, lockup);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/controls/GlassBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small warning capsule for a material caveat on a roof (e.g. glass roof).
 * Gold-toned outline — an inline "look here" flag, never a filled alarm.
 */
function GlassBadge({
  children = "⚠ Glas",
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      display: "inline-block",
      fontFamily: "var(--font-body)",
      fontSize: 11,
      color: "var(--gold-d)",
      border: "1px solid #e3d3a0",
      borderRadius: "var(--r-pill)",
      padding: "2px 9px",
      whiteSpace: "nowrap",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { GlassBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/GlassBadge.jsx", error: String((e && e.message) || e) }); }

// components/controls/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Status pill with a leading colour dot — used for connection / live states
 * ("Verbunden"). Neutral surface + line; the dot carries the signal colour.
 */
function Pill({
  dotColor = "var(--blue)",
  children,
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      border: "1px solid var(--line)",
      background: "var(--surface)",
      borderRadius: "var(--r-pill)",
      padding: "7px 13px",
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--ink-dim)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: 999,
      flex: "none",
      background: dotColor
    }
  }), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Pill.jsx", error: String((e && e.message) || e) }); }

// components/controls/ScoreChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Roof-score gradient stops (grey-blue → petrol → gold). */
const LO = "#8fb0c4",
  MID = "#57a4cc",
  HI = "#c8a84b";
const MIN = 36.5,
  MAX = 81.8;
function mix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a),
    B = p(b);
  return "#" + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, "0")).join("");
}

/** The exact score→color logic from the app. Exported for reuse. */
function scoreColor(s) {
  let t = (s - MIN) / (MAX - MIN);
  t = Math.max(0, Math.min(1, t));
  return t < 0.5 ? mix(LO, MID, t * 2) : mix(MID, HI, (t - 0.5) * 2);
}

/**
 * The signature Dach-Score chip. Colour encodes value: grey-blue = low,
 * petrol = mid, gold = peak roof. German decimal comma.
 */
function ScoreChip({
  score,
  className = "",
  style,
  ...rest
}) {
  const label = String(score).replace(".", ",");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      display: "inline-block",
      minWidth: 44,
      textAlign: "center",
      padding: "3px 8px",
      borderRadius: "var(--r-chip)",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: 12,
      fontVariantNumeric: "tabular-nums",
      color: "#0b1628",
      background: scoreColor(score),
      ...style
    }
  }, rest), label);
}
Object.assign(__ds_scope, { scoreColor, ScoreChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/ScoreChip.jsx", error: String((e && e.message) || e) }); }

// components/controls/useStyleOnce.js
try { (() => {
/**
 * Injects a component's CSS once per document. Lets components carry their
 * own hover/focus/active states while staying self-contained.
 */
function useStyleOnce(id, css) {
  React.useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement("style");
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
  }, [id, css]);
}
Object.assign(__ds_scope, { useStyleOnce });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/useStyleOnce.js", error: String((e && e.message) || e) }); }

// components/controls/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.dfx-btn{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-body);
  font-weight:var(--fw-medium);border-radius:var(--r-control);cursor:pointer;
  transition:background .15s,color .15s,border-color .15s;white-space:nowrap;
  line-height:1;text-decoration:none}
.dfx-btn:disabled{opacity:.45;cursor:not-allowed}

.dfx-btn--primary{background:var(--navy-1);color:var(--off);border:1px solid var(--navy-2)}
.dfx-btn--primary:not(:disabled):hover{background:var(--navy-2)}

.dfx-btn--ghost{background:var(--surface);color:var(--ink-dim);border:1px solid var(--line)}
.dfx-btn--ghost:not(:disabled):hover{background:var(--surface-2);color:var(--ink)}

.dfx-btn--gold{background:var(--gold);color:#0b1628;border:1px solid var(--gold-d)}
.dfx-btn--gold:not(:disabled):hover{filter:brightness(.96)}

.dfx-btn--sm{padding:7px 12px;font-size:12px}
.dfx-btn--md{padding:10px 16px;font-size:12.5px}
.dfx-btn--lg{padding:12px 20px;font-size:14px}
`;

/**
 * Primary action button. Navy = structure/primary, ghost = secondary,
 * gold = highest-value action (use sparingly).
 */
function Button({
  variant = "primary",
  size = "md",
  icon = null,
  iconRight = null,
  disabled = false,
  as = "button",
  className = "",
  children,
  ...rest
}) {
  __ds_scope.useStyleOnce("dfx-btn-css", CSS);
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `dfx-btn dfx-btn--${variant} dfx-btn--${size} ${className}`,
    disabled: Tag === "button" ? disabled : undefined
  }, rest), icon, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Button.jsx", error: String((e && e.message) || e) }); }

// components/controls/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.dfx-input{width:100%;border:1px solid var(--line);background:var(--surface);
  border-radius:var(--r-control);padding:10px 13px;font-family:var(--font-body);
  font-size:13px;font-weight:var(--fw-light);color:var(--ink);
  transition:border-color .15s,box-shadow .15s}
.dfx-input::placeholder{color:var(--ink-dim)}
.dfx-input:focus{outline:none;border-color:var(--blue);
  box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 18%,transparent)}
`;

/**
 * Text input — quiet surface, petrol focus ring. Full-width by default.
 */
function Input({
  className = "",
  ...rest
}) {
  __ds_scope.useStyleOnce("dfx-input-css", CSS);
  return /*#__PURE__*/React.createElement("input", _extends({
    className: `dfx-input ${className}`
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Input.jsx", error: String((e && e.message) || e) }); }

// components/controls/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.dfx-seg{display:inline-flex;background:var(--surface-2);border:1px solid var(--line);
  border-radius:var(--r-pill);padding:3px}
.dfx-seg button{border:none;background:none;border-radius:var(--r-pill);padding:6px 13px;
  font-family:var(--font-body);font-size:11.5px;font-weight:var(--fw-medium);
  color:var(--ink-dim);cursor:pointer;transition:color .15s}
.dfx-seg button:hover{color:var(--ink)}
.dfx-seg button.on{background:var(--surface);color:var(--ink);box-shadow:var(--shadow-sm)}
`;

/**
 * Segmented control — mutually exclusive options in a pill track
 * (e.g. scan depth: Schnellscan / Standardscan / Tiefenscan).
 * Controlled: pass `value` + `onChange`.
 */
function SegmentedControl({
  options = [],
  value,
  onChange,
  className = "",
  ...rest
}) {
  __ds_scope.useStyleOnce("dfx-seg-css", CSS);
  const items = options.map(o => typeof o === "string" ? {
    value: o,
    label: o
  } : o);
  const active = value ?? items[0]?.value;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `dfx-seg ${className}`,
    role: "tablist"
  }, rest), items.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "tab",
    "aria-selected": o.value === active,
    className: o.value === active ? "on" : "",
    onClick: () => onChange && onChange(o.value)
  }, o.label)));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/controls/StatusPill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.dfx-statuspill{display:inline-block;border-radius:var(--r-pill);padding:4px 11px;
  font-family:var(--font-body);font-size:11px;font-weight:var(--fw-medium);
  border:1px solid;line-height:1.2;white-space:nowrap}
`;

/** Named pipeline states → their signature border/text colour. */
const TONES = {
  neu: {
    color: "var(--ink-dim)",
    border: "var(--line)"
  },
  kontaktiert: {
    color: "var(--blue)",
    border: "var(--blue)"
  },
  termin: {
    color: "var(--gold-d)",
    border: "var(--gold-d)"
  } // highest value
};

/**
 * Lead-status pill: outlined, colour carries the pipeline stage.
 * Termin uses gold (highest value); Neu is the quiet default.
 */
function StatusPill({
  status = "neu",
  children,
  className = "",
  style,
  ...rest
}) {
  __ds_scope.useStyleOnce("dfx-statuspill-css", CSS);
  const tone = TONES[String(status).toLowerCase()] || TONES.neu;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `dfx-statuspill ${className}`,
    style: {
      color: tone.color,
      borderColor: tone.border,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/controls/TagChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.dfx-tagchip{border:1px solid color-mix(in srgb,var(--blue) 35%,var(--line));
  background:color-mix(in srgb,var(--blue) 9%,var(--surface-2));color:var(--ink);
  border-radius:var(--r-pill);padding:5px 11px;font-family:var(--font-body);
  font-size:11.5px;font-variant-numeric:tabular-nums;cursor:pointer;
  transition:background .15s}
.dfx-tagchip:hover{background:color-mix(in srgb,var(--blue) 16%,var(--surface-2))}
`;

/**
 * Insertable variable chip for mail templates ([Firma], [Fläche m²] …).
 * Petrol-tinted; click to insert the token at the cursor.
 */
function TagChip({
  children,
  onClick,
  className = "",
  ...rest
}) {
  __ds_scope.useStyleOnce("dfx-tagchip-css", CSS);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: `dfx-tagchip ${className}`,
    onClick: onClick
  }, rest), children);
}
Object.assign(__ds_scope, { TagChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/TagChip.jsx", error: String((e && e.message) || e) }); }

// components/display/ComplianceNote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Compliance / info note — petrol-tinted panel with a leading glyph.
 * For DSGVO and other "you should know" statements, calm not alarming.
 */
function ComplianceNote({
  icon = "ℹ",
  children,
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    style: {
      display: "flex",
      gap: 10,
      background: "color-mix(in srgb, var(--blue) 8%, var(--surface))",
      border: "1px solid color-mix(in srgb, var(--blue) 28%, var(--line))",
      borderRadius: "var(--r-metric)",
      padding: "12px 15px",
      fontFamily: "var(--font-body)",
      fontWeight: 300,
      fontSize: 12,
      color: "var(--ink-dim)",
      lineHeight: 1.55,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      flex: "none",
      color: "var(--blue)"
    }
  }, icon), /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { ComplianceNote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ComplianceNote.jsx", error: String((e && e.message) || e) }); }

// components/display/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.dfx-table{border-collapse:collapse;width:100%;background:var(--surface);
  border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden;
  font-family:var(--font-body)}
.dfx-table thead th{text-align:left;font-size:10px;letter-spacing:.1em;
  text-transform:uppercase;color:var(--ink-dim);font-weight:600;padding:11px 14px;
  border-bottom:1px solid var(--line)}
.dfx-table tbody td{padding:12px 14px;border-bottom:1px solid var(--line);
  font-size:12.5px;font-weight:var(--fw-light);color:var(--ink);
  font-variant-numeric:tabular-nums}
.dfx-table tbody tr:last-child td{border-bottom:none}
.dfx-table tbody tr:hover{background:var(--surface-2)}
`;

/**
 * Data table — the leads grid. Uppercase micro headers, tabular figures,
 * row hover. Pass `columns` + `rows`, or compose <thead>/<tbody> as children.
 */
function DataTable({
  columns,
  rows,
  children,
  className = "",
  ...rest
}) {
  __ds_scope.useStyleOnce("dfx-table-css", CSS);
  if (children) {
    return /*#__PURE__*/React.createElement("table", _extends({
      className: `dfx-table ${className}`
    }, rest), children);
  }
  return /*#__PURE__*/React.createElement("table", _extends({
    className: `dfx-table ${className}`
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((c, i) => /*#__PURE__*/React.createElement("th", {
    key: i
  }, c)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, r.map((cell, j) => /*#__PURE__*/React.createElement("td", {
    key: j
  }, cell))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/display/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The signature eyebrow: an uppercase micro-label preceded by a short gold
 * rule. A recurring structural detail — don't drop the gold dash.
 */
function Eyebrow({
  children,
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 9,
      fontFamily: "var(--font-body)",
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: ".24em",
      textTransform: "uppercase",
      color: "var(--blue)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 1,
      background: "var(--gold)",
      display: "block",
      flex: "none"
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/display/ProgressDots.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Step progress dots. The active step stretches into a short gold bar;
 * the rest stay small and muted.
 */
function ProgressDots({
  steps = 3,
  current = 0,
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      ...style
    }
  }, rest), Array.from({
    length: steps
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      height: 6,
      width: i === current ? 20 : 6,
      borderRadius: 999,
      display: "inline-block",
      background: i === current ? "var(--gold)" : "var(--ink-dim)",
      transition: "width .2s, background .2s"
    }
  })));
}
Object.assign(__ds_scope, { ProgressDots });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ProgressDots.jsx", error: String((e && e.message) || e) }); }

// components/display/StatCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * KPI card — big Playfair number over an uppercase key. Two emphases:
 * "card" (white, boxed, gold-free) and "metric" (sunken, gold top-rule).
 */
function StatCard({
  label,
  value,
  variant = "card",
  className = "",
  style,
  ...rest
}) {
  const isMetric = variant === "metric";
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    style: {
      background: isMetric ? "var(--surface-2)" : "var(--surface)",
      border: isMetric ? "none" : "1px solid var(--line)",
      borderTop: isMetric ? "2px solid var(--gold)" : "1px solid var(--line)",
      borderRadius: isMetric ? "var(--r-metric)" : "var(--r-card)",
      padding: isMetric ? "13px" : "15px 17px",
      boxShadow: isMetric ? "none" : "var(--shadow-sm)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 9,
      letterSpacing: isMetric ? ".1em" : ".12em",
      textTransform: "uppercase",
      color: "var(--ink-dim)",
      marginBottom: isMetric ? 6 : 8
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 500,
      fontSize: isMetric ? 20 : 26,
      lineHeight: 1,
      fontVariantNumeric: "tabular-nums",
      color: "var(--ink)"
    }
  }, value));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/display/WizardCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.dfx-wcard{border:1px solid var(--line);border-radius:var(--r-card);padding:16px 18px;
  cursor:pointer;background:var(--surface);transition:border-color .15s,background .15s}
.dfx-wcard:not(.dis):hover{border-color:color-mix(in srgb,var(--blue) 40%,var(--line))}
.dfx-wcard.on{border-color:color-mix(in srgb,var(--blue) 60%,var(--line));
  background:color-mix(in srgb,var(--blue) 6%,var(--surface))}
.dfx-wcard.dis{opacity:.45;cursor:not-allowed}
.dfx-wcard .t{font-family:var(--font-body);font-weight:600;font-size:13px;color:var(--ink)}
.dfx-wcard .d{font-family:var(--font-body);font-weight:var(--fw-light);font-size:12.5px;
  color:var(--ink-dim);margin-top:5px;line-height:1.55}
`;

/**
 * Selectable choice card for wizard steps (scan mode, plan, etc.).
 * Petrol wash + border when selected.
 */
function WizardCard({
  title,
  description,
  selected = false,
  disabled = false,
  onClick,
  className = "",
  style,
  ...rest
}) {
  __ds_scope.useStyleOnce("dfx-wcard-css", CSS);
  const cls = ["dfx-wcard", selected ? "on" : "", disabled ? "dis" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "button",
    "aria-pressed": selected,
    "aria-disabled": disabled,
    onClick: disabled ? undefined : onClick,
    style: style
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, title), description && /*#__PURE__*/React.createElement("div", {
    className: "d"
  }, description));
}
Object.assign(__ds_scope, { WizardCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/WizardCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/LeadsView.jsx
try { (() => {
// Leads view — the pipeline grid with filters, KPIs and status chips.
const leadsNS = window.DachflChenOSDesignSystem_9ae4b5;
const LEADS = [{
  obj: "SE-SA Großhandel",
  ort: "Harburg",
  area: "34.614 m²",
  kwp: "3.980",
  score: 81.8,
  status: "termin",
  glass: false
}, {
  obj: "Möbelhaus Nord",
  ort: "Wilhelmsburg",
  area: "12.900 m²",
  kwp: "1.480",
  score: 64,
  status: "kontaktiert",
  glass: false
}, {
  obj: "Logistikpark Süd",
  ort: "Neuland",
  area: "28.100 m²",
  kwp: "3.230",
  score: 78,
  status: "kontaktiert",
  glass: false
}, {
  obj: "Gärtnerei Tatenberg",
  ort: "Tatenberg",
  area: "4.200 m²",
  kwp: "480",
  score: 48,
  status: "neu",
  glass: true
}, {
  obj: "Kfz-Zentrum Harburg",
  ort: "Harburg",
  area: "9.600 m²",
  kwp: "1.100",
  score: 55,
  status: "neu",
  glass: false
}, {
  obj: "Agrar Genossenschaft",
  ort: "Kirchwerder",
  area: "18.400 m²",
  kwp: "2.110",
  score: 72,
  status: "termin",
  glass: false
}];
function LeadsView({
  onCompose
}) {
  const {
    Eyebrow,
    DataTable,
    ScoreChip,
    StatusPill,
    GlassBadge,
    SegmentedControl,
    Button,
    StatCard
  } = leadsNS;
  const [filter, setFilter] = React.useState("Alle");
  const map = {
    Alle: null,
    Neu: "neu",
    Kontaktiert: "kontaktiert",
    Termin: "termin"
  };
  const rows = LEADS.filter(l => !map[filter] || l.status === map[filter]);
  const labels = {
    neu: "Neu",
    kontaktiert: "Kontaktiert",
    termin: "Termin"
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: leadsStyles.head
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Pipeline"), /*#__PURE__*/React.createElement("h2", {
    style: leadsStyles.h2
  }, "Leads \xB7 Hamburg-Harburg")), /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ["Alle", "Neu", "Kontaktiert", "Termin"],
    value: filter,
    onChange: setFilter
  })), /*#__PURE__*/React.createElement("div", {
    style: leadsStyles.kpis
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Leads gesamt",
    value: "128",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "In Kontakt",
    value: "34",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "metric",
    label: "Termine",
    value: "8",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "\xD8 Score",
    value: "61,4",
    style: {
      flex: 1
    }
  })), /*#__PURE__*/React.createElement(DataTable, null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Objekt"), /*#__PURE__*/React.createElement("th", null, "Ort"), /*#__PURE__*/React.createElement("th", null, "Fl\xE4che"), /*#__PURE__*/React.createElement("th", null, "kWp"), /*#__PURE__*/React.createElement("th", null, "Score"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: "right"
    }
  }, "Aktion"))), /*#__PURE__*/React.createElement("tbody", null, rows.map((l, i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      fontWeight: 500
    }
  }, l.obj, " ", l.glass && /*#__PURE__*/React.createElement(GlassBadge, null)), /*#__PURE__*/React.createElement("td", {
    style: {
      color: "var(--ink-dim)"
    }
  }, l.ort), /*#__PURE__*/React.createElement("td", null, l.area), /*#__PURE__*/React.createElement("td", null, l.kwp), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement(ScoreChip, {
    score: l.score
  })), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement(StatusPill, {
    status: l.status
  }, labels[l.status])), /*#__PURE__*/React.createElement("td", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => onCompose && onCompose(l)
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph-light ph-envelope-simple",
    style: {
      fontSize: 14
    }
  }), " Anschreiben")))))));
}
const leadsStyles = {
  head: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 18,
    gap: 16
  },
  h2: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 24,
    margin: "10px 0 0"
  },
  kpis: {
    display: "flex",
    gap: 12,
    marginBottom: 18
  }
};
window.LeadsView = LeadsView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/LeadsView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/MailView.jsx
try { (() => {
// Mail view — outreach composer with insertable variable chips + live preview.
const mailNS = window.DachflChenOSDesignSystem_9ae4b5;
const VARS = ["[Firma]", "[Fläche m²]", "[kWp]", "[Stromersparnis]", "[Pacht]", "[Ort]"];
const TEMPLATE = `Sehr geehrte Damen und Herren von [Firma],

Ihre Dachfläche in [Ort] mit rund [Fläche m²] eignet sich hervorragend für eine PV-Anlage — nach unserer Analyse rund [kWp] kWp und eine jährliche Stromersparnis von [Stromersparnis].

Gerne rechnen wir Ihnen ein unverbindliches Pacht-Modell ([Pacht]) durch.

Beste Grüße
Miriam Kant · Dachflächen OS`;
function MailView({
  lead
}) {
  const {
    Eyebrow,
    TagChip,
    Button,
    StatCard,
    ScoreChip,
    StatusPill
  } = mailNS;
  const [body, setBody] = React.useState(TEMPLATE);
  const ref = React.useRef(null);
  const l = lead || {
    obj: "SE-SA Großhandel",
    ort: "Harburg",
    area: "34.614 m²",
    kwp: "3.980",
    score: 81.8,
    status: "termin"
  };
  const insert = token => {
    const el = ref.current;
    const at = el ? el.selectionStart : body.length;
    setBody(body.slice(0, at) + token + body.slice(el ? el.selectionEnd : body.length));
    setTimeout(() => el && el.focus(), 0);
  };

  // Naive preview substitution for the demo.
  const preview = body.replaceAll("[Firma]", l.obj).replaceAll("[Ort]", l.ort).replaceAll("[Fläche m²]", l.area).replaceAll("[kWp]", l.kwp + " kWp").replaceAll("[Stromersparnis]", "≈ 610.000 €/Jahr").replaceAll("[Pacht]", "4,80 €/m²/Jahr");
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Anschreiben"), /*#__PURE__*/React.createElement("div", {
    style: mailStyles.head
  }, /*#__PURE__*/React.createElement("h2", {
    style: mailStyles.h2
  }, l.obj), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(ScoreChip, {
    score: l.score
  }), /*#__PURE__*/React.createElement(StatusPill, {
    status: l.status
  }, l.status === "termin" ? "Termin" : l.status === "kontaktiert" ? "Kontaktiert" : "Neu"))), /*#__PURE__*/React.createElement("div", {
    style: mailStyles.grid
  }, /*#__PURE__*/React.createElement("div", {
    style: mailStyles.editor
  }, /*#__PURE__*/React.createElement("div", {
    style: mailStyles.tagbar
  }, VARS.map(v => /*#__PURE__*/React.createElement(TagChip, {
    key: v,
    onClick: () => insert(v)
  }, v))), /*#__PURE__*/React.createElement("textarea", {
    ref: ref,
    value: body,
    onChange: e => setBody(e.target.value),
    style: mailStyles.textarea
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: /*#__PURE__*/React.createElement("i", {
      className: "ph-light ph-paper-plane-tilt",
      style: {
        fontSize: 16
      }
    })
  }, "Senden"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "Als Entwurf sichern"))), /*#__PURE__*/React.createElement("div", {
    style: mailStyles.preview
  }, /*#__PURE__*/React.createElement("div", {
    style: mailStyles.previewLabel
  }, "Vorschau"), /*#__PURE__*/React.createElement("div", {
    style: mailStyles.previewMeta
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: mailStyles.metaK
  }, "An"), " kontakt@se-sa.de"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: mailStyles.metaK
  }, "Betreff"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)"
    }
  }, "Ihre Dachfl\xE4che in ", l.ort))), /*#__PURE__*/React.createElement("pre", {
    style: mailStyles.previewBody
  }, preview))));
}
const mailStyles = {
  head: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    margin: "10px 0 20px",
    gap: 16
  },
  h2: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 24,
    margin: 0
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
    alignItems: "start"
  },
  editor: {
    background: "var(--surface)",
    border: "1px solid var(--line)",
    borderRadius: "var(--r-setcard)",
    padding: 18,
    boxShadow: "var(--shadow-sm)"
  },
  tagbar: {
    display: "flex",
    flexWrap: "wrap",
    gap: 7,
    alignItems: "center",
    background: "var(--surface-2)",
    border: "1px solid var(--line)",
    borderRadius: "var(--r-metric)",
    padding: "11px 13px",
    marginBottom: 14
  },
  textarea: {
    width: "100%",
    minHeight: 300,
    border: "1px solid var(--line)",
    background: "var(--surface)",
    borderRadius: "var(--r-control)",
    padding: "14px 15px",
    fontFamily: "var(--font-body)",
    fontWeight: 300,
    fontSize: 13.5,
    lineHeight: 1.7,
    color: "var(--ink)",
    resize: "vertical",
    boxSizing: "border-box"
  },
  preview: {
    background: "var(--surface)",
    border: "1px solid var(--line)",
    borderRadius: "var(--r-setcard)",
    padding: 20,
    boxShadow: "var(--shadow-sm)"
  },
  previewLabel: {
    fontSize: 9,
    letterSpacing: ".12em",
    textTransform: "uppercase",
    color: "var(--ink-dim)",
    fontWeight: 600,
    marginBottom: 14
  },
  previewMeta: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    paddingBottom: 14,
    marginBottom: 16,
    borderBottom: "1px solid var(--line)",
    fontSize: 13
  },
  metaK: {
    display: "inline-block",
    width: 54,
    color: "var(--ink-dim)",
    fontSize: 11
  },
  previewBody: {
    margin: 0,
    fontFamily: "var(--font-body)",
    fontWeight: 300,
    fontSize: 13.5,
    lineHeight: 1.7,
    color: "var(--ink)",
    whiteSpace: "pre-wrap"
  }
};
window.MailView = MailView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/MailView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/ScanView.jsx
try { (() => {
// Scan view — configure a region scan; stylized map with scored roof markers.
const scanNS = window.DachflChenOSDesignSystem_9ae4b5;

// Local copy of the app's score→colour ramp (bundle exposes only PascalCase).
function scanMix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a),
    B = p(b);
  return "#" + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, "0")).join("");
}
function scoreColor(s) {
  let t = (s - 36.5) / (81.8 - 36.5);
  t = Math.max(0, Math.min(1, t));
  return t < 0.5 ? scanMix("#8fb0c4", "#57a4cc", t * 2) : scanMix("#57a4cc", "#c8a84b", (t - 0.5) * 2);
}
function ScanMap({
  scanning
}) {
  // Stylized map region (not a real tile map): navy field, grid, scored pins.
  const pins = [{
    x: 24,
    y: 30,
    s: 81.8,
    big: true
  }, {
    x: 58,
    y: 22,
    s: 64
  }, {
    x: 72,
    y: 48,
    s: 55
  }, {
    x: 40,
    y: 58,
    s: 48
  }, {
    x: 82,
    y: 68,
    s: 42
  }, {
    x: 30,
    y: 74,
    s: 68
  }, {
    x: 60,
    y: 70,
    s: 78
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: scanStyles.map
  }, /*#__PURE__*/React.createElement("div", {
    style: scanStyles.mapGrid
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...scanStyles.radius,
      ...(scanning ? scanStyles.radiusOn : null)
    }
  }), pins.map((p, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    title: String(p.s),
    style: {
      position: "absolute",
      left: `${p.x}%`,
      top: `${p.y}%`,
      width: p.big ? 18 : 12,
      height: p.big ? 18 : 12,
      borderRadius: 999,
      background: scoreColor(p.s),
      transform: "translate(-50%,-50%)",
      boxShadow: p.big ? "0 0 0 5px color-mix(in srgb,var(--gold) 30%,transparent)" : "0 0 0 3px rgba(255,255,255,.14)",
      border: "1.5px solid rgba(255,255,255,.7)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: scanStyles.mapChip
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph-light ph-map-pin"
  }), " Umkreis 5\xA0km \xB7 128 D\xE4cher"));
}
function ScanView({
  onScan
}) {
  const {
    Eyebrow,
    SegmentedControl,
    WizardCard,
    Input,
    Button,
    ComplianceNote,
    StatCard
  } = scanNS;
  const [mode, setMode] = React.useState("umkreis");
  const [depth, setDepth] = React.useState("Standardscan");
  const [scanning, setScanning] = React.useState(false);
  const start = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      onScan && onScan();
    }, 1200);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: scanStyles.grid
  }, /*#__PURE__*/React.createElement("div", {
    style: scanStyles.left
  }, /*#__PURE__*/React.createElement(ScanMap, {
    scanning: scanning
  }), /*#__PURE__*/React.createElement("div", {
    style: scanStyles.kpis
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "D\xE4cher gefunden",
    value: "128",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "metric",
    label: "Projektvolumen",
    value: "7,0 Mio \u20AC",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Spitzen-D\xE4cher",
    value: "6",
    style: {
      flex: 1
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: scanStyles.panel
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Neuer Scan"), /*#__PURE__*/React.createElement("h2", {
    style: scanStyles.h2
  }, "Region absuchen"), /*#__PURE__*/React.createElement("p", {
    style: scanStyles.lede
  }, "Fl\xE4che w\xE4hlen, Tiefe festlegen, starten. Treffer landen direkt in deinen Leads."), /*#__PURE__*/React.createElement("div", {
    style: scanStyles.label
  }, "Modus"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(WizardCard, {
    title: "Umkreis-Scan",
    description: "Mittelpunkt per Karten-Klick setzen.",
    selected: mode === "umkreis",
    onClick: () => setMode("umkreis")
  }), /*#__PURE__*/React.createElement(WizardCard, {
    title: "Raster-Scan",
    description: "Wohngebiete, kleinr\xE4umig gerastert.",
    selected: mode === "raster",
    onClick: () => setMode("raster")
  })), /*#__PURE__*/React.createElement("div", {
    style: scanStyles.label
  }, "Region"), /*#__PURE__*/React.createElement(Input, {
    placeholder: "Region eingeben, z. B. Hamburg-Harburg",
    defaultValue: "Hamburg-Harburg"
  }), /*#__PURE__*/React.createElement("div", {
    style: scanStyles.label
  }, "Suchtiefe"), /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ["Schnellscan", "Standardscan", "Tiefenscan"],
    value: depth,
    onChange: setDepth
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: start,
    icon: /*#__PURE__*/React.createElement("i", {
      className: "ph-light ph-crosshair-simple",
      style: {
        fontSize: 16
      }
    })
  }, scanning ? "Scan läuft…" : "Scan starten"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "Abbrechen")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(ComplianceNote, null, "Leads entstehen und bleiben auf deinen eigenen API-Keys \u2014 du bist Verantwortlicher im Sinne der DSGVO."))));
}
const scanStyles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 380px",
    gap: 20,
    alignItems: "start"
  },
  left: {
    display: "flex",
    flexDirection: "column",
    gap: 16
  },
  map: {
    position: "relative",
    height: 420,
    borderRadius: "var(--r-card)",
    overflow: "hidden",
    border: "1px solid var(--line)",
    background: "radial-gradient(120% 90% at 30% 20%, #16294a 0%, #0b1628 70%)"
  },
  mapGrid: {
    position: "absolute",
    inset: 0,
    backgroundImage: "linear-gradient(rgba(121,188,217,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(121,188,217,.10) 1px,transparent 1px)",
    backgroundSize: "44px 44px"
  },
  radius: {
    position: "absolute",
    left: "24%",
    top: "30%",
    width: 220,
    height: 220,
    borderRadius: 999,
    transform: "translate(-50%,-50%)",
    border: "1.5px dashed rgba(200,168,75,.55)",
    background: "radial-gradient(closest-side,rgba(200,168,75,.10),transparent)",
    transition: "box-shadow .4s"
  },
  radiusOn: {
    boxShadow: "0 0 0 8px rgba(87,164,204,.14)"
  },
  mapChip: {
    position: "absolute",
    left: 14,
    bottom: 14,
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    background: "rgba(11,22,40,.72)",
    color: "var(--off)",
    border: "1px solid rgba(121,188,217,.24)",
    borderRadius: 999,
    padding: "6px 12px",
    fontSize: 11.5,
    backdropFilter: "blur(4px)"
  },
  kpis: {
    display: "flex",
    gap: 12
  },
  panel: {
    background: "var(--surface)",
    border: "1px solid var(--line)",
    borderRadius: "var(--r-setcard)",
    padding: "22px 22px 24px",
    boxShadow: "var(--shadow-sm)"
  },
  h2: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 24,
    margin: "12px 0 6px"
  },
  lede: {
    color: "var(--ink-dim)",
    fontSize: 13.5,
    margin: "0 0 8px",
    lineHeight: 1.55
  },
  label: {
    fontSize: 9,
    letterSpacing: ".12em",
    textTransform: "uppercase",
    color: "var(--ink-dim)",
    fontWeight: 600,
    margin: "22px 0 10px"
  }
};
window.ScanView = ScanView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/ScanView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Shell.jsx
try { (() => {
// Dachflächen OS — App shell: navy structure sidebar + top bar.
// Composes design-system tokens; icons via Phosphor (light).
const {
  Pill: DfxPill
} = window.DachflChenOSDesignSystem_9ae4b5;
const NAV = [{
  id: "scan",
  icon: "ph-crosshair-simple",
  label: "Scan"
}, {
  id: "leads",
  icon: "ph-list-magnifying-glass",
  label: "Leads"
}, {
  id: "mail",
  icon: "ph-envelope-simple",
  label: "Mails"
}];
function Shell({
  view,
  onNav,
  children,
  kpi
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: shellStyles.root
  }, /*#__PURE__*/React.createElement("aside", {
    style: shellStyles.side
  }, /*#__PURE__*/React.createElement("div", {
    style: shellStyles.brand
  }, /*#__PURE__*/React.createElement("span", {
    style: shellStyles.mark
  }, "\u25F2"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: shellStyles.brandName
  }, "Dachfl\xE4chen"), /*#__PURE__*/React.createElement("div", {
    style: shellStyles.brandOS
  }, "OS"))), /*#__PURE__*/React.createElement("nav", {
    style: shellStyles.nav
  }, NAV.map(n => {
    const on = n.id === view;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      onClick: () => onNav(n.id),
      style: {
        ...shellStyles.navItem,
        ...(on ? shellStyles.navItemOn : null)
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: `ph-light ${n.icon}`,
      style: {
        fontSize: 18
      }
    }), /*#__PURE__*/React.createElement("span", null, n.label), on && /*#__PURE__*/React.createElement("span", {
      style: shellStyles.navRule
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: shellStyles.sideFoot
  }, /*#__PURE__*/React.createElement(DfxPill, {
    dotColor: "var(--blue)"
  }, "API verbunden"))), /*#__PURE__*/React.createElement("div", {
    style: shellStyles.main
  }, /*#__PURE__*/React.createElement("header", {
    style: shellStyles.topbar
  }, /*#__PURE__*/React.createElement("div", {
    style: shellStyles.crumb
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ink-dim)"
    }
  }, "Region"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--line)"
    }
  }, "/"), /*#__PURE__*/React.createElement("span", null, "Hamburg-Harburg")), /*#__PURE__*/React.createElement("div", {
    style: shellStyles.topRight
  }, kpi, /*#__PURE__*/React.createElement("div", {
    style: shellStyles.avatar
  }, "MK"))), /*#__PURE__*/React.createElement("div", {
    style: shellStyles.canvas
  }, children)));
}
const shellStyles = {
  root: {
    display: "flex",
    height: "100%",
    minHeight: 720,
    background: "var(--base)",
    color: "var(--ink)",
    fontFamily: "var(--font-body)",
    fontWeight: 300
  },
  side: {
    width: 208,
    flex: "none",
    background: "var(--navy)",
    color: "var(--off)",
    display: "flex",
    flexDirection: "column",
    padding: "20px 14px"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "4px 8px 22px"
  },
  mark: {
    fontSize: 22,
    color: "var(--gold)",
    lineHeight: 1
  },
  brandName: {
    fontFamily: "var(--font-display)",
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1
  },
  brandOS: {
    fontSize: 9,
    letterSpacing: ".28em",
    textTransform: "uppercase",
    color: "var(--blue-l)",
    marginTop: 3
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 3,
    flex: 1
  },
  navItem: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: 11,
    background: "none",
    border: "none",
    color: "rgba(232,237,245,.62)",
    padding: "10px 12px",
    borderRadius: 9,
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    textAlign: "left"
  },
  navItemOn: {
    background: "rgba(121,188,217,.12)",
    color: "var(--off)"
  },
  navRule: {
    position: "absolute",
    left: 0,
    top: 9,
    bottom: 9,
    width: 2,
    borderRadius: 2,
    background: "var(--gold)"
  },
  sideFoot: {
    paddingTop: 14,
    borderTop: "1px solid rgba(121,188,217,.16)"
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0
  },
  topbar: {
    height: 58,
    flex: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 26px",
    borderBottom: "1px solid var(--line)",
    background: "color-mix(in srgb,var(--base) 82%,transparent)",
    backdropFilter: "blur(8px)"
  },
  crumb: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    fontSize: 13
  },
  topRight: {
    display: "flex",
    alignItems: "center",
    gap: 16
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 999,
    background: "var(--navy-1)",
    color: "var(--off)",
    display: "grid",
    placeItems: "center",
    fontSize: 11,
    fontWeight: 600
  },
  canvas: {
    flex: 1,
    overflow: "auto",
    padding: 26
  }
};
window.Shell = Shell;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Shell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.GlassBadge = __ds_scope.GlassBadge;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.ScoreChip = __ds_scope.ScoreChip;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.TagChip = __ds_scope.TagChip;

__ds_ns.ComplianceNote = __ds_scope.ComplianceNote;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.ProgressDots = __ds_scope.ProgressDots;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.WizardCard = __ds_scope.WizardCard;

})();
