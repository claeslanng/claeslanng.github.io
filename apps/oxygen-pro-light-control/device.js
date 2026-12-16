// Oxygen Pro 49 illustration (top view, 800 x 264 units ≈ mm). Shared by the showcase page and the video.
// Usage: const dev = OxyDevice(svgElement); dev.setPad(i, value); dev.setBtn(cc, on); dev.setOled("line 1", "line 2");
(function () {
  const COL = { 3: "#ff2a2a", 11: "#ff9a1a", 15: "#ffe81f", 12: "#2bff4a", 60: "#22f2ff", 48: "#2a52ff", 51: "#ff2ae6", 63: "#ffffff" };
  const NS = "http://www.w3.org/2000/svg";
  const PAD = { x: 234, y: 56, s: 30, gap: 6 };
  const padXY = i => [PAD.x + (i % 8) * (PAD.s + PAD.gap), PAD.y + Math.floor(i / 8) * (PAD.s + PAD.gap)];
  const TRANSPORT = [114, 115, 116, 117, 118, 119];          // loop, rew, ff, stop, play, rec
  const FADER_BTNS = [32, 33, 34, 35, 36, 37, 38, 39, null];
  const BTN_LIT = "#ffd9a8";

  function OxyDevice(svg) {
    svg.setAttribute("viewBox", "-24 -20 848 310");
    const defs = [], parts = [];
    // gradients: per colour a pad face and a glow
    for (const [v, c] of Object.entries(COL)) {
      defs.push(`<radialGradient id="oxy-pf${v}" cx="50%" cy="44%" r="62%"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></radialGradient>`);
      defs.push(`<radialGradient id="oxy-pg${v}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".55" stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`);
    }
    defs.push(`<radialGradient id="oxy-bg"><stop offset="0" stop-color="${BTN_LIT}" stop-opacity=".7"/><stop offset="1" stop-color="${BTN_LIT}" stop-opacity="0"/></radialGradient>`);
    defs.push(`<linearGradient id="oxy-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2c31"/><stop offset=".55" stop-color="#1c1d21"/><stop offset="1" stop-color="#141518"/></linearGradient>`);
    defs.push(`<linearGradient id="oxy-wk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dbdf"/><stop offset=".12" stop-color="#f4f5f7"/><stop offset="1" stop-color="#ffffff"/></linearGradient>`);
    defs.push(`<linearGradient id="oxy-bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26282c"/><stop offset=".85" stop-color="#111214"/><stop offset="1" stop-color="#2e3036"/></linearGradient>`);
    defs.push(`<linearGradient id="oxy-cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55595f"/><stop offset="1" stop-color="#2a2d32"/></linearGradient>`);
    defs.push(`<radialGradient id="oxy-knob" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#4a4e55"/><stop offset="1" stop-color="#1d1f23"/></radialGradient>`);
    defs.push(`<filter id="oxy-sh" x="-10%" y="-10%" width="120%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>`);

    // shadow + body
    parts.push(`<rect x="6" y="18" width="788" height="262" rx="14" fill="#000" opacity=".65" filter="url(#oxy-sh)"/>`);
    parts.push(`<rect x="0" y="0" width="800" height="264" rx="12" fill="url(#oxy-body)" stroke="#3a3d44" stroke-width="1"/>`);
    parts.push(`<rect x="1.5" y="1.5" width="797" height="4" rx="2" fill="#fff" opacity=".06"/>`);

    // left block: OLED + encoder + buttons
    parts.push(`<rect x="18" y="16" width="104" height="40" rx="3" fill="#040507" stroke="#2c2f35"/>`);
    parts.push(`<text id="oxy-oled1" x="26" y="33" font-family="'DejaVu Sans Mono',Consolas,monospace" font-size="10" fill="#e9f6ff" letter-spacing=".5"></text>`);
    parts.push(`<text id="oxy-oled2" x="26" y="48" font-family="'DejaVu Sans Mono',Consolas,monospace" font-size="8" fill="#8fd2ff"></text>`);
    parts.push(`<circle cx="152" cy="36" r="16" fill="#0b0c0e"/><circle cx="152" cy="36" r="13" fill="url(#oxy-knob)" stroke="#5b5f66" stroke-width=".6"/>`);
    for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; parts.push(`<line x1="${152 + Math.cos(a) * 11}" y1="${36 + Math.sin(a) * 11}" x2="${152 + Math.cos(a) * 13}" y2="${36 + Math.sin(a) * 13}" stroke="#15171a" stroke-width="1"/>`); }
    // small function buttons (two rows)
    for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) parts.push(btn(18 + k * 38, 66 + r * 16, 30, 9, null));
    // transport row
    TRANSPORT.forEach((cc, k) => parts.push(btn(18 + k * 32, 104, 26, 15, cc)));
    // DAW / preset + pad bank buttons beside pads
    [62, 80, 98, 116].forEach(y => parts.push(btn(206, y, 20, 10, null)));

    // knobs
    for (let k = 0; k < 8; k++) {
      const cx = PAD.x + 15 + k * (PAD.s + PAD.gap), a = -2.3 + (k * 0.67) % 3.6;
      parts.push(`<circle cx="${cx}" cy="30" r="13" fill="#0b0c0e"/><circle cx="${cx}" cy="30" r="10.5" fill="url(#oxy-knob)" stroke="#5b5f66" stroke-width=".5"/>`);
      parts.push(`<line x1="${cx}" y1="30" x2="${cx + Math.cos(a) * 9}" y2="${30 + Math.sin(a) * 9}" stroke="#e6e8eb" stroke-width="1.6" stroke-linecap="round"/>`);
    }
    // pads: well, glow, face, lip
    for (let i = 0; i < 16; i++) {
      const [x, y] = padXY(i), s = PAD.s;
      parts.push(`<rect x="${x - 2}" y="${y - 2}" width="${s + 4}" height="${s + 4}" rx="5" fill="#070809"/>`);
    }
    for (let i = 0; i < 16; i++) {
      const [x, y] = padXY(i), s = PAD.s;
      parts.push(`<rect class="pglow" data-i="${i}" x="${x - 14}" y="${y - 14}" width="${s + 28}" height="${s + 28}" fill="none" pointer-events="none"/>`);
    }
    for (let i = 0; i < 16; i++) {
      const [x, y] = padXY(i), s = PAD.s;
      parts.push(`<g class="pad" data-i="${i}" role="button" aria-label="Pad ${i + 1}" tabindex="0">`
        + `<rect class="pface" x="${x}" y="${y}" width="${s}" height="${s}" rx="3.5" fill="#1c1e22" stroke="#2b2e34" stroke-width=".6"/>`
        + `<rect x="${x + 1}" y="${y + s * 0.66}" width="${s - 2}" height="${s * 0.33}" rx="3" fill="#000" opacity=".22" pointer-events="none"/>`
        + `</g>`);
    }
    parts.push(`<rect x="${PAD.x}" y="132" width="282" height="1" fill="#000" opacity=".4"/>`);

    // faders + buttons
    for (let k = 0; k < 9; k++) {
      const cx = 548 + k * 28, pos = 0.25 + 0.5 * ((Math.sin(k * 1.7) + 1) / 2), cy = 18 + pos * 74;
      parts.push(`<rect x="${cx - 2}" y="16" width="4" height="78" rx="2" fill="#050607"/>`);
      parts.push(`<rect x="${cx - 9}" y="${cy - 5}" width="18" height="11" rx="2" fill="url(#oxy-cap)" stroke="#121315" stroke-width=".6"/>`);
      parts.push(`<rect x="${cx - 8}" y="${cy}" width="16" height="1.2" fill="#e8eaee"/>`);
      parts.push(btn(cx - 10, 106, 20, 12, FADER_BTNS[k]));
    }

    // wheels
    [[22, 0.5], [54, 0.3]].forEach(([x, p]) => {
      parts.push(`<rect x="${x}" y="152" width="26" height="96" rx="5" fill="#070809"/>`);
      parts.push(`<rect x="${x + 4}" y="156" width="18" height="88" rx="4" fill="#1d1f23"/>`);
      for (let k = 0; k < 14; k++) parts.push(`<rect x="${x + 4}" y="${158 + k * 6.2}" width="18" height="1.3" fill="#2f3238"/>`);
      parts.push(`<rect x="${x + 4}" y="${156 + p * 80}" width="18" height="6" fill="#3b3f46"/>`);
    });

    // keybed: 49 keys = 29 white
    parts.push(`<rect x="94" y="142" width="700" height="118" rx="3" fill="#060607"/>`);
    const KX = 98, KW = 692 / 29, KY = 146, KH = 110;
    for (let w = 0; w < 29; w++) parts.push(`<rect x="${(KX + w * KW + 0.5).toFixed(2)}" y="${KY}" width="${(KW - 1).toFixed(2)}" height="${KH}" rx="2.5" fill="url(#oxy-wk)"/>`);
    for (let w = 0; w < 28; w++) if ([0, 1, 3, 4, 5].includes(w % 7))
      parts.push(`<rect x="${(KX + (w + 1) * KW - KW * 0.31).toFixed(2)}" y="${KY}" width="${(KW * 0.62).toFixed(2)}" height="68" rx="2" fill="url(#oxy-bk)"/>`);
    parts.push(`<rect x="94" y="142" width="700" height="5" fill="#000" opacity=".55"/>`);

    function btn(x, y, w, h, cc) {
      const id = cc == null ? "" : ` data-cc="${cc}"`;
      return `<g class="hbtn"${id}><rect class="bglow" x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" fill="none"/>`
        + `<rect class="bface" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="#2a2c31" stroke="#0e0f11" stroke-width=".8"/>`
        + `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h * 0.35}" rx="2" fill="#fff" opacity=".05"/></g>`;
    }

    svg.innerHTML = `<defs>${defs.join("")}</defs>${parts.join("")}`;
    const faces = [...svg.querySelectorAll(".pface")], glows = [...svg.querySelectorAll(".pglow")];
    const btns = {};
    svg.querySelectorAll(".hbtn[data-cc]").forEach(g => btns[g.dataset.cc] = g);
    const o1 = svg.querySelector("#oxy-oled1"), o2 = svg.querySelector("#oxy-oled2");

    return {
      root: svg,
      pads: [...svg.querySelectorAll(".pad")],
      padXY,
      PAD,
      setPad(i, v) {
        v = (v | 0) & 63;
        const lit = !!COL[v];
        faces[i].setAttribute("fill", lit ? `url(#oxy-pf${v})` : "#1c1e22");
        glows[i].setAttribute("fill", lit ? `url(#oxy-pg${v})` : "none");
      },
      setBtn(cc, on) {
        const g = btns[cc]; if (!g) return;
        g.querySelector(".bface").setAttribute("fill", on ? BTN_LIT : "#2a2c31");
        g.querySelector(".bglow").setAttribute("fill", on ? "url(#oxy-bg)" : "none");
      },
      setOled(a, b) { o1.textContent = a || ""; o2.textContent = b || ""; },
      BUTTON_CCS: [...TRANSPORT, ...FADER_BTNS.filter(c => c != null)],
    };
  }
  OxyDevice.COL = COL;
  window.OxyDevice = OxyDevice;
})();
