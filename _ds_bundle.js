/* @ds-bundle: {"format":3,"namespace":"DreivitalDesignSystem_1e15d1","components":[{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"ProcessStep","sourcePath":"components/content/ProcessStep.jsx"},{"name":"SectionHeading","sourcePath":"components/content/SectionHeading.jsx"},{"name":"ServiceCard","sourcePath":"components/content/ServiceCard.jsx"},{"name":"StatCard","sourcePath":"components/content/StatCard.jsx"},{"name":"Testimonial","sourcePath":"components/content/Testimonial.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconBubble","sourcePath":"components/core/IconBubble.jsx"},{"name":"Pill","sourcePath":"components/core/Pill.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"}],"sourceHashes":{"components/content/Card.jsx":"5bcfbd64ed89","components/content/ProcessStep.jsx":"2c4741d4099f","components/content/SectionHeading.jsx":"b8b5c5e25545","components/content/ServiceCard.jsx":"33b47985d14f","components/content/StatCard.jsx":"afc747fe531e","components/content/Testimonial.jsx":"981a01e50795","components/core/Avatar.jsx":"3acd67eab67a","components/core/Button.jsx":"77f430900965","components/core/IconBubble.jsx":"90f996f74747","components/core/Pill.jsx":"cc3107aaa052","components/forms/Field.jsx":"7e9c6ef45f4a","sections-bottom.jsx":"70ff2b4a61a6","sections-top.jsx":"990dc7806a24","sections-v3-top.jsx":"fc160a4e5b68","ui_kits/website/icons.jsx":"7b75a75494b1","ui_kits/website/sections-bottom.jsx":"2c0cd463f244","ui_kits/website/sections-top.jsx":"da46934a79e8","ui_kits/website/sections-v2-bottom.jsx":"442cb49eba8b","ui_kits/website/sections-v2-top.jsx":"00c07316d5b2","ui_kits/website/sections-v3-bottom.jsx":"155ba75f7b0b","ui_kits/website/sections-v3-top.jsx":"5ffe4f723b2c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DreivitalDesignSystem_1e15d1 = window.DreivitalDesignSystem_1e15d1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — base surface. White by default; soft radius + low shadow.
 * Use as a wrapper for custom content, or pass `media` for an image header.
 */
function Card({
  children,
  variant = "white",
  media = null,
  mediaHeight = 200,
  padding = 28,
  radius = "var(--radius-lg)",
  hover = false,
  style = {},
  ...rest
}) {
  const variants = {
    white: {
      bg: "#fff",
      color: "var(--text-body)",
      border: "1px solid var(--border)",
      shadow: "var(--shadow-sm)"
    },
    warm: {
      bg: "var(--sand-100)",
      color: "var(--text-body)",
      border: "1px solid transparent",
      shadow: "none"
    },
    tint: {
      bg: "var(--brand-50)",
      color: "var(--brand-900)",
      border: "1px solid transparent",
      shadow: "none"
    },
    deep: {
      bg: "var(--brand-950)",
      color: "var(--text-on-deep-dim)",
      border: "1px solid transparent",
      shadow: "var(--shadow-md)"
    },
    solid: {
      bg: "var(--brand-500)",
      color: "#fff",
      border: "1px solid transparent",
      shadow: "var(--shadow-brand)"
    }
  };
  const v = variants[variant] || variants.white;
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => hover && setH(true),
    onMouseLeave: () => hover && setH(false),
    style: {
      background: v.bg,
      color: v.color,
      border: v.border,
      borderRadius: radius,
      boxShadow: h ? "var(--shadow-lg)" : v.shadow,
      overflow: "hidden",
      transition: "box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)",
      transform: h ? "translateY(-3px)" : "none",
      ...style
    }
  }, rest), media && /*#__PURE__*/React.createElement("div", {
    style: {
      height: mediaHeight,
      overflow: "hidden"
    }
  }, typeof media === "string" ? /*#__PURE__*/React.createElement("img", {
    src: media,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }) : media), /*#__PURE__*/React.createElement("div", {
    style: {
      padding
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/ProcessStep.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProcessStep — numbered horizontal step with title, text, meta fields and image.
 * Mirrors the Template's "01 / 02 / 03" treatment journey.
 */
function ProcessStep({
  index = "01",
  title,
  text,
  meta = [],
  image,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "dv-process-step",
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) 220px",
      gap: 28,
      alignItems: "center",
      background: "#fff",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-xl)",
      padding: 24,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", { className: "dv-process-text" }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.6rem",
      color: "var(--brand-500)",
      letterSpacing: "-0.02em"
    }
  }, index), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "10px 0 0",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.35rem",
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
      color: "var(--text-strong)"
    }
  }, title), text && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      maxWidth: 540,
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      lineHeight: 1.6,
      color: "var(--text-body)"
    }
  }, text), meta.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 28,
      marginTop: 18,
      paddingTop: 18,
      borderTop: "1px solid var(--border)"
    }
  }, meta.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.72rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, m.label), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.98rem",
      color: "var(--brand-600)"
    }
  }, m.value))))), image && /*#__PURE__*/React.createElement("div", {
    className: "dv-process-image",
    style: {
      alignSelf: "stretch",
      minHeight: 150,
      borderRadius: "var(--radius-lg)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })));
}
Object.assign(__ds_scope, { ProcessStep });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProcessStep.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionHeading — eyebrow + headline (with optional italic editorial accent) + lead.
 * The accent uses Newsreader italic, the brand's emphasis treatment (see Template).
 * Pass the headline as children; wrap the emphasis word in <em> to get the accent.
 */
function SectionHeading({
  eyebrow,
  children,
  lead,
  align = "left",
  tone = "dark",
  // "dark" on light bg · "light" on deep bg
  maxWidth = 640,
  style = {},
  ...rest
}) {
  const isLight = tone === "light";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      maxWidth: align === "center" ? maxWidth : "none",
      marginLeft: align === "center" ? "auto" : 0,
      marginRight: align === "center" ? "auto" : 0,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "var(--fs-eyebrow)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: isLight ? "var(--brand-300)" : "var(--brand-600)",
      marginBottom: 16
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "var(--fs-h2)",
      lineHeight: "var(--lh-snug)",
      letterSpacing: "var(--ls-tight)",
      color: isLight ? "#fff" : "var(--text-strong)"
    }
  }, children), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "18px 0 0",
      maxWidth: 560,
      marginLeft: align === "center" ? "auto" : 0,
      marginRight: align === "center" ? "auto" : 0,
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-lead)",
      lineHeight: "var(--lh-relaxed)",
      color: isLight ? "var(--text-on-deep-dim)" : "var(--text-body)"
    }
  }, lead));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ServiceCard — image-led offering card with title, text and an arrow link.
 * Used for the services grid and the three core offering blocks.
 */
function ServiceCard({
  image,
  icon = null,
  eyebrow,
  title,
  text,
  href = "#",
  cta = "Mehr erfahren",
  style = {},
  ...rest
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: "flex",
      flexDirection: "column",
      background: "#fff",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      textDecoration: "none",
      boxShadow: h ? "var(--shadow-lg)" : "var(--shadow-sm)",
      transform: h ? "translateY(-4px)" : "none",
      transition: "box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)",
      ...style
    }
  }, rest), image && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "4 / 3",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      transform: h ? "scale(1.05)" : "scale(1)",
      transition: "transform var(--dur-slow) var(--ease-out)"
    }
  }), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 16,
      top: 16,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 44,
      height: 44,
      borderRadius: 999,
      background: "rgba(255,255,255,0.92)",
      color: "var(--brand-600)",
      backdropFilter: "blur(4px)"
    }
  }, icon)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "24px 24px 26px",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      flex: 1
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.74rem",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--brand-600)"
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.3rem",
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
      color: "var(--text-strong)"
    }
  }, title), text && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      lineHeight: 1.6,
      color: "var(--text-body)"
    }
  }, text), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: "auto",
      paddingTop: 14,
      display: "inline-flex",
      alignItems: "center",
      gap: 9,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.9rem",
      color: "var(--brand-600)"
    }
  }, cta, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 26,
      height: 26,
      borderRadius: 999,
      background: "var(--brand-50)",
      transform: h ? "translateX(3px)" : "none",
      transition: "transform var(--dur) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  }))))));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/content/StatCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StatCard — large metric with label and supporting line.
 * Mirrors the Template's "100+ Certified" / "100k+ Satisfied" blocks.
 */
function StatCard({
  value,
  label,
  text,
  variant = "white",
  style = {},
  ...rest
}) {
  const variants = {
    white: {
      bg: "#fff",
      border: "1px solid var(--border)",
      num: "var(--text-strong)",
      lab: "var(--text-strong)",
      txt: "var(--text-muted)"
    },
    tint: {
      bg: "var(--brand-50)",
      border: "1px solid transparent",
      num: "var(--brand-700)",
      lab: "var(--brand-900)",
      txt: "var(--ink-600)"
    },
    solid: {
      bg: "var(--brand-500)",
      border: "1px solid transparent",
      num: "#fff",
      lab: "#fff",
      txt: "rgba(255,255,255,0.82)"
    },
    sand: {
      bg: "var(--sand-100)",
      border: "1px solid transparent",
      num: "var(--brand-700)",
      lab: "var(--ink-800)",
      txt: "var(--ink-600)"
    }
  };
  const v = variants[variant] || variants.white;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: v.bg,
      border: v.border,
      borderRadius: "var(--radius-lg)",
      padding: "28px 26px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "clamp(2.4rem, 1.6rem + 2vw, 3.2rem)",
      lineHeight: 1,
      letterSpacing: "-0.03em",
      color: v.num
    }
  }, value), label && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.05rem",
      color: v.lab
    }
  }, label), text && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "8px 0 0",
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      lineHeight: 1.55,
      color: v.txt
    }
  }, text));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — circular image (or initials fallback). Used in testimonials and team rows.
 */
function Avatar({
  src,
  alt = "",
  initials,
  size = 48,
  ring = false,
  style = {},
  ...rest
}) {
  const base = {
    width: size,
    height: size,
    flex: "0 0 auto",
    borderRadius: "999px",
    objectFit: "cover",
    background: "var(--sand-200)",
    boxShadow: ring ? "0 0 0 3px #fff, 0 0 0 4px var(--border)" : "none",
    ...style
  };
  if (src) return /*#__PURE__*/React.createElement("img", _extends({
    src: src,
    alt: alt,
    style: base
  }, rest));
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: size * 0.4,
      color: "var(--brand-700)",
      background: "var(--brand-50)"
    }
  }, rest), initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/content/Testimonial.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Testimonial — patient quote with author, role and rating.
 * `tone="light"` for placement on deep/sand backgrounds.
 */
function Testimonial({
  quote,
  author,
  role,
  avatarSrc,
  initials,
  rating = 5,
  tone = "dark",
  style = {},
  ...rest
}) {
  const isLight = tone === "light";
  const quoteColor = isLight ? "#fff" : "var(--text-strong)";
  const metaColor = isLight ? "var(--text-on-deep-dim)" : "var(--text-muted)";
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 22,
      ...style
    }
  }, rest), rating > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      gap: 3,
      color: "var(--brand-500)"
    },
    "aria-label": `${rating} von 5`
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement("svg", {
    key: i,
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: i < rating ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6L3.5 9.5l6.6-.9z",
    strokeLinejoin: "round"
  })))), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      textAlign: "left",
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(1.3rem, 1rem + 1.3vw, 1.9rem)",
      lineHeight: 1.4,
      letterSpacing: "0",
      color: "rgb(11,31,58)"
    }
  }, "\u201C", quote, "\u201D"), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    src: avatarSrc,
    initials: initials,
    size: 48,
    ring: isLight
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1rem",
      textAlign: "left",
      color: isLight ? "#fff" : "var(--text-strong)"
    }
  }, author), role && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.875rem",
      color: metaColor
    }
  }, role))));
}
Object.assign(__ds_scope, { Testimonial });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Testimonial.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Dreivital Button — pill action with optional trailing arrow-circle.
 * Variants: primary (blue), secondary (sand outline), ghost, deep (on dark), white (on dark).
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  iconLeft = null,
  href,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      pad: "9px 16px",
      fs: "0.875rem",
      gap: 8,
      circle: 24
    },
    md: {
      pad: "13px 22px",
      fs: "0.95rem",
      gap: 10,
      circle: 30
    },
    lg: {
      pad: "17px 28px",
      fs: "1.02rem",
      gap: 12,
      circle: 36
    }
  };
  const s = sizes[size] || sizes.md;
  const hasCircle = arrow;
  const variants = {
    primary: {
      bg: "var(--brand-500)",
      color: "#fff",
      border: "1px solid var(--brand-500)",
      shadow: "var(--shadow-brand)",
      circleBg: "rgba(255,255,255,0.18)",
      circleColor: "#fff"
    },
    secondary: {
      bg: "transparent",
      color: "var(--text-strong)",
      border: "1px solid var(--border-strong)",
      shadow: "none",
      circleBg: "var(--brand-500)",
      circleColor: "#fff"
    },
    ghost: {
      bg: "transparent",
      color: "var(--brand-600)",
      border: "1px solid transparent",
      shadow: "none",
      circleBg: "var(--brand-50)",
      circleColor: "var(--brand-600)"
    },
    deep: {
      bg: "var(--brand-950)",
      color: "#fff",
      border: "1px solid var(--brand-950)",
      shadow: "var(--shadow-md)",
      circleBg: "rgba(255,255,255,0.16)",
      circleColor: "#fff"
    },
    white: {
      bg: "#fff",
      color: "var(--brand-950)",
      border: "1px solid #fff",
      shadow: "var(--shadow-md)",
      circleBg: "var(--brand-500)",
      circleColor: "#fff"
    }
  };
  const v = variants[variant] || variants.primary;
  const cls = {
    display: "inline-flex",
    alignItems: "center",
    gap: hasCircle ? s.gap + 2 : s.gap,
    paddingLeft: s.pad.split(" ")[1],
    paddingRight: hasCircle ? "6px" : s.pad.split(" ")[1],
    paddingTop: s.pad.split(" ")[0],
    paddingBottom: s.pad.split(" ")[0],
    fontFamily: "var(--font-body)",
    fontWeight: 600,
    fontSize: s.fs,
    lineHeight: 1,
    letterSpacing: "-0.01em",
    color: v.color,
    background: v.bg,
    border: v.border,
    borderRadius: "var(--radius-pill)",
    boxShadow: v.shadow,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    textDecoration: "none",
    transition: "transform var(--dur) var(--ease-out), box-shadow var(--dur), background var(--dur), opacity var(--dur)",
    whiteSpace: "nowrap",
    ...style
  };
  const circle = hasCircle ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: s.circle,
      height: s.circle,
      borderRadius: "999px",
      background: v.circleBg,
      color: v.circleColor,
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  }))) : null;
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    },
    "aria-hidden": "true"
  }, iconLeft), /*#__PURE__*/React.createElement("span", null, children), circle);
  const Tag = href ? "a" : "button";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    style: cls,
    disabled: Tag === "button" ? disabled : undefined,
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "translateY(0)";
    }
  }, rest), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconBubble.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconBubble — circular container for a single icon. Used in service cards,
 * contact rows, and feature lists. Blue-on-tint by default.
 */
function IconBubble({
  children,
  size = 48,
  variant = "tint",
  style = {},
  ...rest
}) {
  const variants = {
    tint: {
      bg: "var(--brand-50)",
      color: "var(--brand-600)"
    },
    solid: {
      bg: "var(--brand-500)",
      color: "#fff"
    },
    deep: {
      bg: "var(--brand-950)",
      color: "#fff"
    },
    sand: {
      bg: "var(--sand-200)",
      color: "var(--brand-700)"
    },
    onDeep: {
      bg: "rgba(255,255,255,0.12)",
      color: "#fff"
    },
    white: {
      bg: "#fff",
      color: "var(--brand-600)"
    }
  };
  const v = variants[variant] || variants.tint;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      flex: "0 0 auto",
      borderRadius: "999px",
      background: v.bg,
      color: v.color,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconBubble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconBubble.jsx", error: String((e && e.message) || e) }); }

// components/core/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pill — small rounded chip/tag. Optional leading dot or icon.
 * Used for categories, eyebrow labels, and status flags ("Qualitop-zertifiziert").
 */
function Pill({
  children,
  variant = "tint",
  dot = false,
  icon = null,
  style = {},
  ...rest
}) {
  const variants = {
    tint: {
      bg: "var(--brand-50)",
      color: "var(--brand-700)",
      border: "transparent"
    },
    sand: {
      bg: "var(--sand-100)",
      color: "var(--ink-700)",
      border: "transparent"
    },
    solid: {
      bg: "var(--brand-500)",
      color: "#fff",
      border: "transparent"
    },
    outline: {
      bg: "transparent",
      color: "var(--text-strong)",
      border: "var(--border-strong)"
    },
    onDeep: {
      bg: "rgba(255,255,255,0.10)",
      color: "#fff",
      border: "rgba(255,255,255,0.18)"
    }
  };
  const v = variants[variant] || variants.tint;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      padding: "6px 13px",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.8rem",
      letterSpacing: "-0.005em",
      color: v.color,
      background: v.bg,
      border: `1px solid ${v.border}`,
      borderRadius: "999px",
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 999,
      background: "currentColor",
      flex: "0 0 auto"
    },
    "aria-hidden": "true"
  }), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    },
    "aria-hidden": "true"
  }, icon), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Pill.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Field — labelled text input / textarea for contact and booking forms.
 */
function Field({
  label,
  type = "text",
  as = "input",
  placeholder,
  hint,
  required = false,
  tone = "light",
  // "light" on white · "deep" on dark sections
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const isDeep = tone === "deep";
  const base = {
    width: "100%",
    boxSizing: "border-box",
    padding: as === "textarea" ? "14px 16px" : "13px 16px",
    fontFamily: "var(--font-body)",
    fontSize: "1rem",
    color: isDeep ? "#fff" : "var(--text-strong)",
    background: isDeep ? "rgba(255,255,255,0.06)" : "#fff",
    border: `1px solid ${focus ? "var(--brand-500)" : isDeep ? "var(--border-on-deep)" : "var(--border-strong)"}`,
    borderRadius: "var(--radius-md)",
    outline: "none",
    boxShadow: focus ? "var(--ring)" : "none",
    transition: "border-color var(--dur), box-shadow var(--dur)",
    resize: as === "textarea" ? "vertical" : undefined,
    minHeight: as === "textarea" ? 120 : undefined
  };
  const Tag = as === "textarea" ? "textarea" : "input";
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.875rem",
      color: isDeep ? "rgba(255,255,255,0.86)" : "var(--text-strong)"
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--brand-500)"
    }
  }, " *")), /*#__PURE__*/React.createElement(Tag, _extends({
    type: as === "textarea" ? undefined : type,
    placeholder: placeholder,
    required: required,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: base
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.8rem",
      color: isDeep ? "rgba(255,255,255,0.6)" : "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// sections-bottom.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Dreivital homepage — bottom sections: Process, Services, Testimonial, Contact, Footer
const DSb = window.DreivitalDesignSystem_1e15d1;
const {
  Button: BtnB,
  Pill: PillB,
  IconBubble: BubbleB,
  SectionHeading: HeadB,
  ServiceCard: CardB,
  ProcessStep,
  Testimonial,
  Field
} = DSb;
const IconB = window.Icon;
const IMGB = window.IMG;
const Cont = window.DVContainer;

// ───────────────────────── Process ─────────────────────────
function Process() {
  const steps = [{
    index: "01",
    title: "Erstgespräch & Befund",
    text: "Wir nehmen dich als Mensch wahr, hören zu und finden gemeinsam die Ursache deiner Beschwerden.",
    meta: [{
      label: "Dauer",
      value: "30–45 Min"
    }, {
      label: "Ort",
      value: "Heerbrugg"
    }, {
      label: "Mit",
      value: "Therapeut:in"
    }],
    image: IMGB.proc1
  }, {
    index: "02",
    title: "Individueller Therapieplan",
    text: "Auf dich abgestimmte Behandlung nach FOI — gezielt an der Ursache, nicht nur am Symptom.",
    meta: [{
      label: "Methode",
      value: "FOI"
    }, {
      label: "Frequenz",
      value: "Nach Bedarf"
    }, {
      label: "Abrechnung",
      value: "Verordnung / ZV"
    }],
    image: IMGB.proc2
  }, {
    index: "03",
    title: "Aktiv bleiben & Training",
    text: "Wir begleiten dich vom Befund bis zum eigenständigen, präventiven Training für nachhaltige Stabilität.",
    meta: [{
      label: "Bereich",
      value: "MTT / Fitness"
    }, {
      label: "Geräte",
      value: "SensoPro"
    }, {
      label: "Ziel",
      value: "Eigenständigkeit"
    }],
    image: IMGB.proc3
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement(SectionHeading, {
    align: "center",
    eyebrow: "Dein Weg bei uns",
    lead: "Strukturiert, transparent und immer mit dir im Mittelpunkt."
  }, "Wir gehen der Ursache ", /*#__PURE__*/React.createElement("em", null, "auf den Grund")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18,
      marginTop: 48
    }
  }, steps.map(s => /*#__PURE__*/React.createElement(ProcessStep, _extends({
    key: s.index
  }, s))))));
}

// ───────────────────────── Services grid ─────────────────────────
function Services() {
  const items = [{
    image: IMGB.s1,
    eyebrow: "Physiotherapie",
    title: "Physiotherapie nach FOI",
    text: "Funktionelle Orthonomie & Integration — am Grund der Beschwerde."
  }, {
    image: IMGB.s2,
    eyebrow: "Training",
    title: "Medizinische Trainingstherapie",
    text: "Begleiteter, gezielter Aufbau nach der Therapie."
  }, {
    image: IMGB.s3,
    eyebrow: "Therapie",
    title: "Stosswellentherapie",
    text: "Wirksam bei chronischen Sehnen- und Muskelbeschwerden."
  }, {
    image: IMGB.s4,
    eyebrow: "Kinder",
    title: "Kinderphysiotherapie",
    text: "Einfühlsame Begleitung der Kleinsten."
  }, {
    image: IMGB.s5,
    eyebrow: "Reha",
    title: "Ambulante Lungenreha",
    text: "Atmung und Ausdauer gezielt stärken."
  }, {
    image: IMGB.s6,
    eyebrow: "Therapie",
    title: "Triggerpunkttherapie",
    text: "Verspannungen lösen, Beweglichkeit zurückgewinnen."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--bg-warm)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 24,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(HeadB, {
    eyebrow: "Leistungen im Detail",
    lead: "Ein breites Spektrum \u2014 abgestimmt auf deine Bed\xFCrfnisse."
  }, "Welche L\xF6sungen wir ", /*#__PURE__*/React.createElement("em", null, "anbieten")), /*#__PURE__*/React.createElement(BtnB, {
    variant: "secondary",
    arrow: true
  }, "Alle Leistungen")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 22,
      marginTop: 44
    },
    className: "dv-3col"
  }, items.map(it => /*#__PURE__*/React.createElement(CardB, _extends({
    key: it.title
  }, it, {
    cta: "Mehr erfahren"
  }))))));
}

// ───────────────────────── Testimonial ─────────────────────────
function TestimonialBlock() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-sand)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont, {
    style: {
      maxWidth: 880
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(BubbleB, {
    variant: "white",
    size: 54,
    style: {
      margin: "0 auto"
    }
  }, IconB.leaf({
    size: 24
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Testimonial, {
    quote: "Da wird man als Patient wahrgenommen, im Gespr\xE4ch auf den Menschen eingegangen und mit viel Kompetenz und Fachwissen behandelt. Sehr sympathisch und absolut empfehlenswert.",
    author: "Heidi B.",
    role: "Patientin \xB7 Google Rezension",
    initials: "HB",
    rating: 5
  }))));
}

// ───────────────────────── Contact ─────────────────────────
function Contact() {
  const rows = [{
    icon: IconB.phone,
    label: "Telefon",
    value: "+41 71 726 77 99"
  }, {
    icon: IconB.mail,
    label: "E-Mail",
    value: "info@dreivital.ch"
  }, {
    icon: IconB.mapPin,
    label: "Adresse",
    value: "TPT Zentrum Locher GmbH · Heerbrugg"
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--brand-950)",
      color: "#fff",
      padding: "var(--section-y) 0",
      backgroundColor: "rgb(11, 31, 58)"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(HeadB, {
    tone: "light",
    eyebrow: "Kontakt",
    lead: "Vereinbare deinen Termin ganz einfach \u2014 wir melden uns pers\xF6nlich bei dir zur\xFCck."
  }, "Was d\xFCrfen wir f\xFCr dich ", /*#__PURE__*/React.createElement("em", null, "tun?")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      marginTop: 32
    }
  }, rows.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.label,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(BubbleB, {
    variant: "onDeep",
    size: 46
  }, r.icon({
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.78rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "var(--text-on-deep-dim)"
    }
  }, r.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.02rem",
      color: "#fff",
      marginTop: 2
    }
  }, r.value))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      paddingTop: 24,
      borderTop: "1px solid var(--border-on-deep)",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, IconB.clock({
    size: 18,
    style: {
      color: "var(--brand-300)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-on-deep-dim)"
    }
  }, "Mo\u2013Do 08:00\u201318:30 \xB7 Fr 08:00\u201316:30"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid var(--border-on-deep)",
      borderRadius: "var(--radius-xl)",
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "Name",
    placeholder: "Vor- und Nachname"
  }), /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "Telefon",
    placeholder: "+41 \u2026"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "E-Mail",
    type: "email",
    placeholder: "name@example.ch"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "Dein Anliegen",
    as: "textarea",
    placeholder: "Wie k\xF6nnen wir dir helfen?"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "lg",
    arrow: true,
    style: {
      width: "100%",
      justifyContent: "center"
    }
  }, "Termin anfragen"))))));
}

// ───────────────────────── Footer ─────────────────────────
function Footer() {
  const cols = [{
    h: "Leistungen",
    items: ["Physiotherapie", "Fitness & Training", "Vitalangebot", "Kompetenzzentrum"]
  }, {
    h: "Praxis",
    items: ["Über uns", "Team", "FOI-Methode", "Kontakt"]
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "#fff",
      borderTop: "1px solid var(--border)",
      padding: "56px 0 32px"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
      gap: 40
    },
    className: "dv-foot"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-ink.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 30
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "18px 0 0",
      maxWidth: 240,
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      lineHeight: 1.6,
      color: "var(--text-muted)"
    }
  }, "Zentrum f\xFCr Physiotherapie & Gesundheit. Der Mensch im Vordergrund."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(BubbleB, {
    variant: "tint",
    size: 40
  }, IconB.instagram({
    size: 18
  })), /*#__PURE__*/React.createElement(BubbleB, {
    variant: "tint",
    size: 40
  }, IconB.facebook({
    size: 18
  })))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "var(--text-strong)",
      marginBottom: 14
    }
  }, c.h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 9
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, i))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "var(--text-strong)",
      marginBottom: 14
    }
  }, "\xD6ffnungszeiten"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-muted)",
      lineHeight: 1.9
    }
  }, "Mo \u2013 Do \xB7 08:00\u201318:30", /*#__PURE__*/React.createElement("br", null), "Freitag \xB7 08:00\u201316:30", /*#__PURE__*/React.createElement("br", null), "Sekretariat \xB7 08:00\u201311:30"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      paddingTop: 22,
      borderTop: "1px solid var(--border)",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 12,
      fontFamily: "var(--font-body)",
      fontSize: "0.82rem",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Dreivital CH Heerbrugg \xB7 TPT Zentrum Locher GmbH"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Impressum"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Datenschutz")))));
}
Object.assign(window, {
  DVProcess: Process,
  DVServices: Services,
  DVTestimonial: TestimonialBlock,
  DVContact: Contact,
  DVFooter: Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "sections-bottom.jsx", error: String((e && e.message) || e) }); }

// sections-top.jsx
try { (() => {
// Dreivital homepage — top sections: Header, Hero, Stats, Offerings, Why
const DS = window.DreivitalDesignSystem_1e15d1;
const {
  Button,
  Pill,
  IconBubble,
  SectionHeading,
  ServiceCard,
  StatCard
} = DS;
const Icon = window.Icon;
const IMG = window.IMG;
const MAXW = 1200;
const Container = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: MAXW,
    margin: "0 auto",
    padding: "0 var(--gutter)",
    ...style
  }
}, children);

// ───────────────────────── Header ─────────────────────────
function Header() {
  const links = ["Physiotherapie", "Fitness & Training", "Vitalangebot", "Kompetenzzentrum", "Kontakt"];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      background: "#0B1F3A"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 88
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-navy-bg.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 30
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 30
    },
    className: "dv-nav"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.92rem",
      fontWeight: 500,
      color: "rgba(255,255,255,0.82)",
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "sm",
    arrow: true
  }, "Termin vereinbaren")));
}

// ───────────────────────── Hero ─────────────────────────
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#F4F1EC",
      color: "var(--text-strong)",
      paddingTop: 88,
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      paddingTop: 56,
      paddingBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      gap: 48,
      alignItems: "center"
    },
    className: "dv-hero-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Pill, {
    variant: "sand",
    icon: Icon.leaf({
      size: 15
    })
  }, "Dreivital CH \xB7 Heerbrugg"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "22px 0 0",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "60px",
      lineHeight: 1.02,
      letterSpacing: "-0.025em"
    }
  }, "Der Mensch im", /*#__PURE__*/React.createElement("br", null), "Vordergrund \u2014 ", /*#__PURE__*/React.createElement("em", {
    style: {
      fontFamily: "Geist"
    }
  }, "schmerzfrei"), " leben"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "24px 0 0",
      maxWidth: 480,
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-lead)",
      lineHeight: 1.66,
      color: "var(--text-body)"
    }
  }, "Physiotherapie, Pr\xE4vention und Wohlbefinden unter einem Dach. Wir gehen der Ursache auf den Grund \u2014 pers\xF6nlich, ganzheitlich und empathisch."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 14,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    arrow: true
  }, "Termin vereinbaren"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg"
  }, "Unsere Angebote")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      color: "var(--brand-300)"
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("span", {
    key: i
  }, Icon.star({
    size: 18,
    style: {
      fill: "currentColor"
    }
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--text-strong)"
    }
  }, "5.0"), " \xB7 von Patient:innen empfohlen"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-2xl)",
      overflow: "hidden",
      aspectRatio: "4/5",
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG.hero,
    alt: "Physiotherapie bei Dreivital",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: -24,
      bottom: 28,
      background: "#fff",
      color: "var(--text-strong)",
      borderRadius: "var(--radius-lg)",
      padding: "16px 20px",
      boxShadow: "var(--shadow-lg)",
      display: "flex",
      alignItems: "center",
      gap: 14,
      maxWidth: 230
    },
    className: "dv-hero-badge"
  }, /*#__PURE__*/React.createElement(IconBubble, {
    variant: "tint",
    size: 44
  }, Icon.activity({
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1rem"
    }
  }, "Behandlung nach FOI"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.78rem",
      color: "var(--text-muted)"
    }
  }, "Funktionelle Orthonomie")))))));
}

// ───────────────────────── Intro + Stats ─────────────────────────
function Approach() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0",
      color: "rgb(52, 89, 105)"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56,
      alignItems: "center"
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Unser Ansatz",
    lead: "Wir verfolgen gemeinsam dein individuelles Behandlungsziel. Bei uns kommt der Mensch immer vor der Diagnose \u2014 wir h\xF6ren zu, bevor wir behandeln."
  }, "Eine Praxis, die dich ", /*#__PURE__*/React.createElement("em", null, "ganzheitlich"), " begleitet"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    variant: "tint",
    value: "3",
    label: "Kernbereiche",
    text: "Therapie \xB7 Training \xB7 Vital."
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "white",
    value: "100%",
    label: "Pers\xF6nlich",
    text: "Mensch vor Diagnose."
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "white",
    value: "FOI",
    label: "Methodik",
    text: "Funktionelle Orthonomie & Integration."
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "solid",
    value: "Qualit\xE4t",
    label: "Zertifiziert",
    text: "Gepr\xFCfte Trainingsqualit\xE4t."
  })))));
}

// ───────────────────────── Three core areas ─────────────────────────
function Offerings() {
  const areas = [{
    icon: Icon.stethoscope,
    image: IMG.physio,
    eyebrow: "01 · Therapie",
    title: "Physiotherapie",
    text: "Massgeschneiderte Therapie direkt an der Schmerzursache — klassisch mit Verordnung, als Selbstzahler oder über die Zusatzversicherung."
  }, {
    icon: Icon.dumbbell,
    image: IMG.training,
    eyebrow: "02 · Prävention",
    title: "Fitness & Training",
    text: "Gesunderhaltung von Herz-Kreislauf, Beweglichkeit und Gleichgewicht — inklusive Spezialgeräten wie SensoPro. Qualitop-zertifiziert."
  }, {
    icon: Icon.waves,
    image: IMG.vital,
    eyebrow: "03 · Wohlbefinden",
    title: "Vitalangebot",
    text: "Entspannung, Regeneration und das Lösen körperlicher Verspannungen — geistige Auszeiten für deine innere Balance."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--bg-warm)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(SectionHeading, {
    align: "center",
    eyebrow: "Drei Kernbereiche",
    lead: "Von der akuten Beschwerde bis zur nachhaltigen Pr\xE4vention \u2014 alles an einem Ort."
  }, "Was wir f\xFCr dich ", /*#__PURE__*/React.createElement("em", null, "bieten")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 24,
      marginTop: 48
    },
    className: "dv-3col"
  }, areas.map(a => /*#__PURE__*/React.createElement(ServiceCard, {
    key: a.title,
    image: a.image,
    icon: a.icon({
      size: 20
    }),
    eyebrow: a.eyebrow,
    title: a.title,
    text: a.text,
    cta: "Mehr erfahren"
  })))));
}

// ───────────────────────── Why (deep) ─────────────────────────
function Why() {
  const points = [{
    icon: Icon.users,
    title: "Persönlich",
    text: "Der Mensch wird wahrgenommen — nicht die Diagnose."
  }, {
    icon: Icon.heart,
    title: "Ganzheitlich",
    text: "Wir betrachten Körper und Lebensalltag als Einheit."
  }, {
    icon: Icon.target,
    title: "Ursachenorientiert",
    text: "Wir gehen dem Grund deiner Beschwerden nach."
  }, {
    icon: Icon.shield,
    title: "Begleitend",
    text: "Vom ersten Befund bis zum eigenständigen Training."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--brand-950)",
      color: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "0.9fr 1.1fr",
      gap: 56,
      alignItems: "center"
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-2xl)",
      overflow: "hidden",
      aspectRatio: "5/4"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG.why,
    alt: "Ganzheitlicher Physiotherapieansatz",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    tone: "light",
    eyebrow: "Warum Dreivital",
    lead: "Bei einer ersten klaren Zielsetzung zu mehr St\xE4rke und Stabilit\xE4t im Alltag \u2014 mit einem Team, das zuh\xF6rt."
  }, "Der Mensch kommt vor der ", /*#__PURE__*/React.createElement("em", null, "Diagnose")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 20,
      marginTop: 36
    }
  }, points.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.title,
    style: {
      display: "flex",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(IconBubble, {
    variant: "onDeep",
    size: 46
  }, p.icon({
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.05rem",
      color: "#fff"
    }
  }, p.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      lineHeight: 1.55,
      color: "var(--text-on-deep-dim)",
      marginTop: 4
    }
  }, p.text)))))))));
}
Object.assign(window, {
  DVHeader: Header,
  DVHero: Hero,
  DVApproach: Approach,
  DVOfferings: Offerings,
  DVWhy: Why,
  DVContainer: Container
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "sections-top.jsx", error: String((e && e.message) || e) }); }

// sections-v3-top.jsx
try { (() => {
// Dreivital v3 — PhysioFlow-clone style
// Nav3, Hero3, About3, Services3
const DS4 = window.DreivitalDesignSystem_1e15d1;
const {
  Button: B4,
  Pill: P4,
  IconBubble: IB4,
  StatCard: SC4,
  Testimonial: T4
} = DS4;
const I4 = window.Icon;
const IMG4 = window.IMG;
const W4 = 1200;
const Cx4 = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: W4,
    margin: "0 auto",
    padding: "0 var(--gutter)",
    ...style
  }
}, children);

// ─── Nav ────────────────────────────────────────────────
function Nav3() {
  const links = ["Physiotherapie", "Fitness & Training", "Vitalangebot", "Kontakt"];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 30,
      background: "#fff",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement(Cx4, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 80
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-ink.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 40,
      background: "#fff"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 32,
      fontFamily: "Geist",
      fontSize: "16px",
      fontWeight: "600"
    },
    className: "dv-nav"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.92rem",
      fontWeight: 500,
      color: "var(--ink-700)",
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#kontakt",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.88rem",
      color: "#fff",
      background: "var(--brand-500)",
      borderRadius: 999,
      padding: "10px 10px 10px 18px",
      textDecoration: "none"
    }
  }, "Termin buchen", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 28,
      height: 28,
      borderRadius: 999,
      background: "rgba(255,255,255,0.18)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  }))))));
}

// ─── Hero ────────────────────────────────────────────────
function Hero3() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--brand-950)",
      minHeight: "92vh",
      paddingTop: 80,
      overflow: "hidden",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Cx4, {
    style: {
      paddingTop: 56,
      paddingBottom: 64,
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: 40,
      alignItems: "center"
    },
    className: "dv-hero-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.75rem",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--brand-300)",
      marginBottom: 20,
      border: "1px solid rgba(6,146,212,0.35)",
      borderRadius: 999,
      padding: "6px 14px"
    }
  }, I4.leaf({
    size: 14
  }), " Dreivital CH \xB7 Heerbrugg"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 22px",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(2.6rem, 1rem + 4vw, 4.6rem)",
      lineHeight: 1.03,
      letterSpacing: "-0.025em",
      color: "#fff"
    }
  }, "Physiotherapie in", /*#__PURE__*/React.createElement("br", null), "Heerbrugg \u2014 ", /*#__PURE__*/React.createElement("em", null, "schmerzfrei"), /*#__PURE__*/React.createElement("br", null), "bewegt bleiben"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 32px",
      maxWidth: 480,
      fontFamily: "var(--font-body)",
      fontSize: "1.05rem",
      lineHeight: 1.66,
      color: "rgba(255,255,255,0.72)"
    }
  }, "Massgeschneiderte Therapie, pr\xE4ventives Training und ganzheitliches Wohlbefinden \u2014 der Mensch immer vor der Diagnose."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#kontakt",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "#fff",
      background: "var(--brand-500)",
      borderRadius: 999,
      padding: "13px 14px 13px 22px",
      textDecoration: "none"
    }
  }, "Termin vereinbaren", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 32,
      height: 32,
      borderRadius: 999,
      background: "rgba(255,255,255,0.18)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  })))), /*#__PURE__*/React.createElement("a", {
    href: "#angebote",
    style: {
      display: "inline-flex",
      alignItems: "center",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "rgba(255,255,255,0.86)",
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: 999,
      padding: "13px 22px",
      textDecoration: "none"
    }
  }, "Unsere Angebote")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      color: "var(--brand-300)"
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("span", {
    key: i
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    stroke: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6L3.5 9.5l6.6-.9z"
  }))))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      color: "rgba(255,255,255,0.65)"
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#fff"
    }
  }, "5.0"), " \xB7 von Patienten empfohlen"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-2xl)",
      overflow: "hidden",
      aspectRatio: "3/4"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG4 && IMG4.hero,
    alt: "Dreivital Praxis",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: -20,
      bottom: 40,
      background: "#fff",
      borderRadius: "var(--radius-lg)",
      padding: "14px 18px",
      boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
      display: "flex",
      alignItems: "center",
      gap: 12
    },
    className: "dv-hero-badge"
  }, /*#__PURE__*/React.createElement(IB4, {
    variant: "tint",
    size: 42
  }, I4.activity({
    size: 18
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "var(--ink-800)"
    }
  }, "FOI \xB7 Ganzheitlich"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.75rem",
      color: "var(--text-muted)"
    }
  }, "Ursachenorientierte Therapie"))))));
}

// ─── About / Trust ───────────────────────────────────────
function About3() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cx4, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56,
      alignItems: "center"
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      aspectRatio: "4/5"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG4 && IMG4.physio,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: -20,
      top: "40%",
      background: "#fff",
      borderRadius: "var(--radius-lg)",
      padding: "18px 22px",
      boxShadow: "var(--shadow-lg)",
      minWidth: 170
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "2.2rem",
      color: "var(--brand-500)",
      letterSpacing: "-0.02em"
    }
  }, "100%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.88rem",
      color: "var(--text-strong)",
      marginTop: 4
    }
  }, "Pers\xF6nliche Begleitung"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.78rem",
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, "Mensch vor Diagnose"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.72rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "\xDCber Dreivital"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "14px 0 18px",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(1.8rem, 1rem + 2vw, 2.6rem)",
      lineHeight: 1.12,
      letterSpacing: "-0.02em",
      color: "var(--ink-800)"
    }
  }, "Physiotherapie, die ", /*#__PURE__*/React.createElement("em", null, "wirklich"), " hilft"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 28px",
      fontFamily: "var(--font-body)",
      fontSize: "1rem",
      lineHeight: 1.7,
      color: "var(--text-body)"
    }
  }, "Seit Jahren liegt unsere St\xE4rke nicht allein im Fachwissen \u2014 sie steckt in jedem Patienten, den wir begleitet haben. Wir h\xF6ren zu, bevor wir behandeln."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 14,
      marginBottom: 28
    }
  }, [{
    n: "15+",
    l: "Jahre Erfahrung",
    v: "tint"
  }, {
    n: "3",
    l: "Kernbereiche",
    v: "sand"
  }, {
    n: "FOI",
    l: "Methode",
    v: "white"
  }, {
    n: "Qualitop",
    l: "Zertifiziert",
    v: "white"
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    style: {
      background: s.v === "tint" ? "var(--brand-50)" : s.v === "sand" ? "var(--sand-100)" : "#f8f5f2",
      borderRadius: "var(--radius-md)",
      padding: "16px 18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "1.5rem",
      color: s.v === "tint" ? "var(--brand-600)" : "var(--ink-800)",
      letterSpacing: "-0.02em"
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.82rem",
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, s.l)))), /*#__PURE__*/React.createElement("a", {
    href: "#angebote",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.92rem",
      color: "#fff",
      background: "var(--ink-800)",
      borderRadius: 999,
      padding: "12px 12px 12px 20px",
      textDecoration: "none"
    }
  }, "Unsere Angebote", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 28,
      height: 28,
      borderRadius: 999,
      background: "rgba(255,255,255,0.15)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  }))))))));
}

// ─── Services (dark) ─────────────────────────────────────
function Services3() {
  const items = [{
    image: IMG4 && IMG4.physio,
    title: "Physiotherapie nach FOI",
    text: "Massgeschneiderte Behandlung direkt an der Schmerzursache — mit oder ohne ärztliche Verordnung."
  }, {
    image: IMG4 && IMG4.training,
    title: "Medizinische Trainingstherapie",
    text: "Begleitetes, gezieltes Training nach deinem Therapieplan — Qualitop-zertifiziert."
  }, {
    image: IMG4 && IMG4.s3,
    title: "Stosswellentherapie",
    text: "Wirksam bei hartnäckigen Sehnen- und Muskelbeschwerden — ohne Operation."
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "angebote",
    style: {
      background: "var(--brand-950)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cx4, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 20,
      flexWrap: "wrap",
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.72rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-300)"
    }
  }, "Unsere Leistungen"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "12px 0 0",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(1.8rem, 1rem + 2vw, 2.8rem)",
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
      color: "#fff"
    }
  }, "Innovativ \u2014 ", /*#__PURE__*/React.createElement("em", null, "f\xFCr deine Genesung"))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.88rem",
      color: "rgba(255,255,255,0.75)",
      textDecoration: "none",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: 999,
      padding: "10px 18px",
      whiteSpace: "nowrap"
    }
  }, "Alle Angebote \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 20
    },
    className: "dv-3col"
  }, items.map((s, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      display: "flex",
      flexDirection: "column",
      background: "#fff",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      textDecoration: "none",
      transition: "background 250ms"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "16/10",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: s.image,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "24px 24px 26px",
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.2rem",
      lineHeight: 1.2,
      color: "var(--ink-800)"
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      lineHeight: 1.6,
      color: "var(--text-body)"
    }
  }, s.text), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: "auto",
      paddingTop: 12,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.85rem",
      color: "var(--brand-600)",
      display: "inline-flex",
      alignItems: "center",
      gap: 6
    }
  }, "Mehr erfahren ", /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  })))))))));
}
Object.assign(window, {
  DV3Nav: Nav3,
  DV3Hero: Hero3,
  DV3About: About3,
  DV3Services: Services3,
  Cx4
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "sections-v3-top.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/icons.jsx
try { (() => {
// Dreivital UI kit — Lucide-style stroke icons (24px, 2px stroke).
// Mirrors the line-icon system used on the live site / template.
const Svg = p => React.createElement("svg", {
  width: p.size || 22,
  height: p.size || 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: p.sw || 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: p.style
}, p.children);
const Icon = {
  heart: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 5.5 4.5 4.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7Z"
  })),
  activity: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M22 12h-4l-3 9L9 3l-3 9H2"
  })),
  dumbbell: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m6.5 6.5 11 11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-1-1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m3 3 1 1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m18 22 4-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m2 6 4-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m3 10 7-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m14 21 7-7"
  })),
  leaf: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 21c0-3 1.85-5.36 5.08-6"
  })),
  sparkles: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"
  })),
  phone: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"
  })),
  mail: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    width: "20",
    height: "16",
    x: "2",
    y: "4",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
  })),
  mapPin: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  clock: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7v5l3 2"
  })),
  check: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  })),
  shield: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M20 13c0 5-3.5 7.5-7.7 8.9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1 1 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  })),
  users: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "7",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75"
  })),
  waves: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"
  })),
  target: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1"
  })),
  stethoscope: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M11 2v2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 2v2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 15a6 6 0 0 0 12 0v-3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "10",
    r: "2"
  })),
  star: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6L3.5 9.5l6.6-.9z"
  })),
  menu: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 6h18M3 12h18M3 18h18"
  })),
  instagram: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    width: "18",
    height: "18",
    x: "3",
    y: "3",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M17.5 6.5h.01"
  })),
  facebook: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
  })),
  arrowRight: (p = {}) => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 5 7 7-7 7"
  }))
};
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-bottom.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Dreivital homepage — bottom sections: Process, Services, Testimonial, Contact, Footer
const DSb = window.DreivitalDesignSystem_1e15d1;
const {
  Button: BtnB,
  Pill: PillB,
  IconBubble: BubbleB,
  SectionHeading: HeadB,
  ServiceCard: CardB,
  ProcessStep,
  Testimonial,
  Field
} = DSb;
const IconB = window.Icon;
const IMGB = window.IMG;
const Cont = window.DVContainer;

// ───────────────────────── Process ─────────────────────────
function Process() {
  const steps = [{
    index: "01",
    title: "Erstgespräch & Befund",
    text: "Wir nehmen dich als Mensch wahr, hören zu und finden gemeinsam die Ursache deiner Beschwerden.",
    meta: [{
      label: "Dauer",
      value: "30–45 Min"
    }, {
      label: "Ort",
      value: "Heerbrugg"
    }, {
      label: "Mit",
      value: "Therapeut:in"
    }],
    image: IMGB.proc1
  }, {
    index: "02",
    title: "Individueller Therapieplan",
    text: "Auf dich abgestimmte Behandlung nach FOI — gezielt an der Ursache, nicht nur am Symptom.",
    meta: [{
      label: "Methode",
      value: "FOI"
    }, {
      label: "Frequenz",
      value: "Nach Bedarf"
    }, {
      label: "Abrechnung",
      value: "Verordnung / ZV"
    }],
    image: IMGB.proc2
  }, {
    index: "03",
    title: "Aktiv bleiben & Training",
    text: "Wir begleiten dich vom Befund bis zum eigenständigen, präventiven Training für nachhaltige Stabilität.",
    meta: [{
      label: "Bereich",
      value: "MTT / Fitness"
    }, {
      label: "Geräte",
      value: "SensoPro"
    }, {
      label: "Ziel",
      value: "Eigenständigkeit"
    }],
    image: IMGB.proc3
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement(SectionHeading, {
    align: "center",
    eyebrow: "Dein Weg bei uns",
    lead: "Strukturiert, transparent und immer mit dir im Mittelpunkt."
  }, "Wir gehen der Ursache ", /*#__PURE__*/React.createElement("em", null, "auf den Grund")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18,
      marginTop: 48
    }
  }, steps.map(s => /*#__PURE__*/React.createElement(ProcessStep, _extends({
    key: s.index
  }, s))))));
}

// ───────────────────────── Services grid ─────────────────────────
function Services() {
  const items = [{
    image: IMGB.s1,
    eyebrow: "Physiotherapie",
    title: "Physiotherapie nach FOI",
    text: "Funktionelle Orthonomie & Integration — am Grund der Beschwerde."
  }, {
    image: IMGB.s2,
    eyebrow: "Training",
    title: "Medizinische Trainingstherapie",
    text: "Begleiteter, gezielter Aufbau nach der Therapie."
  }, {
    image: IMGB.s3,
    eyebrow: "Therapie",
    title: "Stosswellentherapie",
    text: "Wirksam bei chronischen Sehnen- und Muskelbeschwerden."
  }, {
    image: IMGB.s4,
    eyebrow: "Kinder",
    title: "Kinderphysiotherapie",
    text: "Einfühlsame Begleitung der Kleinsten."
  }, {
    image: IMGB.s5,
    eyebrow: "Reha",
    title: "Ambulante Lungenreha",
    text: "Atmung und Ausdauer gezielt stärken."
  }, {
    image: IMGB.s6,
    eyebrow: "Therapie",
    title: "Triggerpunkttherapie",
    text: "Verspannungen lösen, Beweglichkeit zurückgewinnen."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--bg-warm)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 24,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(HeadB, {
    eyebrow: "Leistungen im Detail",
    lead: "Ein breites Spektrum \u2014 abgestimmt auf deine Bed\xFCrfnisse."
  }, "Welche L\xF6sungen wir ", /*#__PURE__*/React.createElement("em", null, "anbieten")), /*#__PURE__*/React.createElement(BtnB, {
    variant: "secondary",
    arrow: true
  }, "Alle Leistungen")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 22,
      marginTop: 44
    },
    className: "dv-3col"
  }, items.map(it => /*#__PURE__*/React.createElement(CardB, _extends({
    key: it.title
  }, it, {
    cta: "Mehr erfahren"
  }))))));
}

// ───────────────────────── Testimonial ─────────────────────────
function TestimonialBlock() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-sand)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont, {
    style: {
      maxWidth: 880
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(BubbleB, {
    variant: "white",
    size: 54,
    style: {
      margin: "0 auto"
    }
  }, IconB.leaf({
    size: 24
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Testimonial, {
    quote: "Da wird man als Patient wahrgenommen, im Gespr\xE4ch auf den Menschen eingegangen und mit viel Kompetenz und Fachwissen behandelt. Sehr sympathisch und absolut empfehlenswert.",
    author: "Heidi B.",
    role: "Patientin \xB7 Google Rezension",
    initials: "HB",
    rating: 5
  }))));
}

// ───────────────────────── Contact ─────────────────────────
function Contact() {
  const rows = [{
    icon: IconB.phone,
    label: "Telefon",
    value: "+41 71 726 77 99"
  }, {
    icon: IconB.mail,
    label: "E-Mail",
    value: "info@dreivital.ch"
  }, {
    icon: IconB.mapPin,
    label: "Adresse",
    value: "TPT Zentrum Locher GmbH · Heerbrugg"
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--brand-950)",
      color: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(HeadB, {
    tone: "light",
    eyebrow: "Kontakt",
    lead: "Vereinbare deinen Termin ganz einfach \u2014 wir melden uns pers\xF6nlich bei dir zur\xFCck."
  }, "Was d\xFCrfen wir f\xFCr dich ", /*#__PURE__*/React.createElement("em", null, "tun?")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      marginTop: 32
    }
  }, rows.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.label,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(BubbleB, {
    variant: "onDeep",
    size: 46
  }, r.icon({
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.78rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "var(--text-on-deep-dim)"
    }
  }, r.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.02rem",
      color: "#fff",
      marginTop: 2
    }
  }, r.value))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      paddingTop: 24,
      borderTop: "1px solid var(--border-on-deep)",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, IconB.clock({
    size: 18,
    style: {
      color: "var(--brand-300)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-on-deep-dim)"
    }
  }, "Mo\u2013Do 08:00\u201318:30 \xB7 Fr 08:00\u201316:30"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid var(--border-on-deep)",
      borderRadius: "var(--radius-xl)",
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "Name",
    placeholder: "Vor- und Nachname"
  }), /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "Telefon",
    placeholder: "+41 \u2026"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "E-Mail",
    type: "email",
    placeholder: "name@example.ch"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    tone: "deep",
    label: "Dein Anliegen",
    as: "textarea",
    placeholder: "Wie k\xF6nnen wir dir helfen?"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "lg",
    arrow: true,
    style: {
      width: "100%",
      justifyContent: "center"
    }
  }, "Termin anfragen"))))));
}

// ───────────────────────── Footer ─────────────────────────
function Footer() {
  const cols = [{
    h: "Leistungen",
    items: [{
      label: "Physiotherapie",
      href: "index.html#angebote"
    }, {
      label: "Fitness & Training",
      href: "index.html#angebote"
    }, {
      label: "Vitalangebot",
      href: "index.html#angebote"
    }, {
      label: "Kompetenzzentrum",
      href: "ueber-uns.html"
    }]
  }, {
    h: "Praxis",
    items: [{
      label: "Über uns",
      href: "ueber-uns.html"
    }, {
      label: "Team",
      href: "ueber-uns.html"
    }, {
      label: "FOI-Methode",
      href: "index.html"
    }, {
      label: "Kontakt",
      href: "kontakt.html"
    }]
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "#fff",
      borderTop: "1px solid var(--border)",
      padding: "56px 0 32px"
    }
  }, /*#__PURE__*/React.createElement(Cont, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
      gap: 40
    },
    className: "dv-foot"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    href: "index.html"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-ink.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 30
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "18px 0 0",
      maxWidth: 240,
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      lineHeight: 1.6,
      color: "var(--text-muted)"
    }
  }, "Zentrum f\xFCr Physiotherapie & Gesundheit. Der Mensch im Vordergrund."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(BubbleB, {
    variant: "tint",
    size: 40
  }, IconB.instagram({
    size: 18
  })), /*#__PURE__*/React.createElement(BubbleB, {
    variant: "tint",
    size: 40
  }, IconB.facebook({
    size: 18
  })))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "var(--text-strong)",
      marginBottom: 14
    }
  }, c.h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 9
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i.label,
    href: i.href,
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, i.label))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "var(--text-strong)",
      marginBottom: 14
    }
  }, "\xD6ffnungszeiten"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-muted)",
      lineHeight: 1.9
    }
  }, "Mo \u2013 Do \xB7 08:00\u201318:30", /*#__PURE__*/React.createElement("br", null), "Freitag \xB7 08:00\u201316:30", /*#__PURE__*/React.createElement("br", null), "Sekretariat \xB7 08:00\u201311:30"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      paddingTop: 22,
      borderTop: "1px solid var(--border)",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 12,
      fontFamily: "var(--font-body)",
      fontSize: "0.82rem",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Dreivital CH Heerbrugg \xB7 TPT Zentrum Locher GmbH"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Impressum"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Datenschutz")))));
}
Object.assign(window, {
  DVProcess: Process,
  DVServices: Services,
  DVTestimonial: TestimonialBlock,
  DVContact: Contact,
  DVFooter: Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-bottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-top.jsx
try { (() => {
// Dreivital homepage — top sections: Header, Hero, Stats, Offerings, Why
const DS = window.DreivitalDesignSystem_1e15d1;
const {
  Button,
  Pill,
  IconBubble,
  SectionHeading,
  ServiceCard,
  StatCard
} = DS;
const Icon = window.Icon;
const IMG = window.IMG;
const MAXW = 1200;
const Container = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: MAXW,
    margin: "0 auto",
    padding: "0 var(--gutter)",
    ...style
  }
}, children);

// ───────────────────────── Header ─────────────────────────
function Header() {
  const links = [{
    label: "Physiotherapie",
    href: "index.html#angebote"
  }, {
    label: "Fitness & Training",
    href: "index.html#angebote"
  }, {
    label: "Vitalangebot",
    href: "index.html#angebote"
  }, {
    label: "Über uns",
    href: "ueber-uns.html"
  }, {
    label: "Kontakt",
    href: "kontakt.html"
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      background: "#0B1F3A"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 88
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "index.html",
    style: {
      display: "inline-flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-navy-bg.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 30
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 30
    },
    className: "dv-nav"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href,
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.92rem",
      fontWeight: 500,
      color: "rgba(255,255,255,0.82)",
      textDecoration: "none"
    }
  }, l.label))), /*#__PURE__*/React.createElement("a", {
    href: "kontakt.html",
    style: {
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "sm",
    arrow: true
  }, "Termin vereinbaren"))));
}

// ───────────────────────── Hero ─────────────────────────
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#F4F1EC",
      color: "var(--text-strong)",
      paddingTop: 88,
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      paddingTop: 56,
      paddingBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      gap: 48,
      alignItems: "center"
    },
    className: "dv-hero-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Pill, {
    variant: "sand",
    icon: Icon.leaf({
      size: 15
    })
  }, "Dreivital CH \xB7 Heerbrugg"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "22px 0 0",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "60px",
      lineHeight: 1.02,
      letterSpacing: "-0.025em"
    }
  }, "Der Mensch im", /*#__PURE__*/React.createElement("br", null), "Vordergrund \u2014 ", /*#__PURE__*/React.createElement("em", null, "schmerzfrei"), " leben"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "24px 0 0",
      maxWidth: 480,
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-lead)",
      lineHeight: 1.66,
      color: "var(--text-body)"
    }
  }, "Physiotherapie, Pr\xE4vention und Wohlbefinden unter einem Dach. Wir gehen der Ursache auf den Grund \u2014 pers\xF6nlich, ganzheitlich und empathisch."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 14,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    arrow: true
  }, "Termin vereinbaren"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg"
  }, "Unsere Angebote")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      color: "var(--brand-300)"
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("span", {
    key: i
  }, Icon.star({
    size: 18,
    style: {
      fill: "currentColor"
    }
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--text-strong)"
    }
  }, "5.0"), " \xB7 von Patient:innen empfohlen"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-2xl)",
      overflow: "hidden",
      aspectRatio: "4/5",
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG.hero,
    alt: "Physiotherapie bei Dreivital",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: -24,
      bottom: 28,
      background: "#fff",
      color: "var(--text-strong)",
      borderRadius: "var(--radius-lg)",
      padding: "16px 20px",
      boxShadow: "var(--shadow-lg)",
      display: "flex",
      alignItems: "center",
      gap: 14,
      maxWidth: 230
    },
    className: "dv-hero-badge"
  }, /*#__PURE__*/React.createElement(IconBubble, {
    variant: "tint",
    size: 44
  }, Icon.activity({
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1rem"
    }
  }, "Behandlung nach FOI"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.78rem",
      color: "var(--text-muted)"
    }
  }, "Funktionelle Orthonomie")))))));
}

// ───────────────────────── Intro + Stats ─────────────────────────
function Approach() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0",
      color: "rgb(52, 89, 105)"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56,
      alignItems: "center"
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Unser Ansatz",
    lead: "Wir verfolgen gemeinsam dein individuelles Behandlungsziel. Bei uns kommt der Mensch immer vor der Diagnose \u2014 wir h\xF6ren zu, bevor wir behandeln."
  }, "Eine Praxis, die dich ", /*#__PURE__*/React.createElement("em", null, "ganzheitlich"), " begleitet"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    variant: "tint",
    value: "3",
    label: "Kernbereiche",
    text: "Therapie \xB7 Training \xB7 Vital."
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "white",
    value: "100%",
    label: "Pers\xF6nlich",
    text: "Mensch vor Diagnose."
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "white",
    value: "FOI",
    label: "Methodik",
    text: "Funktionelle Orthonomie & Integration."
  }), /*#__PURE__*/React.createElement(StatCard, {
    variant: "solid",
    value: "Qualit\xE4t",
    label: "Zertifiziert",
    text: "Gepr\xFCfte Trainingsqualit\xE4t."
  })))));
}

// ───────────────────────── Three core areas ─────────────────────────
function Offerings() {
  const areas = [{
    icon: Icon.stethoscope,
    image: IMG.physio,
    eyebrow: "01 · Therapie",
    title: "Physiotherapie",
    text: "Massgeschneiderte Therapie direkt an der Schmerzursache — klassisch mit Verordnung, als Selbstzahler oder über die Zusatzversicherung."
  }, {
    icon: Icon.dumbbell,
    image: IMG.training,
    eyebrow: "02 · Prävention",
    title: "Fitness & Training",
    text: "Gesunderhaltung von Herz-Kreislauf, Beweglichkeit und Gleichgewicht — inklusive Spezialgeräten wie SensoPro. Qualitop-zertifiziert."
  }, {
    icon: Icon.waves,
    image: IMG.vital,
    eyebrow: "03 · Wohlbefinden",
    title: "Vitalangebot",
    text: "Entspannung, Regeneration und das Lösen körperlicher Verspannungen — geistige Auszeiten für deine innere Balance."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--bg-warm)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(SectionHeading, {
    align: "center",
    eyebrow: "Drei Kernbereiche",
    lead: "Von der akuten Beschwerde bis zur nachhaltigen Pr\xE4vention \u2014 alles an einem Ort."
  }, "Was wir f\xFCr dich ", /*#__PURE__*/React.createElement("em", null, "bieten")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 24,
      marginTop: 48
    },
    className: "dv-3col"
  }, areas.map(a => /*#__PURE__*/React.createElement(ServiceCard, {
    key: a.title,
    image: a.image,
    icon: a.icon({
      size: 20
    }),
    eyebrow: a.eyebrow,
    title: a.title,
    text: a.text,
    cta: "Mehr erfahren"
  })))));
}

// ───────────────────────── Why (deep) ─────────────────────────
function Why() {
  const points = [{
    icon: Icon.users,
    title: "Persönlich",
    text: "Der Mensch wird wahrgenommen — nicht die Diagnose."
  }, {
    icon: Icon.heart,
    title: "Ganzheitlich",
    text: "Wir betrachten Körper und Lebensalltag als Einheit."
  }, {
    icon: Icon.target,
    title: "Ursachenorientiert",
    text: "Wir gehen dem Grund deiner Beschwerden nach."
  }, {
    icon: Icon.shield,
    title: "Begleitend",
    text: "Vom ersten Befund bis zum eigenständigen Training."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--brand-950)",
      color: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "0.9fr 1.1fr",
      gap: 56,
      alignItems: "center"
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-2xl)",
      overflow: "hidden",
      aspectRatio: "5/4"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG.why,
    alt: "Ganzheitlicher Physiotherapieansatz",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    tone: "light",
    eyebrow: "Warum Dreivital",
    lead: "Bei einer ersten klaren Zielsetzung zu mehr St\xE4rke und Stabilit\xE4t im Alltag \u2014 mit einem Team, das zuh\xF6rt."
  }, "Der Mensch kommt vor der ", /*#__PURE__*/React.createElement("em", null, "Diagnose!")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 20,
      marginTop: 36
    }
  }, points.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.title,
    style: {
      display: "flex",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(IconBubble, {
    variant: "onDeep",
    size: 46
  }, p.icon({
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.05rem",
      color: "#fff"
    }
  }, p.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      lineHeight: 1.55,
      color: "var(--text-on-deep-dim)",
      marginTop: 4
    }
  }, p.text)))))))));
}
Object.assign(window, {
  DVHeader: Header,
  DVHero: Hero,
  DVApproach: Approach,
  DVOfferings: Offerings,
  DVWhy: Why,
  DVContainer: Container
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-top.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-v2-bottom.jsx
try { (() => {
// Dreivital v2 homepage — bottom sections
// Comfort2, FAQ2, FooterCTA2, Footer2
const DS3 = window.DreivitalDesignSystem_1e15d1;
const {
  Field: Fld,
  Button: Btn3,
  IconBubble: Bub3
} = DS3;
const Ic3 = window.Icon;
const IMGV3 = window.IMG;
const Cont3 = window.C2;

// ─── Comfort space ──────────────────────────────────────
function Comfort2() {
  const photos = [IMGV3 && IMGV3.physio, IMGV3 && IMGV3.proc1, IMGV3 && IMGV3.why, IMGV3 && IMGV3.proc2];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#0B1F3A",
      color: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont3, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56,
      alignItems: "start"
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 20px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-300)"
    }
  }, "Unsere Praxis"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(2.2rem, 1.2rem + 3vw, 4rem)",
      lineHeight: 1.08,
      letterSpacing: "-0.01em",
      color: "#fff"
    }
  }, "Ein Ort f\xFCr deine Gesundheit & innere Balance")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 28px",
      fontFamily: "var(--font-body)",
      fontSize: "1rem",
      lineHeight: 1.66,
      color: "rgba(255,255,255,0.72)"
    }
  }, "Im TPT Zentrum Locher in Heerbrugg haben wir einen Raum geschaffen, in dem du als Mensch wahrgenommen wirst \u2014 nicht als Diagnose. Moderne Ger\xE4te, ein erfahrenes Team und eine vertrauensvolle Atmosph\xE4re."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, ["Modernste Therapiegeräte & SensoPro", "Qualitop-zertifiziertes Training", "Persönliche Begleitung vom ersten Tag", "Praxisräume in Heerbrugg"].map(l => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Bub3, {
    variant: "onDeep",
    size: 32
  }, Ic3.check({
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      color: "rgba(255,255,255,0.86)"
    }
  }, l)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 14,
      marginTop: 48
    },
    className: "dv-4col"
  }, photos.map((src, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      aspectRatio: "1",
      background: "var(--brand-950)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      opacity: 0.88
    }
  }))))));
}

// ─── FAQ accordion ───────────────────────────────────────
const FAQS = [{
  q: "Wie läuft ein Erstgespräch ab?",
  a: "Im Erstgespräch nehmen wir uns Zeit für dich: Wir hören zu, erfassen deine Beschwerden ganzheitlich und erstellen gemeinsam einen Befund — ohne Zeitdruck, mit vollem Fokus auf dich."
}, {
  q: "Brauche ich eine ärztliche Verordnung?",
  a: "Für die Physiotherapie ist in der Regel eine ärztliche Verordnung nötig, um über die Grundversicherung abzurechnen. Wir behandeln aber auch Selbstzahler und rechnen über Zusatzversicherungen ab."
}, {
  q: "Was ist die FOI-Methode?",
  a: "Funktionelle Orthonomie & Integration (FOI) ist ein ganzheitlicher Therapieansatz, der die Ursache von Beschwerden — nicht nur die Symptome — behandelt. Körperhaltung, Bewegungsmuster und Alltagsbelastungen fliessen in die Therapie ein."
}, {
  q: "Ist euer Fitness-Angebot für alle geeignet?",
  a: "Ja — von der Reha bis zur Prävention. Unser medizinisches Training ist Qualitop-zertifiziert und wird individuell auf dein Ziel, dein Alter und deinen Gesundheitszustand abgestimmt."
}, {
  q: "Wie kann ich einen Termin vereinbaren?",
  a: "Per Telefon (+41 71 726 77 99), E-Mail (info@dreivital.ch) oder über das Kontaktformular auf dieser Seite. Wir melden uns persönlich bei dir zurück."
}];
function FAQ2() {
  const [open, setOpen] = React.useState(null);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont3, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.4fr",
      gap: 64,
      alignItems: "start"
    },
    className: "dv-faq-grid"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      top: 100
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 16px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "H\xE4ufige Fragen"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 20px",
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(2rem, 1rem + 2.5vw, 3.2rem)",
      lineHeight: 1.1,
      color: "#0B1F3A"
    }
  }, "H\xE4ufige Fragen unserer Patienten"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      lineHeight: 1.6,
      color: "var(--text-muted)"
    }
  }, "Noch Fragen? Ruf uns einfach an \u2014 wir sind pers\xF6nlich f\xFCr dich da.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, FAQS.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderTop: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? null : i),
    style: {
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "22px 0",
      background: "none",
      border: "none",
      cursor: "pointer",
      gap: 16,
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.05rem",
      color: "#0B1F3A",
      lineHeight: 1.3
    }
  }, f.q), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 28,
      height: 28,
      borderRadius: 999,
      background: open === i ? "var(--brand-500)" : "var(--sand-100)",
      color: open === i ? "#fff" : "var(--text-muted)",
      alignItems: "center",
      justifyContent: "center",
      flex: "0 0 auto",
      transition: "background 200ms, color 200ms"
    }
  }, open === i ? /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14"
  })))), open === i && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 22px",
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      lineHeight: 1.66,
      color: "var(--text-body)",
      maxWidth: 520
    }
  }, f.a))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border)"
    }
  })))));
}

// ─── Footer CTA ──────────────────────────────────────────
function FooterCTA2() {
  return /*#__PURE__*/React.createElement("section", {
    id: "kontakt",
    style: {
      background: "#0B1F3A",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cont3, {
    style: {
      maxWidth: 860,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 20px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-300)"
    }
  }, "Jetzt starten"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 20px",
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(2rem, 1rem + 3vw, 3.6rem)",
      lineHeight: 1.08,
      color: "#fff",
      letterSpacing: "-0.01em"
    }
  }, "Unser Team ist f\xFCr dich da \u2014 komm den ersten Schritt."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 36px",
      fontFamily: "var(--font-body)",
      fontSize: "1.05rem",
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.72)"
    }
  }, "Vereinbare jetzt deinen Termin \u2014 pers\xF6nlich, unkompliziert und auf dich abgestimmt."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 14,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "tel:+41717267799",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "#fff",
      background: "var(--brand-500)",
      borderRadius: 999,
      padding: "14px 28px",
      textDecoration: "none"
    }
  }, "Termin vereinbaren \u2192"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:info@dreivital.ch",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "#fff",
      background: "transparent",
      border: "1px solid rgba(255,255,255,0.3)",
      borderRadius: 999,
      padding: "14px 28px",
      textDecoration: "none"
    }
  }, "E-Mail senden"))));
}

// ─── Footer ───────────────────────────────────────────────
function Footer2() {
  const cols = [{
    h: "Leistungen",
    links: ["Physiotherapie", "Fitness & Training", "Vitalangebot", "MTT", "Stosswellentherapie"]
  }, {
    h: "Praxis",
    links: ["Über uns", "Team", "FOI-Methode", "Kontakt"]
  }, {
    h: "Öffnungszeiten",
    text: "Mo – Do 08:00–18:30\nFreitag 08:00–16:30\nSekretariat 08:00–11:30"
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "#fff",
      borderTop: "1px solid var(--border)",
      padding: "52px 0 28px"
    }
  }, /*#__PURE__*/React.createElement(Cont3, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.6fr 1fr 1fr 1.2fr",
      gap: 36
    },
    className: "dv-foot"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-ink.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 28
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 0",
      maxWidth: 220,
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      lineHeight: 1.6,
      color: "var(--text-muted)"
    }
  }, "Zentrum f\xFCr Physiotherapie & Gesundheit. Der Mensch im Vordergrund."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: "var(--sand-100)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-muted)"
    }
  }, Ic3.instagram({
    size: 16
  })), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: "var(--sand-100)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-muted)"
    }
  }, Ic3.facebook({
    size: 16
  })))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.9rem",
      color: "#0B1F3A",
      marginBottom: 14
    }
  }, c.h), c.links ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, c.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, l))) : /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      color: "var(--text-muted)",
      lineHeight: 1.9,
      whiteSpace: "pre-line"
    }
  }, c.text)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36,
      paddingTop: 20,
      borderTop: "1px solid var(--border)",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontSize: "0.8rem",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Dreivital CH Heerbrugg \xB7 TPT Zentrum Locher GmbH"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Impressum"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Datenschutz")))));
}
Object.assign(window, {
  DV2Comfort: Comfort2,
  DV2FAQ: FAQ2,
  DV2FooterCTA: FooterCTA2,
  DV2Footer: Footer2
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-v2-bottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-v2-top.jsx
try { (() => {
// Dreivital v2 homepage — Everlyn-style top sections
// Header2, Hero2, Quote2, ServiceSection2
const DS2 = window.DreivitalDesignSystem_1e15d1;
const {
  Button: Btn2,
  Pill: Pill2,
  IconBubble: Bub2,
  SectionHeading: Sh2
} = DS2;
const Ic2 = window.Icon;
const IMGV = window.IMG;
const C2 = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "0 var(--gutter)",
    ...style
  }
}, children);

// ─── Header ───────────────────────────────────────────────
function Header2() {
  const nav = ["Physiotherapie", "Fitness & Training", "Vitalangebot", "Kontakt"];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      background: "#0B1F3A",
      position: "sticky",
      top: 0,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement(C2, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 72
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-navy-bg.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 28
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 28
    },
    className: "dv-nav"
  }, nav.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      fontWeight: 500,
      color: "rgba(255,255,255,0.75)",
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#kontakt",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.88rem",
      color: "#fff",
      background: "var(--brand-500)",
      border: "none",
      borderRadius: 999,
      padding: "10px 20px",
      textDecoration: "none"
    }
  }, "Termin vereinbaren \u2192")));
}

// ─── Hero ────────────────────────────────────────────────
function Hero2() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      height: "88vh",
      minHeight: 540,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMGV.hero,
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(to bottom, rgba(20,24,26,0.52) 0%, rgba(20,24,26,0.72) 100%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "0 0 72px"
    }
  }, /*#__PURE__*/React.createElement(C2, null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 18px",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.75rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-300)"
    }
  }, "Dreivital CH \xB7 Heerbrugg"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 28px",
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(3rem, 2rem + 4vw, 6rem)",
      lineHeight: 1.0,
      letterSpacing: "-0.01em",
      color: "#fff",
      maxWidth: 780
    }
  }, "Deine Gesundheit,", /*#__PURE__*/React.createElement("br", null), "gef\xFChrt mit F\xFCrsorge."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 32px",
      fontFamily: "var(--font-body)",
      fontSize: "1.05rem",
      lineHeight: 1.66,
      color: "rgba(255,255,255,0.82)",
      maxWidth: 480
    }
  }, "Physiotherapie, Training und Wohlbefinden \u2014 pers\xF6nlich, ganzheitlich und nachhaltig."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#kontakt",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "#fff",
      background: "var(--brand-500)",
      borderRadius: 999,
      padding: "13px 24px",
      textDecoration: "none"
    }
  }, "Termin vereinbaren \u2192"), /*#__PURE__*/React.createElement("a", {
    href: "#angebote",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "#fff",
      background: "transparent",
      border: "1px solid rgba(255,255,255,0.45)",
      borderRadius: 999,
      padding: "13px 24px",
      textDecoration: "none"
    }
  }, "Unsere Angebote")))));
}

// ─── Editorial quote ─────────────────────────────────────
function Quote2() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "80px 0 72px"
    }
  }, /*#__PURE__*/React.createElement(C2, {
    style: {
      maxWidth: 900
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 20px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.72rem",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "Unser Versprechen"), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(1.7rem, 1rem + 2.5vw, 3rem)",
      lineHeight: 1.28,
      letterSpacing: "-0.01em",
      color: "#0B1F3A"
    }
  }, "Seit Jahren liegt unsere Erfahrung nicht nur im Fachwissen \u2014 sie steckt in jedem Patienten, den wir begleitet haben, und in jeder Geschichte, der wir vertrauen durften."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      display: "flex",
      alignItems: "center",
      gap: 20,
      flexWrap: "wrap"
    }
  }, ["Qualitop-zertifiziert", "FOI-Methode", "Persönliche Begleitung"].map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.82rem",
      fontWeight: 600,
      color: "var(--text-muted)",
      display: "flex",
      alignItems: "center",
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 999,
      background: "var(--brand-500)",
      display: "inline-block"
    }
  }), l)))));
}

// ─── Services sidebar ────────────────────────────────────
const SERVICES = [{
  id: "physio",
  eyebrow: "01 · Therapie",
  title: "Physiotherapie nach FOI",
  text: "Massgeschneiderte Behandlung direkt an der Schmerzursache — funktionell, ganzheitlich und mit ärztlicher Verordnung, als Selbstzahler oder über die Zusatzversicherung.",
  image: IMGV && IMGV.physio
}, {
  id: "mtt",
  eyebrow: "02 · Training",
  title: "Medizinische Trainingstherapie",
  text: "Begleiteter Aufbau nach der Therapie — gezielt, auf dich abgestimmt. Mit Spezialgeräten wie SensoPro. Qualitop-zertifiziert.",
  image: IMGV && IMGV.training
}, {
  id: "stosskw",
  eyebrow: "03 · Therapie",
  title: "Stosswellentherapie",
  text: "Wirksam bei chronischen Sehnen- und Muskelbeschwerden — ohne Operation, gezielt und effektiv.",
  image: IMGV && IMGV.s3
}, {
  id: "kinder",
  eyebrow: "04 · Kinder",
  title: "Kinderphysiotherapie",
  text: "Einfühlsame, altersgerechte Begleitung der Kleinsten — liebevoll und spielerisch.",
  image: IMGV && IMGV.s4
}, {
  id: "vital",
  eyebrow: "05 · Wohlbefinden",
  title: "Vitalangebot",
  text: "Entspannung, Regeneration und geistige Auszeiten für deine innere Balance — ein Ort zum Durchatmen.",
  image: IMGV && IMGV.vital
}, {
  id: "lunge",
  eyebrow: "06 · Reha",
  title: "Ambulante Lungenreha",
  text: "Atmung und Ausdauer gezielt stärken — strukturiert begleitet, mit spürbaren Fortschritten.",
  image: IMGV && IMGV.s5
}];
function ServiceSection2() {
  const [active, setActive] = React.useState(SERVICES[0].id);
  const current = SERVICES.find(s => s.id === active) || SERVICES[0];
  return /*#__PURE__*/React.createElement("section", {
    id: "angebote",
    style: {
      background: "#F8F5F1",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(C2, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "280px 1fr",
      gap: 56,
      alignItems: "start"
    },
    className: "dv-svc-grid"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      top: 88
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 6px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.72rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "Unsere Angebote"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 28px",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.7rem",
      lineHeight: 1.15,
      letterSpacing: "-0.02em",
      color: "#0B1F3A"
    }
  }, "Was wir f\xFCr ", /*#__PURE__*/React.createElement("em", null, "dich"), " tun"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, SERVICES.map(s => /*#__PURE__*/React.createElement("button", {
    key: s.id,
    onClick: () => setActive(s.id),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 14px",
      background: active === s.id ? "#fff" : "transparent",
      border: "none",
      borderRadius: "var(--radius-md)",
      cursor: "pointer",
      textAlign: "left",
      transition: "background 200ms"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 999,
      background: active === s.id ? "var(--brand-500)" : "var(--ink-300)",
      flex: "0 0 auto",
      transition: "background 200ms"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: active === s.id ? 600 : 400,
      fontSize: "0.95rem",
      color: active === s.id ? "#0B1F3A" : "var(--text-muted)"
    }
  }, s.title))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-md)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "16/9",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    key: current.id,
    src: current.image,
    alt: current.title,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      transition: "opacity 300ms"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "36px 40px 40px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 12px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, current.eyebrow), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 16px",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.9rem",
      lineHeight: 1.12,
      letterSpacing: "-0.02em",
      color: "#0B1F3A"
    }
  }, current.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 28px",
      fontFamily: "var(--font-body)",
      fontSize: "1rem",
      lineHeight: 1.66,
      color: "var(--text-body)",
      maxWidth: 560
    }
  }, current.text), /*#__PURE__*/React.createElement("a", {
    href: "#kontakt",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.9rem",
      color: "#fff",
      background: "#0B1F3A",
      borderRadius: 999,
      padding: "12px 22px",
      textDecoration: "none"
    }
  }, "Mehr erfahren \u2192"))))));
}
Object.assign(window, {
  DV2Header: Header2,
  DV2Hero: Hero2,
  DV2Quote: Quote2,
  DV2Services: ServiceSection2,
  C2
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-v2-top.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-v3-bottom.jsx
try { (() => {
// Dreivital v3 — PhysioFlow-style bottom sections
const DS5 = window.DreivitalDesignSystem_1e15d1;
const {
  Field: F5
} = DS5;
const I5 = window.Icon;
const IMG5 = window.IMG;
const Cx5 = window.Cx4;

// ─── Trust chips ────────────────────────────────────────
function TrustChips3() {
  const chips = ["Ganzheitlicher FOI-Ansatz", "Persönliche Einzelbehandlung", "Moderne Therapiegeräte", "Qualitop-zertifiziertes Training", "SensoPro Balance-Training", "Empathisches Therapeutenteam", "Ursachen­orientiert", "Kinderphysiotherapie"];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#F8F5F1",
      padding: "52px 0"
    }
  }, /*#__PURE__*/React.createElement(Cx5, null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 18px",
      textAlign: "center",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "Warum Dreivital"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 10,
      justifyContent: "center"
    }
  }, chips.map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 500,
      fontSize: "0.9rem",
      color: "var(--ink-700)",
      background: "#fff",
      border: "1px solid var(--border)",
      borderRadius: 999,
      padding: "10px 20px"
    }
  }, c)))));
}

// ─── Process (numbered) ─────────────────────────────────
function Process3() {
  const steps = [{
    n: "01",
    title: "Erstgespräch & Befund",
    text: "Wir hören zu, nehmen uns Zeit und finden gemeinsam die Ursache deiner Beschwerden.",
    meta: [{
      l: "Dauer",
      v: "30–45 Min"
    }, {
      l: "Ort",
      v: "Heerbrugg"
    }, {
      l: "Mit",
      v: "Therapeut:in"
    }],
    img: IMG5 && IMG5.physio
  }, {
    n: "02",
    title: "Individueller Therapieplan",
    text: "Auf dich abgestimmte Behandlung nach FOI — direkt an der Ursache, nicht am Symptom.",
    meta: [{
      l: "Methode",
      v: "FOI"
    }, {
      l: "Frequenz",
      v: "Nach Bedarf"
    }, {
      l: "Abrechnung",
      v: "Verordnung / ZV"
    }],
    img: IMG5 && IMG5.s1
  }, {
    n: "03",
    title: "Aufbau & Training",
    text: "Vom Befund bis zum eigenständigen präventiven Training — wir begleiten dich nachhaltig.",
    meta: [{
      l: "Bereich",
      v: "MTT / Fitness"
    }, {
      l: "Geräte",
      v: "SensoPro"
    }, {
      l: "Ziel",
      v: "Eigenständigkeit"
    }],
    img: IMG5 && IMG5.training
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0",
      paddingBottom: "320px"
    }
  }, /*#__PURE__*/React.createElement(Cx5, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.72rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "Dein Weg bei uns"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "14px auto 0",
      maxWidth: 560,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(1.8rem, 1rem + 2vw, 2.6rem)",
      lineHeight: 1.12,
      letterSpacing: "-0.02em",
      color: "var(--ink-800)"
    }
  }, "Committed to ", /*#__PURE__*/React.createElement("em", null, "Top-Quality"), " Treatment")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 200px",
      gap: 24,
      background: "#F8F5F1",
      borderRadius: "var(--radius-xl)",
      padding: "28px 28px 28px 32px",
      alignItems: "center",
      position: "sticky",
      top: 80 + i * 20,
      zIndex: i + 1
    },
    className: "dv-proc-row"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "1.8rem",
      color: "var(--brand-500)",
      letterSpacing: "-0.02em"
    }
  }, s.n), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "8px 0 10px",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.25rem",
      lineHeight: 1.2,
      color: "var(--ink-800)"
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 16px",
      fontFamily: "var(--font-body)",
      fontSize: "0.94rem",
      lineHeight: 1.6,
      color: "var(--text-body)",
      maxWidth: 520
    }
  }, s.text), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 20,
      paddingTop: 16,
      borderTop: "1px solid var(--border)"
    }
  }, s.meta.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.68rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, m.l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "var(--brand-600)",
      marginTop: 3
    }
  }, m.v))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      aspectRatio: "1",
      background: "var(--sand-100)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: s.img,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })))))));
}

// ─── Testimonial ────────────────────────────────────────
function Testimonial3() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--sand-100)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cx5, {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 10px",
      textAlign: "center",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "Was unsere Patienten sagen"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      gap: 3,
      color: "var(--brand-500)"
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("svg", {
    key: i,
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6L3.5 9.5l6.6-.9z"
  })))), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(1.4rem, 1rem + 1.5vw, 2rem)",
      lineHeight: 1.45,
      color: "var(--ink-800)",
      textAlign: "center"
    }
  }, "\"Da wird man als Patient wahrgenommen, im Gespr\xE4ch auf den Menschen eingegangen und mit viel Kompetenz behandelt \u2014 absolut empfehlenswert.\""), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 999,
      background: "var(--brand-50)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1rem",
      color: "var(--brand-600)"
    }
  }, "HB"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.98rem",
      color: "var(--ink-800)"
    }
  }, "Heidi B."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.82rem",
      color: "var(--text-muted)"
    }
  }, "Patientin \xB7 Google Rezension"))))));
}

// ─── FAQ ────────────────────────────────────────────────
const FAQS3 = [{
  q: "Wie läuft ein Erstgespräch bei Dreivital ab?",
  a: "Im Erstgespräch nehmen wir uns Zeit — wir hören zu, erfassen deine Beschwerden und erstellen einen ganzheitlichen Befund. Kein Zeitdruck, voller Fokus auf dich."
}, {
  q: "Brauche ich eine ärztliche Verordnung?",
  a: "Für die Abrechnung über die Grundversicherung ist eine Verordnung nötig. Wir behandeln aber auch Selbstzahler und rechnen über Zusatzversicherungen ab."
}, {
  q: "Was ist die FOI-Methode?",
  a: "Funktionelle Orthonomie & Integration behandelt Ursachen, nicht Symptome — unter Einbezug von Haltung, Bewegungsmustern und Alltagsbelastungen."
}, {
  q: "Ist euer Training für alle geeignet?",
  a: "Ja — von der Reha bis zur Prävention. Unser medizinisches Training ist Qualitop-zertifiziert und wird individuell auf dich abgestimmt."
}, {
  q: "Wie vereinbare ich einen Termin?",
  a: "Per Telefon +41 71 726 77 99, E-Mail info@dreivital.ch oder über das Kontaktformular auf dieser Seite."
}];
function FAQ3() {
  const [open, setOpen] = React.useState(null);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cx5, {
    style: {
      maxWidth: 760
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 6px",
      textAlign: "center",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "FAQ"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 40px",
      textAlign: "center",
      fontFamily: "var(--font-accent)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: "clamp(1.8rem, 1rem + 2vw, 2.8rem)",
      lineHeight: 1.12,
      color: "var(--ink-800)"
    }
  }, "Fragen? Wir helfen gerne."), FAQS3.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderTop: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? null : i),
    style: {
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 0",
      background: "none",
      border: "none",
      cursor: "pointer",
      gap: 16,
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1rem",
      color: "var(--ink-800)",
      lineHeight: 1.3
    }
  }, f.q), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 30,
      height: 30,
      borderRadius: 999,
      background: open === i ? "var(--brand-500)" : "var(--sand-100)",
      color: open === i ? "#fff" : "var(--text-muted)",
      alignItems: "center",
      justifyContent: "center",
      flex: "0 0 auto"
    }
  }, open === i ? /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14"
  })))), open === i && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 20px",
      fontFamily: "var(--font-body)",
      fontSize: "0.94rem",
      lineHeight: 1.66,
      color: "var(--text-body)"
    }
  }, f.a))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border)"
    }
  })));
}

// ─── Footer CTA ─────────────────────────────────────────
function FooterCTA3() {
  return /*#__PURE__*/React.createElement("section", {
    id: "kontakt",
    style: {
      background: "var(--brand-950)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cx5, {
    style: {
      maxWidth: 820,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 16px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.7rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-300)"
    }
  }, "Jetzt starten"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 18px",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(1.8rem, 1rem + 3vw, 3.2rem)",
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
      color: "#fff"
    }
  }, "Unser Team ist f\xFCr dich da \u2014 ", /*#__PURE__*/React.createElement("em", null, "nimm Kontakt auf.")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 32px",
      fontFamily: "var(--font-body)",
      fontSize: "1rem",
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.68)"
    }
  }, "Vereinbare deinen Termin \u2014 pers\xF6nlich, unkompliziert und ganz auf dich abgestimmt."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "tel:+41717267799",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "#fff",
      background: "var(--brand-500)",
      borderRadius: 999,
      padding: "13px 14px 13px 22px",
      textDecoration: "none"
    }
  }, "Termin vereinbaren", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 30,
      height: 30,
      borderRadius: 999,
      background: "rgba(255,255,255,0.18)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  })))), /*#__PURE__*/React.createElement("a", {
    href: "mailto:info@dreivital.ch",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "rgba(255,255,255,0.85)",
      background: "transparent",
      border: "1px solid rgba(255,255,255,0.25)",
      borderRadius: 999,
      padding: "13px 24px",
      textDecoration: "none"
    }
  }, "E-Mail senden"))));
}

// ─── Footer ─────────────────────────────────────────────
function Footer3() {
  const cols = [{
    h: "Leistungen",
    items: ["Physiotherapie", "Fitness & Training", "Vitalangebot", "Stosswellentherapie", "Kinderphysiotherapie"]
  }, {
    h: "Praxis",
    items: ["Über uns", "Team", "FOI-Methode", "Kontakt"]
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "#fff",
      borderTop: "1px solid var(--border)",
      padding: "52px 0 28px"
    }
  }, /*#__PURE__*/React.createElement(Cx5, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.6fr 1fr 1fr 1.3fr",
      gap: 36
    },
    className: "dv-foot"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-ink.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 28
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 0",
      maxWidth: 220,
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      lineHeight: 1.6,
      color: "var(--text-muted)"
    }
  }, "Zentrum f\xFCr Physiotherapie & Gesundheit in Heerbrugg."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 16
    }
  }, [I5.instagram, I5.facebook].map((Ic, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: "var(--sand-100)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement(Ic, {
    size: 16
  }))))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.9rem",
      color: "var(--ink-800)",
      marginBottom: 14
    }
  }, c.h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 9
    }
  }, c.items.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, l))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.9rem",
      color: "var(--ink-800)",
      marginBottom: 14
    }
  }, "\xD6ffnungszeiten"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: "0.88rem",
      lineHeight: 1.9,
      color: "var(--text-muted)",
      whiteSpace: "pre-line"
    }
  }, "Mo – Do 08:00–18:30\nFreitag 08:00–16:30\nSekretariat 08:00–11:30"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36,
      paddingTop: 20,
      borderTop: "1px solid var(--border)",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontSize: "0.8rem",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Dreivital CH Heerbrugg \xB7 TPT Zentrum Locher GmbH"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Impressum"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-muted)",
      textDecoration: "none"
    }
  }, "Datenschutz")))));
}
Object.assign(window, {
  DV3Trust: TrustChips3,
  DV3Process: Process3,
  DV3Testimonial: Testimonial3,
  DV3FAQ: FAQ3,
  DV3FooterCTA: FooterCTA3,
  DV3Footer: Footer3
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-v3-bottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections-v3-top.jsx
try { (() => {
// Dreivital v3 — PhysioFlow-clone style
// Nav3, Hero3, About3, Services3
const DS4 = window.DreivitalDesignSystem_1e15d1;
const {
  Button: B4,
  Pill: P4,
  IconBubble: IB4,
  StatCard: SC4,
  Testimonial: T4
} = DS4;
const I4 = window.Icon;
const IMG4 = window.IMG;
const W4 = 1200;
const Cx4 = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: W4,
    margin: "0 auto",
    padding: "0 var(--gutter)",
    ...style
  }
}, children);

// ─── Nav ────────────────────────────────────────────────
function Nav3() {
  const links = ["Physiotherapie", "Fitness & Training", "Vitalangebot", "Kontakt"];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 30,
      background: "#fff",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement(Cx4, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 80
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-ink.png",
    alt: "Dreivital Schweiz",
    style: {
      height: 50,
      background: "#fff"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 32
    },
    className: "dv-nav"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "16px",
      fontWeight: 500,
      color: "var(--ink-700)",
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#kontakt",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.88rem",
      color: "#fff",
      background: "var(--brand-500)",
      borderRadius: 999,
      padding: "10px 10px 10px 18px",
      textDecoration: "none"
    }
  }, "Termin buchen", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 28,
      height: 28,
      borderRadius: 999,
      background: "rgba(255,255,255,0.18)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  }))))));
}

// ─── Hero ────────────────────────────────────────────────
function Hero3() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--brand-950)",
      minHeight: "82vh",
      overflow: "hidden",
      position: "relative",
      borderRadius: 20,
      margin: "0 24px 80px",
      padding: "0"
    }
  }, /*#__PURE__*/React.createElement(Cx4, {
    style: {
      paddingTop: 80,
      paddingBottom: 80,
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: 40,
      alignItems: "center"
    },
    className: "dv-hero-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.75rem",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--brand-300)",
      marginBottom: 20,
      border: "1px solid rgba(6,146,212,0.35)",
      borderRadius: 999,
      padding: "6px 14px"
    }
  }, I4.leaf({
    size: 14
  }), " Dreivital CH \xB7 Heerbrugg"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 22px",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(2.6rem, 1rem + 4vw, 4.6rem)",
      lineHeight: 1.03,
      letterSpacing: "-0.025em",
      color: "#fff"
    }
  }, "Physiotherapie in", /*#__PURE__*/React.createElement("br", null), "Heerbrugg \u2014 ", /*#__PURE__*/React.createElement("em", null, "schmerzfrei"), /*#__PURE__*/React.createElement("br", null), "bewegt bleiben"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 32px",
      maxWidth: 480,
      fontFamily: "var(--font-body)",
      fontWeight: 500,
      fontSize: "1.05rem",
      lineHeight: 1.66,
      color: "rgba(255,255,255,0.72)"
    }
  }, "Massgeschneiderte Therapie, pr\xE4ventives Training und ganzheitliches Wohlbefinden \u2014 der Mensch immer vor der Diagnose."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#kontakt",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "#fff",
      background: "var(--brand-500)",
      borderRadius: 999,
      padding: "13px 14px 13px 22px",
      textDecoration: "none"
    }
  }, "Termin vereinbaren", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 32,
      height: 32,
      borderRadius: 999,
      background: "rgba(255,255,255,0.18)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  })))), /*#__PURE__*/React.createElement("a", {
    href: "#angebote",
    style: {
      display: "inline-flex",
      alignItems: "center",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "rgba(255,255,255,0.86)",
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: 999,
      padding: "13px 22px",
      textDecoration: "none"
    }
  }, "Unsere Angebote")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      color: "var(--brand-300)"
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("span", {
    key: i
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    stroke: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6L3.5 9.5l6.6-.9z"
  }))))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 500,
      fontSize: "0.88rem",
      color: "rgba(255,255,255,0.65)"
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#fff"
    }
  }, "5.0"), " \xB7 von Patienten empfohlen"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-2xl)",
      overflow: "hidden",
      aspectRatio: "3/4"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG4 && IMG4.hero,
    alt: "Dreivital Praxis",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: -20,
      bottom: 40,
      background: "#fff",
      borderRadius: "var(--radius-lg)",
      padding: "14px 18px",
      boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
      display: "flex",
      alignItems: "center",
      gap: 12
    },
    className: "dv-hero-badge"
  }, /*#__PURE__*/React.createElement(IB4, {
    variant: "tint",
    size: 42
  }, I4.activity({
    size: 18
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: "var(--ink-800)"
    }
  }, "FOI \xB7 Ganzheitlich"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.75rem",
      color: "var(--text-muted)"
    }
  }, "Ursachenorientierte Therapie"))))));
}

// ─── About / Trust ───────────────────────────────────────
function About3() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cx4, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 56,
      alignItems: "center"
    },
    className: "dv-2col"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      aspectRatio: "4/5"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "https://dreivital.ch/wp-content/uploads/2025/02/Dreivital-Schweiz-Physio-Fitness-Patientenfreundlich.jpg",
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: -20,
      top: "40%",
      background: "#fff",
      borderRadius: "var(--radius-lg)",
      padding: "18px 22px",
      boxShadow: "var(--shadow-lg)",
      minWidth: 170
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "2.2rem",
      color: "var(--brand-500)",
      letterSpacing: "-0.02em"
    }
  }, "100%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.88rem",
      color: "var(--text-strong)",
      marginTop: 4
    }
  }, "Pers\xF6nliche Begleitung"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.78rem",
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, "Mensch vor Diagnose"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.72rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-500)"
    }
  }, "\xDCber Dreivital"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "14px 0 18px",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(1.8rem, 1rem + 2vw, 2.6rem)",
      lineHeight: 1.12,
      letterSpacing: "-0.02em",
      color: "var(--ink-800)"
    }
  }, "Physiotherapie, die ", /*#__PURE__*/React.createElement("em", null, "wirklich"), " hilft"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 28px",
      fontFamily: "var(--font-body)",
      fontSize: "1rem",
      lineHeight: 1.7,
      color: "var(--text-body)"
    }
  }, "Seit Jahren liegt unsere St\xE4rke nicht allein im Fachwissen \u2014 sie steckt in jedem Patienten, den wir begleitet haben. Wir h\xF6ren zu, bevor wir behandeln."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 14,
      marginBottom: 28
    }
  }, [{
    n: "15+",
    l: "Jahre Erfahrung",
    v: "tint"
  }, {
    n: "3",
    l: "Kernbereiche",
    v: "sand"
  }, {
    n: "FOI",
    l: "Methode",
    v: "white"
  }, {
    n: "Qualitop",
    l: "Zertifiziert",
    v: "white"
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    style: {
      background: s.v === "tint" ? "var(--brand-50)" : s.v === "sand" ? "var(--sand-100)" : "#f8f5f2",
      borderRadius: "var(--radius-md)",
      padding: "16px 18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "1.5rem",
      color: s.v === "tint" ? "var(--brand-600)" : "var(--ink-800)",
      letterSpacing: "-0.02em"
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "0.82rem",
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, s.l)))), /*#__PURE__*/React.createElement("a", {
    href: "#angebote",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.92rem",
      color: "#fff",
      background: "var(--ink-800)",
      borderRadius: 999,
      padding: "12px 12px 12px 20px",
      textDecoration: "none"
    }
  }, "Unsere Angebote", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 28,
      height: 28,
      borderRadius: 999,
      background: "rgba(255,255,255,0.15)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  }))))))));
}

// ─── Services (dark) ─────────────────────────────────────
function Services3() {
  const items = [{
    image: IMG4 && IMG4.physio,
    title: "Physiotherapie nach FOI",
    text: "Massgeschneiderte Behandlung direkt an der Schmerzursache — mit oder ohne ärztliche Verordnung."
  }, {
    image: IMG4 && IMG4.training,
    title: "Medizinische Trainingstherapie",
    text: "Begleitetes, gezieltes Training nach deinem Therapieplan — Qualitop-zertifiziert."
  }, {
    image: IMG4 && IMG4.s3,
    title: "Stosswellentherapie",
    text: "Wirksam bei hartnäckigen Sehnen- und Muskelbeschwerden — ohne Operation."
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "angebote",
    style: {
      background: "var(--brand-950)",
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Cx4, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 20,
      flexWrap: "wrap",
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "0.72rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--brand-300)"
    }
  }, "Unsere Leistungen"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "12px 0 0",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(1.8rem, 1rem + 2vw, 2.8rem)",
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
      color: "#fff"
    }
  }, "Innovativ \u2014 ", /*#__PURE__*/React.createElement("em", null, "f\xFCr deine Genesung"))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.88rem",
      color: "rgba(255,255,255,0.75)",
      textDecoration: "none",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: 999,
      padding: "10px 18px",
      whiteSpace: "nowrap"
    }
  }, "Alle Angebote \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 20
    },
    className: "dv-3col"
  }, items.map((s, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    className: "dv-svc-card",
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'none';
    },
    style: {
      display: "flex",
      flexDirection: "column",
      background: "#fff",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      textDecoration: "none",
      transition: "transform 240ms cubic-bezier(.22,1,.36,1), box-shadow 240ms"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "16/10",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: s.image,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "24px 24px 26px",
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "1.2rem",
      lineHeight: 1.2,
      color: "var(--ink-800)"
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: "0.9rem",
      lineHeight: 1.6,
      color: "var(--text-body)"
    }
  }, s.text), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: "auto",
      paddingTop: 12,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "0.85rem",
      color: "var(--brand-600)",
      display: "inline-flex",
      alignItems: "center",
      gap: 6
    }
  }, "Mehr erfahren ", /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  })))))))));
}
Object.assign(window, {
  DV3Nav: Nav3,
  DV3Hero: Hero3,
  DV3About: About3,
  DV3Services: Services3,
  Cx4
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections-v3-top.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProcessStep = __ds_scope.ProcessStep;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Testimonial = __ds_scope.Testimonial;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconBubble = __ds_scope.IconBubble;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.Field = __ds_scope.Field;

})();
