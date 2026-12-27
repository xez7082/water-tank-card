// ../../banc/wt/node_modules/@lit/reactive-element/css-tag.js
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, e4, o5) {
    if (this._$cssResult$ = true, o5 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = e4;
  }
  get styleSheet() {
    let t3 = this.o;
    const s4 = this.t;
    if (e && void 0 === t3) {
      const e4 = void 0 !== s4 && 1 === s4.length;
      e4 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e4 && o.set(s4, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
var i = (t3, ...e4) => {
  const o5 = 1 === t3.length ? t3[0] : e4.reduce((e5, s4, o6) => e5 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t3[o6 + 1], t3[0]);
  return new n(o5, t3, s);
};
var S = (s4, o5) => {
  if (e) s4.adoptedStyleSheets = o5.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const e4 of o5) {
    const o6 = document.createElement("style"), n4 = t.litNonce;
    void 0 !== n4 && o6.setAttribute("nonce", n4), o6.textContent = e4.cssText, s4.appendChild(o6);
  }
};
var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let e4 = "";
  for (const s4 of t4.cssRules) e4 += s4.cssText;
  return r(e4);
})(t3) : t3;

// ../../banc/wt/node_modules/@lit/reactive-element/reactive-element.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t3, s4) => t3;
var u = { toAttribute(t3, s4) {
  switch (s4) {
    case Boolean:
      t3 = t3 ? l : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s4) {
  let i5 = t3;
  switch (s4) {
    case Boolean:
      i5 = null !== t3;
      break;
    case Number:
      i5 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t3);
      } catch (t4) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t3, s4) => !i2(t3, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), a.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ??= []).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t3, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t3, i5, s4);
      void 0 !== h3 && e2(this.prototype, t3, h3);
    }
  }
  static getPropertyDescriptor(t3, s4, i5) {
    const { get: e4, set: r4 } = h(this.prototype, t3) ?? { get() {
      return this[s4];
    }, set(t4) {
      this[s4] = t4;
    } };
    return { get: e4, set(s5) {
      const h3 = e4?.call(this);
      r4?.call(this, s5), this.requestUpdate(t3, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t3 = n2(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
      for (const i5 of s4) this.createProperty(i5, t4[i5]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s4 = litPropertyMetadata.get(t3);
      if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s4] of this.elementProperties) {
      const i5 = this._$Eu(t4, s4);
      void 0 !== i5 && this._$Eh.set(i5, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e4 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e4) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t3, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this._$EO?.delete(t3);
  }
  _$E_() {
    const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
    t3.size > 0 && (this._$Ep = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s4, i5) {
    this._$AK(t3, i5);
  }
  _$ET(t3, s4) {
    const i5 = this.constructor.elementProperties.get(t3), e4 = this.constructor._$Eu(t3, i5);
    if (void 0 !== e4 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t3, null == h3 ? this.removeAttribute(e4) : this.setAttribute(e4, h3), this._$Em = null;
    }
  }
  _$AK(t3, s4) {
    const i5 = this.constructor, e4 = i5._$Eh.get(t3);
    if (void 0 !== e4 && this._$Em !== e4) {
      const t4 = i5.getPropertyOptions(e4), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
      this._$Em = e4;
      const r4 = h3.fromAttribute(s4, t4.type);
      this[e4] = r4 ?? this._$Ej?.get(e4) ?? r4, this._$Em = null;
    }
  }
  requestUpdate(t3, s4, i5, e4 = false, h3) {
    if (void 0 !== t3) {
      const r4 = this.constructor;
      if (false === e4 && (h3 = this[t3]), i5 ??= r4.getPropertyOptions(t3), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r4._$Eu(t3, i5)))) return;
      this.C(t3, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i5, reflect: e4, wrapped: h3 }, r4) {
    i5 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t3) && (this._$Ej.set(t3, r4 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r4) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e4 && this._$Em !== t3 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t3));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [t5, s5] of this._$Ep) this[t5] = s5;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s5, i5] of t4) {
        const { wrapped: t5 } = i5, e4 = this[s5];
        true !== t5 || this._$AL.has(s5) || void 0 === e4 || this.C(s5, void 0, i5, e4);
      }
    }
    let t3 = false;
    const s4 = this._$AL;
    try {
      t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t3 = false, this._$EM(), s5;
    }
    t3 && this._$AE(s4);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this._$Eq &&= this._$Eq.forEach((t4) => this._$ET(t4, this[t4])), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ??= []).push("2.1.2");

// ../../banc/wt/node_modules/lit-html/lit-html.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var t2 = globalThis;
var i3 = (t3) => t3;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var u2 = Array.isArray;
var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t3, i5) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t3, i5) => {
  const s4 = t3.length - 1, e4 = [];
  let n4, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t3[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n4 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n4 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n4 = void 0);
    const x2 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e4.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e4];
};
var S2 = class _S {
  constructor({ strings: t3, _$litType$: i5 }, e4) {
    let r4;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i5);
    if (this.el = _S.createElement(f3, e4), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (r4 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r4.nodeType) {
        if (r4.hasAttributes()) for (const t4 of r4.getAttributeNames()) if (t4.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r4.getAttribute(t4).split(o3), e5 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e5[2], strings: s4, ctor: "." === e5[1] ? I : "?" === e5[1] ? L : "@" === e5[1] ? z : H }), r4.removeAttribute(t4);
        } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r4.removeAttribute(t4));
        if (y2.test(r4.tagName)) {
          const t4 = r4.textContent.split(o3), i6 = t4.length - 1;
          if (i6 > 0) {
            r4.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r4.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r4.append(t4[i6], c3());
          }
        }
      } else if (8 === r4.nodeType) if (r4.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = r4.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t3, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t3, s4;
  }
};
function M(t3, i5, s4 = t3, e4) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e4 ? s4._$Co?.[e4] : s4._$Cl;
  const o5 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o5 && (h3?._$AO?.(false), void 0 === o5 ? h3 = void 0 : (h3 = new o5(t3), h3._$AT(t3, s4, e4)), void 0 !== e4 ? (s4._$Co ??= [])[e4] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e4)), i5;
}
var R = class {
  constructor(t3, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t3) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e4 = (t3?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e4;
    let h3 = P.nextNode(), o5 = 0, n4 = 0, r4 = s4[0];
    for (; void 0 !== r4; ) {
      if (o5 === r4.index) {
        let i6;
        2 === r4.type ? i6 = new k(h3, h3.nextSibling, this, t3) : 1 === r4.type ? i6 = new r4.ctor(h3, r4.name, r4.strings, this, t3) : 6 === r4.type && (i6 = new Z(h3, this, t3)), this._$AV.push(i6), r4 = s4[++n4];
      }
      o5 !== r4?.index && (h3 = P.nextNode(), o5++);
    }
    return P.currentNode = l2, e4;
  }
  p(t3) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t3, i5, s4, e4) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e4, this._$Cv = e4?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, i5 = this) {
    t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
  }
  O(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  T(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
  }
  _(t3) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
  }
  $(t3) {
    const { values: i5, _$litType$: s4 } = t3, e4 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e4) this._$AH.p(i5);
    else {
      const t4 = new R(e4, this), s5 = t4.u(this.options);
      t4.p(i5), this.T(s5), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let i5 = C.get(t3.strings);
    return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
  }
  k(t3) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e4 = 0;
    for (const h3 of t3) e4 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e4], s4._$AI(h3), e4++;
    e4 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e4), i5.length = e4);
  }
  _$AR(t3 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
      const s5 = i3(t3).nextSibling;
      i3(t3).remove(), t3 = s5;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, i5, s4, e4, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e4, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t3, i5 = this, s4, e4) {
    const h3 = this.strings;
    let o5 = false;
    if (void 0 === h3) t3 = M(this, t3, i5, 0), o5 = !a2(t3) || t3 !== this._$AH && t3 !== E, o5 && (this._$AH = t3);
    else {
      const e5 = t3;
      let n4, r4;
      for (t3 = h3[0], n4 = 0; n4 < h3.length - 1; n4++) r4 = M(this, e5[s4 + n4], i5, n4), r4 === E && (r4 = this._$AH[n4]), o5 ||= !a2(r4) || r4 !== this._$AH[n4], r4 === A ? t3 = A : t3 !== A && (t3 += (r4 ?? "") + h3[n4 + 1]), this._$AH[n4] = r4;
    }
    o5 && !e4 && this.j(t3);
  }
  j(t3) {
    t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t3) {
    this.element[this.name] = t3 === A ? void 0 : t3;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
  }
};
var z = class extends H {
  constructor(t3, i5, s4, e4, h3) {
    super(t3, i5, s4, e4, h3), this.type = 5;
  }
  _$AI(t3, i5 = this) {
    if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e4 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e4);
    e4 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var Z = class {
  constructor(t3, i5, s4) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    M(this, t3);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ??= []).push("3.3.3");
var D = (t3, i5, s4) => {
  const e4 = s4?.renderBefore ?? i5;
  let h3 = e4._$litPart$;
  if (void 0 === h3) {
    const t4 = s4?.renderBefore ?? null;
    e4._$litPart$ = h3 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
  }
  return h3._$AI(t3), h3;
};

// ../../banc/wt/node_modules/lit-element/lit-element.js
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t3 = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t3.firstChild, t3;
  }
  update(t3) {
    const r4 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r4, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ??= []).push("4.2.2");

// ../../banc/wt/node_modules/lit-html/is-server.js
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */

// src/styles.js
var cardStyles = i`
  :host {
    /* Variables de Palette Globale */
    --bg-main: #030b18;
    --bg-secondary: #071425;
    --glass: rgba(12, 22, 42, 0.55);
    --glass-border: rgba(255, 255, 255, 0.08);
    --blue: #2ea8ff;
    --blue2: #00c8ff;
    --green: #5dff7f;
    --orange: #ff9f43;
    --purple: #8b5cf6;
    
    display: block;
    width: 100%; /* Force l'hôte à occuper 100% */
  }

  /* ==========================================================================
     CONTENEUR CARTE PRINCIPALE (ha-card)
     ========================================================================== */
  ha-card {
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 32px);
    background: linear-gradient(
      145deg,
      rgba(8, 15, 28, 0.96),
      rgba(4, 10, 20, 0.98)
    );
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: 
      0 15px 40px rgba(0, 0, 0, 0.55),
      inset 0 1px 0 rgba(255, 255, 255, 0.04);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 24px;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
    width: 100%;
    box-sizing: border-box;
  }

  .tank-alert-active {
    border: 1px solid rgba(255, 82, 82, 0.4) !important;
    box-shadow: 0 0 20px rgba(255, 82, 82, 0.25), 0 15px 40px rgba(0, 0, 0, 0.55) !important;
  }

  /* Structure de Grille Principale rééquilibrée à 50% / 50% pour remplir l'espace */
  .water-tank-dashboard {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    min-height: 500px;
    align-items: center;
    width: 100%;
  }

  /* ==========================================================================
     SECTION RÉSERVOIR (Lefthand Side)
     ========================================================================== */
  .tank-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 100%;
    height: 100%;
    gap: 16px;
  }

  /* Suppression de la largeur fixe (300px) -> Prend toute la place allouée */
  .tank-container {
    position: relative;
    width: 100%;
    max-width: 360px; /* Légère retenue pour garder une forme de cuve harmonieuse */
    height: 440px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

/* ==========================================================================
     ÉCHELLE DE GRADUATION (Ajustée au pixel près contre la cuve)
     ========================================================================== */
  .tank-scale {
    position: absolute;
    left: -15px;          /* Ajustement de la distance gauche */
    top: 25px;            /* Aligné avec le début de la zone transparente */
    bottom: 25px;         /* Aligné avec le fond de la cuve */
    width: 30px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;
    color: rgba(255, 255, 255, 0.4);
    font-size: 12px;
    font-weight: 600;
    z-index: 15;          /* Passe au-dessus des reflets */
    pointer-events: none;
  }

  /* Ligne verticale de la jauge */
  .tank-scale::before {
    content: "";
    position: absolute;
    right: -8px;          /* Rapprochement de la ligne contre le bord de la cuve */
    top: 0;
    width: 2px;
    height: 100%;
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0.3),
      rgba(255, 255, 255, 0.1)
    );
  }

  /* Pointeur physique dynamique */
  .tank-indicator {
    position: absolute;
    right: -13px;         /* Ajusté pour mordre pile sur la ligne */
    width: 12px;
    height: 4px;
    border-radius: 50px;
    background: var(--blue2);
    transform: translateY(50%);
    box-shadow: 
      0 0 8px var(--blue2),
      0 0 15px var(--blue2);
    transition: bottom 0.8s cubic-bezier(0.22, 0.61, 0.36, 1);
    z-index: 20;
  }

  /* ==========================================================================
     STRUCTURE 3D DE LA CUVE
     ========================================================================== */
  .tank {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 50px 50px 30px 30px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.02);
    border: 5px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(10px);
    box-shadow: 
      inset 0 0 0 1px rgba(255, 255, 255, 0.05),
      inset 0 -40px 80px rgba(255, 255, 255, 0.02),
      0 15px 45px rgba(0, 0, 0, 0.5);
  }

  .tank::before {
    content: "";
    position: absolute;
    left: 12px;
    top: 15px;
    bottom: 15px;
    width: 20px;
    border-radius: 30px;
    background: linear-gradient(
      to right,
      rgba(255, 255, 255, 0.18),
      rgba(255, 255, 255, 0)
    );
    z-index: 10;
    pointer-events: none;
  }

  .tank::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 70px;
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0.08),
      transparent
    );
    z-index: 10;
    pointer-events: none;
  }

  /* ==========================================================================
     FLUIDE INTERNE (L'Eau)
     ========================================================================== */
  .water {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    background: linear-gradient(to top, #0c7bff, #20b4ff);
    box-shadow: 
      inset 0 0 40px rgba(255, 255, 255, 0.2),
      0 0 25px rgba(0, 200, 255, 0.25);
    transition: height 1.5s cubic-bezier(0.22, 0.61, 0.36, 1);
  }

  .water-glow {
    position: absolute;
    top: -15px;
    left: 0;
    right: 0;
    height: 30px;
    background: rgba(0, 200, 255, 0.6);
    filter: blur(15px);
    z-index: 2;
  }

  .water-reflection {
    position: absolute;
    top: 0;
    right: 12px;
    bottom: 0;
    width: 15px;
    background: linear-gradient(to left, rgba(255, 255, 255, 0.1), transparent);
    z-index: 3;
    pointer-events: none;
  }

  /* ==========================================================================
     VAGUES ANIMÉES
     ========================================================================== */
  .wave {
    position: absolute;
    width: 200%;
    height: 70px;
    left: 0;
    top: -35px;
    fill: #20b4ff;
    z-index: 1;
  }

  .wave1 {
    opacity: 0.85;
    animation: waveMove1 12s linear infinite;
  }

  .wave2 {
    opacity: 0.4;
    top: -28px;
    fill: #5ad7ff;
    animation: waveMove2 18s linear infinite;
  }

  @keyframes waveMove1 {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  @keyframes waveMove2 {
    from { transform: translateX(-50%); }
    to { transform: translateX(0); }
  }

  /* ==========================================================================
     BULLES DE FOND
     ========================================================================== */
  .bubble {
    position: absolute;
    bottom: -20px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.4);
    box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
    animation: bubbleRise linear infinite;
    pointer-events: none;
  }

  @keyframes bubbleRise {
    0% {
      transform: translateY(0) scale(1);
      opacity: 0;
    }
    15% { opacity: 0.6; }
    90% { opacity: 0.6; }
    100% {
      transform: translateY(-500px) scale(0.4);
      opacity: 0;
    }
  }

  /* ==========================================================================
     TEXTE SUPERPOSÉ
     ========================================================================== */
  .tank-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 20;
    pointer-events: none;
  }

  .tank-percent {
    font-size: 56px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -1px;
    text-shadow: 
      0 4px 15px rgba(0, 0, 0, 0.6),
      0 0 30px rgba(0, 200, 255, 0.35);
  }

  .tank-volume {
    font-size: 18px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.85);
    margin-top: 4px;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);
  }

  .tank-footer {
    width: 100%;
    max-width: 360px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    padding: 0 4px;
  }

  .tank-status {
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .tank-capacity {
    color: rgba(255, 255, 255, 0.45);
  }

  /* ==========================================================================
     PANNEAU DE STATISTIQUES (Prend 100% de sa colonne disponible)
     ========================================================================== */
  .stats-panel {
    display: flex;
    flex-direction: column;
    gap: 14px;
    width: 100%;
  }

  .stats-header {
    margin-bottom: 4px;
  }

  .stats-title {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .stats-title ha-icon {
    color: var(--blue);
    --mdc-icon-size: 30px;
    filter: drop-shadow(0 0 8px var(--blue));
  }

  .stats-title h2 {
    margin: 0;
    color: #ffffff;
    font-size: 22px;
    font-weight: 600;
    letter-spacing: -0.5px;
  }

  .stats-title span {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.45);
  }

  .stat-card {
    position: relative;
    display: flex;
    align-items: center;
    padding: 14px 16px;
    border-radius: 20px;
    background: rgba(10, 20, 40, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    overflow: hidden;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    width: 100%;
    box-sizing: border-box;
  }

  .stat-card:hover {
    transform: translateX(4px);
    border-color: rgba(255, 255, 255, 0.12);
    box-shadow: 0 8px 25px rgba(0, 200, 255, 0.15);
    box-shadow: 0 8px 25px color-mix(in srgb, var(--card-color) 25%, transparent);
  }

  .stat-icon {
    width: 46px;
    height: 46px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.05);
    background: color-mix(in srgb, var(--card-color) 15%, transparent);
    color: var(--card-color);
    border: 1px solid color-mix(in srgb, var(--card-color) 20%, transparent);
    box-shadow: 0 0 15px color-mix(in srgb, var(--card-color) 20%, transparent);
    margin-right: 12px;
    flex-shrink: 0;
  }

  .stat-icon ha-icon {
    --mdc-icon-size: 24px;
  }

  .stat-content {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    z-index: 2;
  }

  .stat-label {
    color: rgba(255, 255, 255, 0.5);
    font-size: 13px;
    font-weight: 500;
    grid-column: 1;
  }

  .stat-value {
    color: #ffffff;
    font-size: 22px;
    font-weight: 700;
    grid-column: 1;
    margin-top: 1px;
  }

  .stat-sub {
    color: rgba(255, 255, 255, 0.4);
    font-size: 12px;
    grid-column: 2;
    text-align: right;
    align-self: end;
    font-weight: 500;
    margin-bottom: 2px;
  }

  /* ==========================================================================
     SECTION INTERNE DU BANDEAU BAS TECHNIQUE
     ========================================================================== */
  .tank-technical-footer {
    background: rgba(255, 255, 255, 0.02);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    border-bottom-left-radius: var(--ha-card-border-radius, 32px);
    border-bottom-right-radius: var(--ha-card-border-radius, 32px);
    margin: 24px -24px -24px -24px;
    width: calc(100% + 48px);
    box-sizing: border-box;
  }

  /* ==========================================================================
     RESPONSIVE (Bascule sur une seule colonne sur smartphone)
     ========================================================================= */
  @media (max-width: 768px) {
    ha-card {
      padding: 16px;
    }

    .tank-technical-footer {
      margin: 16px -16px -16px -16px;
      width: calc(100% + 32px);
    }
    
    .water-tank-dashboard {
      grid-template-columns: 1fr;
      gap: 32px;
      min-height: auto;
    }

    .tank-container {
      max-width: 280px;
      height: 400px;
    }

    .tank-scale {
      left: -40px;
      font-size: 12px;
    }

    .tank-percent {
      font-size: 46px;
    }

    .stat-card:hover {
      transform: none;
    }
  }
`;

// src/water-tank-editor.js
var WaterTankEditor = class extends i4 {
  // Indique à Home Assistant quelles sont les propriétés réactives
  static get properties() {
    return {
      hass: {},
      _config: {}
    };
  }
  // Isolation et optimisation des styles natifs de l'éditeur
  static get styles() {
    return i`
      .card-config {
        display: flex;
        flex-direction: column;
        gap: 20px;
        padding: 8px;
      }
      .config-section {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        background: rgba(0, 0, 0, 0.15);
      }
      .section-title {
        font-size: 16px;
        font-weight: bold;
        color: var(--secondary-text-color, #2ea8ff);
        margin-bottom: 4px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        padding-bottom: 6px;
      }
      ha-textfield {
        width: 100%;
      }
      .select-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .select-field label {
        font-size: 13px;
        color: var(--secondary-text-color, #cbd5e1);
      }
      select {
        width: 100%;
        padding: 12px;
        border-radius: 4px;
        border: 1px solid var(--ha-card-border-color, rgba(255, 255, 255, 0.2));
        background-color: var(--card-background-color, #1c2538);
        color: var(--primary-text-color, #ffffff);
        font-size: 14px;
        outline: none;
        cursor: pointer;
      }
      select:focus {
        border-color: var(--primary-color, #2ea8ff);
      }
    `;
  }
  // Configuration initiale reçue de Home Assistant
  setConfig(config) {
    this._config = config;
  }
  // Reçoit l'état de la configuration actuelle
  get config() {
    return this._config;
  }
  // Rendu de l'interface de l'éditeur
  render() {
    if (!this.hass || !this._config) {
      return b2``;
    }
    const sensors = Object.keys(this.hass.states).filter(
      (eid) => eid.startsWith("sensor.") || eid.startsWith("input_number.")
    ).sort();
    return b2`
      <div class="card-config">
        <div class="config-section">
          <div class="section-title">Configuration Générale</div>
          
          <ha-textfield
            label="Titre principal (ex: Cuve Eau)"
            .value="${this._config.title || ""}"
            .configValue="${"title"}"
            @input="${this._valueChanged}"
          ></ha-textfield>

          <ha-textfield
            label="Sous-titre (ex: Surveillance)"
            .value="${this._config.subtitle || ""}"
            .configValue="${"subtitle"}"
            @input="${this._valueChanged}"
          ></ha-textfield>

          <ha-textfield
            label="Capacité maximale de la cuve (en Litres)"
            type="number"
            .value="${this._config.capacity || 3e3}"
            .configValue="${"capacity"}"
            @input="${this._valueChanged}"
          ></ha-textfield>
        </div>

        <div class="config-section">
          <div class="section-title">Entités du Réservoir</div>

          <div class="select-field">
            <label>Niveau de la cuve (en %)*</label>
            <select .value="${this._config.tank_level_entity || ""}" .configValue="${"tank_level_entity"}" @change="${this._valueChanged}">
              <option value="">-- Choisir une entité --</option>
              ${sensors.map((eid) => b2`<option value="${eid}">${eid}</option>`)}
            </select>
          </div>

          <div class="select-field">
            <label>Volume d'eau actuel (en Litres)*</label>
            <select .value="${this._config.tank_volume_entity || ""}" .configValue="${"tank_volume_entity"}" @change="${this._valueChanged}">
              <option value="">-- Choisir une entité --</option>
              ${sensors.map((eid) => b2`<option value="${eid}">${eid}</option>`)}
            </select>
          </div>

          <div class="select-field">
            <label>Entrée d'eau aujourd'hui (Optionnel)</label>
            <select .value="${this._config.inflow_entity || ""}" .configValue="${"inflow_entity"}" @change="${this._valueChanged}">
              <option value="">-- Choisir une entité --</option>
              ${sensors.map((eid) => b2`<option value="${eid}">${eid}</option>`)}
            </select>
          </div>

          <div class="select-field">
            <label>Consommation aujourd'hui (Optionnel)</label>
            <select .value="${this._config.usage_entity || ""}" .configValue="${"usage_entity"}" @change="${this._valueChanged}">
              <option value="">-- Choisir une entité --</option>
              ${sensors.map((eid) => b2`<option value="${eid}">${eid}</option>`)}
            </select>
          </div>

          <div class="select-field">
            <label>Autonomie restante en jours (Optionnel)</label>
            <select .value="${this._config.remaining_days_entity || ""}" .configValue="${"remaining_days_entity"}" @change="${this._valueChanged}">
              <option value="">-- Choisir une entité --</option>
              ${sensors.map((eid) => b2`<option value="${eid}">${eid}</option>`)}
            </select>
          </div>
        </div>
      </div>
    `;
  }
  // Fonction déclenchée à chaque modification de champ
  _valueChanged(ev) {
    if (!this._config || !this.hass) return;
    const target = ev.target;
    const configValue = target.configValue;
    let newValue = target.value;
    if (target.type === "number") {
      newValue = target.value === "" ? "" : Number(target.value);
    }
    if (this._config[configValue] === newValue) return;
    const newConfig = {
      ...this._config,
      [configValue]: newValue
    };
    if (newValue === "") {
      delete newConfig[configValue];
    }
    const event = new CustomEvent("config-changed", {
      detail: { config: newConfig },
      bubbles: true,
      composed: true
    });
    this.dispatchEvent(event);
  }
};
if (!customElements.get("water-tank-editor")) customElements.define("water-tank-editor", WaterTankEditor);

// src/card.js
var WaterTankCard = class extends i4 {
  static get styles() {
    return cardStyles;
  }
  static get properties() {
    return {
      hass: {},
      config: {},
      _level: { type: Number, state: true },
      _volume: { type: Number, state: true },
      _inflow: { type: String, state: true },
      _rain: { type: String, state: true },
      _temp: { type: String, state: true },
      _depth: { type: String, state: true },
      _sensorState: { type: String, state: true },
      _alert: { type: Boolean, state: true },
      // États pour les entités secondaires
      _tempCabane: { type: String, state: true },
      _tempMinAnnuelle: { type: String, state: true },
      _tempMaxAnnuelle: { type: String, state: true },
      _priseBeemState: { type: String, state: true },
      _storeTerrasseState: { type: String, state: true },
      _storeTerrassePos: { type: Number, state: true },
      // État de basculement pour l'affichage Caméras / Stats
      _showCameras: { type: Boolean, state: true }
    };
  }
  constructor() {
    super();
    this._level = 0;
    this._volume = 0;
    this._inflow = "--";
    this._rain = "--";
    this._temp = "--";
    this._depth = "--";
    this._sensorState = "--";
    this._alert = false;
    this._tempCabane = "--";
    this._tempMinAnnuelle = "--";
    this._tempMaxAnnuelle = "--";
    this._priseBeemState = "off";
    this._storeTerrasseState = "closed";
    this._storeTerrassePos = 0;
    this._showCameras = false;
    this._bubbles = Array.from({ length: 15 }, () => ({
      left: Math.random() * 100,
      size: 4 + Math.random() * 8,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 6
    }));
  }
  setConfig(config) {
    if (!config.tank_level_entity) {
      throw new Error("L'entité 'tank_level_entity' est requise.");
    }
    this.config = {
      title: "Cuves IBC",
      subtitle: "Surveillance",
      capacity: 2e3,
      ...config
    };
  }
  set hass(hass) {
    this._hass = hass;
    if (!hass || !this.config) return;
    const levelState = hass.states[this.config.tank_level_entity];
    this._level = levelState && !isNaN(parseFloat(levelState.state)) ? parseFloat(levelState.state) : 0;
    if (this.config.tank_volume_entity && hass.states[this.config.tank_volume_entity]) {
      this._volume = parseFloat(hass.states[this.config.tank_volume_entity].state) || 0;
    } else {
      this._volume = Math.round(this._level / 100 * this.config.capacity);
    }
    this._inflow = this.config.inflow_entity && hass.states[this.config.inflow_entity] ? hass.states[this.config.inflow_entity].state : "--";
    this._rain = this.config.rain_entity && hass.states[this.config.rain_entity] ? hass.states[this.config.rain_entity].state : "--";
    this._temp = this.config.temp_entity && hass.states[this.config.temp_entity] ? hass.states[this.config.temp_entity].state : "--";
    this._depth = this.config.depth_entity && hass.states[this.config.depth_entity] ? hass.states[this.config.depth_entity].state : "--";
    this._sensorState = this.config.sensor_state_entity && hass.states[this.config.sensor_state_entity] ? hass.states[this.config.sensor_state_entity].state : "--";
    const alertState = this.config.alert_entity && hass.states[this.config.alert_entity];
    this._alert = alertState ? alertState.state === "on" : false;
    const tCabane = hass.states["sensor.tdeg_cabane_temperature"];
    this._tempCabane = tCabane ? `${parseFloat(tCabane.state).toFixed(1)}°C` : "--";
    const tMin = hass.states["sensor.temperature_minimale_annuelle"];
    this._tempMinAnnuelle = tMin ? `${parseFloat(tMin.state).toFixed(1)}°C` : "--";
    const tMax = hass.states["sensor.temperature_maximale_annuelle"];
    this._tempMaxAnnuelle = tMax ? `${parseFloat(tMax.state).toFixed(1)}°C` : "--";
    const pBeem = hass.states["switch.prise_beem_maison"];
    this._priseBeemState = pBeem ? pBeem.state : "off";
    const sTerrasse = hass.states["cover.store_terrasse"];
    if (sTerrasse) {
      this._storeTerrasseState = sTerrasse.state;
      this._storeTerrassePos = sTerrasse.attributes.current_position ?? 0;
    }
  }
  get hass() {
    return this._hass;
  }
  getCardSize() {
    return 8;
  }
  _togglePrise() {
    this.hass.callService("switch", "toggle", { entity_id: "switch.prise_beem_maison" });
  }
  _callCover(service) {
    this.hass.callService("cover", service, { entity_id: "cover.store_terrasse" });
  }
  // Basculer l'affichage entre Caméras et Statistiques
  _toggleCameras() {
    this._showCameras = !this._showCameras;
  }
  // Ouvrir la boîte de dialogue (Popup) native HA au clic sur une caméra
  _openCameraPopup(entityId) {
    const event = new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true
    });
    this.dispatchEvent(event);
  }
  render() {
    if (!this.hass || !this.config) return b2``;
    return b2`
      <ha-card class="${this._alert ? "tank-alert-active" : ""}">
        <div class="water-tank-dashboard">
          ${this.renderTank()}
          ${this.renderRightPanel()}
        </div>
        ${this.renderTechnicalFooter()}
      </ha-card>
    `;
  }
  renderTank() {
    const level = Math.max(0, Math.min(100, this._level));
    return b2`
      <div class="tank-section">
        ${this.renderScale(level)}
        <div class="tank-container">
          <div class="tank">
            <div class="water" style="height:${level}%">
              <div class="water-glow"></div>
              ${this.renderWaves()}
              ${this.renderBubbles()}
              <div class="water-reflection"></div>
            </div>
            <div class="tank-overlay">
              <div class="tank-percent">${Math.round(level)}%</div>
              <div class="tank-volume">${this._volume} L</div>
            </div>
          </div>
        </div>
        <div class="tank-footer">
          <div class="tank-status" style="color: ${this._alert ? "#ff5252" : this.getTankStateColor(level)}">
            ${this._alert ? "Alerte Cuve" : this.getTankStateLabel(level)}
          </div>
          <div class="tank-capacity">Capacité: ${this.config.capacity}L</div>
        </div>
      </div>
    `;
  }
  renderScale(level) {
    return b2`
      <div class="tank-scale">
        <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
        <div class="tank-indicator" style="bottom: ${level}%"></div>
      </div>
    `;
  }
  renderWaves() {
    return b2`
      <svg class="wave wave1" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0,40 C150,120 350,0 600,40 C850,80 1050,0 1200,40 L1200,120 L0,120 Z"></path></svg>
      <svg class="wave wave2" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0,50 C200,0 400,120 600,50 C800,0 1000,120 1200,50 L1200,120 L0,120 Z"></path></svg>
    `;
  }
  renderBubbles() {
    return b2`${this._bubbles.map((b3) => b2`<span class="bubble" style="left: ${b3.left}%; width: ${b3.size}px; height: ${b3.size}px; animation-delay: ${b3.delay}s; animation-duration: ${b3.duration}s;"></span>`)}`;
  }
  // Gère l'affichage commutable (En-tête commun + Contenu conditionnel)
  renderRightPanel() {
    return b2`
      <div class="stats-panel" style="flex: 1; display: flex; flex-direction: column;">
        
        <div class="stats-header" style="display: flex; justify-content: space-between; align-items: flex-start; width: 100%; margin-bottom: 10px;">
          <div class="stats-title" style="display: flex; gap: 10px; align-items: center;">
            <ha-icon icon="mdi:water"></ha-icon>
            <div>
              <h2 style="margin: 0; font-size: 1.15rem; font-weight: bold;">${this.config.title}</h2>
              <span style="font-size: 0.75rem; color: rgba(255,255,255,0.4);">${this.config.subtitle}</span>
            </div>
          </div>
          
          <button @click=${this._toggleCameras} style="display: flex; align-items: center; gap: 6px; background: ${this._showCameras ? "rgba(52, 211, 153, 0.25)" : "rgba(255, 255, 255, 0.05)"}; border: 1px solid ${this._showCameras ? "#34d399" : "rgba(255, 255, 255, 0.1)"}; border-radius: 10px; padding: 5px 12px; color: ${this._showCameras ? "#34d399" : "#fff"}; font-size: 11px; font-weight: bold; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 12px rgba(0,0,0,0.15); margin-top: -2px;">
            <ha-icon icon="${this._showCameras ? "mdi:view-dashboard-outline" : "mdi:cctv"}" style="--mdc-icon-size: 14px; color: ${this._showCameras ? "#34d399" : "#fff"};"></ha-icon>
            ${this._showCameras ? "Stats" : "Caméras"}
          </button>
        </div>

        ${this._showCameras ? this.renderCamerasGrid() : this.renderStatsContent()}

      </div>
    `;
  }
  // CONTENU 1 : LES CAMÉRAS EN DIRECT (Grille 2x2)
  renderCamerasGrid() {
    const cams = [
      { id: "camera.garage_exterieur_profile_1_3", label: "Entrée principale" },
      { id: "camera.carsport_prof0_name", label: "Carsport" },
      { id: "camera.entre_terrasse_fluide", label: "Petite terrasse" },
      { id: "camera.ipc_bo_profile000_mainstream", label: "Grande terrasse" }
    ];
    return b2`
      <div class="cameras-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; flex: 1; min-height: 240px; animation: fadeIn 0.3s ease-in-out;">
        ${cams.map((cam) => {
      const stateObj = this.hass.states[cam.id];
      return b2`
            <div @click=${() => this._openCameraPopup(cam.id)} style="position: relative; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; aspect-ratio: 16/10;">
              ${stateObj ? b2`
                    <ha-camera-stream 
                      .hass=${this.hass} 
                      .stateObj=${stateObj} 
                      style="width: 100%; height: 100%; object-fit: cover;"
                      controls>
                    </ha-camera-stream>` : b2`<div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 11px; color: rgba(255,255,255,0.3);">Flux indisponible</div>`}
              <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0)); padding: 4px 8px; font-size: 10px; font-weight: bold; color: #fff; text-shadow: 1px 1px 2px rgba(0,0,0,0.8);">
                ${cam.label}
              </div>
            </div>
          `;
    })}
      </div>
    `;
  }
  // CONTENU 2 : LES STATISTIQUES STANDARDS ET ACTIONNEURS
  renderStatsContent() {
    return b2`
      <div style="animation: fadeIn 0.3s ease-in-out;">
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
          ${this.renderStatCard("mdi:gauge", "#2ea8ff", "Volume mesuré", `${this._volume} L`, `Niveau: ${Math.round(this._level)}%`)}
          ${this.renderStatCard("mdi:water-plus", "#5dff7f", "Pluie Directe", this._inflow, this._inflow !== "--" ? "L" : "")}
          ${this.renderStatCard("mdi:weather-rainy", "#00d2ff", "Précipitations", this._rain, this._rain !== "--" ? "mm" : "")}
          ${this.renderStatCard("mdi:thermometer", "#ff9f43", "Temp. Extérieure", this._temp, this._temp !== "--" ? "°C" : "")}
        </div>

        <div class="extra-section" style="margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.06);">
          <div style="font-size: 11px; color: rgba(255,255,255,0.4); font-weight: bold; text-transform: uppercase; margin-bottom: 6px; letter-spacing: 0.5px;">Suivi Températures</div>
          <div style="display: flex; gap: 8px; justify-content: space-between;">
            <div style="flex: 1; background: rgba(255,255,255,0.03); border-radius: 8px; padding: 6px 10px; text-align: center;">
              <div style="font-size: 10px; color: rgba(255,255,255,0.5);">Cabane</div>
              <div style="font-size: 13px; font-weight: bold; color: #ff9f43; margin-top: 2px;">${this._tempCabane}</div>
            </div>
            <div style="flex: 1; background: rgba(255,255,255,0.03); border-radius: 8px; padding: 6px 10px; text-align: center;">
              <div style="font-size: 10px; color: rgba(255,255,255,0.5);">Min Annuel</div>
              <div style="font-size: 13px; font-weight: bold; color: #7dd3fc; margin-top: 2px;">${this._tempMinAnnuelle}</div>
            </div>
            <div style="flex: 1; background: rgba(255,255,255,0.03); border-radius: 8px; padding: 6px 10px; text-align: center;">
              <div style="font-size: 10px; color: rgba(255,255,255,0.5);">Max Annuel</div>
              <div style="font-size: 13px; font-weight: bold; color: #f87171; margin-top: 2px;">${this._tempMaxAnnuelle}</div>
            </div>
          </div>
        </div>

        <div class="extra-section" style="margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.06);">
          <div style="font-size: 11px; color: rgba(255,255,255,0.4); font-weight: bold; text-transform: uppercase; margin-bottom: 6px; letter-spacing: 0.5px;">Commandes & Équipements</div>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            
            <div style="display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.03); padding: 6px 10px; border-radius: 8px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <ha-icon icon="mdi:solar-power-variant" style="color: #a78bfa; --mdc-icon-size: 18px;"></ha-icon>
                <div style="font-size: 12px; font-weight: 500;">Beem Maison</div>
              </div>
              <button @click=${this._togglePrise} style="background: ${this._priseBeemState === "on" ? "rgba(167,139,250,0.25)" : "rgba(255,255,255,0.05)"}; border: 1px solid ${this._priseBeemState === "on" ? "#a78bfa" : "rgba(255,255,255,0.1)"}; border-radius: 6px; padding: 4px 10px; color: #fff; font-size: 11px; font-weight: bold; cursor: pointer; transition: all 0.2s;">
                ${this._priseBeemState === "on" ? "Allumé" : "Éteint"}
              </button>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.03); padding: 6px 10px; border-radius: 8px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <ha-icon icon="mdi:blinds" style="color: #34d399; --mdc-icon-size: 18px;"></ha-icon>
                <div style="font-size: 12px; font-weight: 500;">Store Terrasse <span style="color: rgba(255,255,255,0.4); font-size: 11px;">(${this._storeTerrassePos}%)</span></div>
              </div>
              <div style="display: flex; gap: 4px;">
                <button @click=${() => this._callCover("open_cover")} style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; padding: 2px 6px; color: #fff; cursor: pointer;"><ha-icon icon="mdi:arrow-up" style="--mdc-icon-size: 14px;"></ha-icon></button>
                <button @click=${() => this._callCover("stop_cover")} style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; padding: 2px 6px; color: #fff; cursor: pointer;"><ha-icon icon="mdi:stop" style="--mdc-icon-size: 14px;"></ha-icon></button>
                <button @click=${() => this._callCover("close_cover")} style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; padding: 2px 6px; color: #fff; cursor: pointer;"><ha-icon icon="mdi:arrow-down" style="--mdc-icon-size: 14px;"></ha-icon></button>
              </div>
            </div>

          </div>
        </div>
      </div>
    `;
  }
  renderStatCard(icon, color, title, value, sub) {
    return b2`
      <div class="stat-card" style="--card-color: ${color}">
        <div class="stat-icon"><ha-icon .icon=${icon}></ha-icon></div>
        <div class="stat-content">
          <div class="stat-label">${title}</div>
          <div class="stat-value">${value}</div>
          <div class="stat-sub">${sub}</div>
        </div>
      </div>
    `;
  }
  renderTechnicalFooter() {
    return b2`
      <div class="tank-technical-footer" style="display: flex; justify-content: space-between; padding: 12px 16px; margin-top: 10px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: rgba(255,255,255,0.6);">
        <div><ha-icon icon="mdi:ruler" style="--mdc-icon-size: 16px; vertical-align: middle; margin-right: 4px;"></ha-icon> Profondeur: <strong>${this._depth} cm</strong></div>
        <div><ha-icon icon="mdi:connection" style="--mdc-icon-size: 16px; vertical-align: middle; margin-right: 4px;"></ha-icon> Capteur: <strong>${this._sensorState}</strong></div>
      </div>
    `;
  }
  getTankStateColor(level) {
    if (level <= 15) return "#ff5252";
    if (level <= 35) return "#ff9f43";
    return "#5dff7f";
  }
  getTankStateLabel(level) {
    if (level <= 15) return "Critique";
    if (level <= 35) return "Faible";
    if (level <= 85) return "Normal";
    return "Plein";
  }
};
if (!customElements.get("water-tank-card")) customElements.define("water-tank-card", WaterTankCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c4) => c4.type === "water-tank-card")) window.customCards.push({
  type: "water-tank-card",
  name: "Nexus Cuve",
  preview: true,
  description: "Une carte au design Glassmorphism 3D pour surveiller le niveau d'une cuve d'eau et ses statistiques."
});
