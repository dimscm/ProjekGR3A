// Adegan beranimasi di kepala halaman, satu per program. Setiap adegan mengikuti persentase
// outlet yang sudah didatangi (0–1, lewat set) bila ada bagiannya, dan bereaksi saat diketuk.
window.SCENES = (function () {
  const LM = "img/leminerale.webp";
  const BODY = "M62 96h238v226H62zM112 32h138v70H112z";
  const SHOP = `<path d="${BODY}M44 118h276v50H44z" fill="#fff" stroke="#fff" stroke-width="30" stroke-linejoin="round"/><path d="${BODY}" fill="#1259c3"/><path d="M62 96h34v226H62z" fill="#0b3f94"/>
    <rect x="121" y="42" width="120" height="50" rx="12" fill="#fff"/><text x="181" y="82" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="44" fill="#1259c3">ASUA</text><path d="M116 196h76v80h-76z" fill="#bfe3ff"/><path d="M116 196h76l-76 60Z" fill="#fff" opacity=".5"/><path d="M212 196h62v126h-62z" fill="#8cc8ff"/><circle cx="224" cy="262" r="5" fill="#0b3f94"/><path d="M44 118h46v34a23 23 0 0 1-46 0Z" fill="#2f9bff"/><path d="M90 118h46v34a23 23 0 0 1-46 0Z" fill="#cfe8ff"/><path d="M136 118h46v34a23 23 0 0 1-46 0Z" fill="#2f9bff"/><path d="M182 118h46v34a23 23 0 0 1-46 0Z" fill="#cfe8ff"/><path d="M228 118h46v34a23 23 0 0 1-46 0Z" fill="#2f9bff"/><path d="M274 118h46v34a23 23 0 0 1-46 0Z" fill="#cfe8ff"/><path d="M40 322h282" stroke="#0b3f94" stroke-width="14" stroke-linecap="round"/>`;
  const eyes = (l, r, y, s) => [l, r].map((x) => `<g class="eye"><circle cx="${x}" cy="${y}" r="${s}" fill="#fff" stroke="#0a2540" stroke-width="3"/><circle class="pupil" cx="${x + s * 0.3}" cy="${y + s * 0.15}" r="${s * 0.48}" fill="#0a2540"/></g>`).join("");
  const svg = (cls, body) => `<svg class="scene ${cls}" viewBox="0 0 260 190" aria-hidden="true">${body}</svg>`;

  // Galon untuk Monitoring: airnya naik sesuai persen toko yang sudah didatangi (0–1).
  const GAL = "img/galon.webp";
  const galon = `<svg viewBox="0 0 100 208" aria-hidden="true"><mask id="galm" style="mask-type:alpha"><image href="${GAL}" width="100" height="208"/></mask><image href="${GAL}" width="100" height="208"/>
    <g mask="url(#galm)" style="mix-blend-mode:multiply"><g class="air" data-air><path class="ombak" d="M-60 6Q-45-2-30 6T0 6 30 6 60 6 90 6 120 6 150 6 180 6V240H-60Z" fill="#4db8ff"/></g></g><clipPath id="gallb"><rect x="20" y="126" width="57" height="27" rx="2"/></clipPath><image href="${GAL}" width="100" height="208" clip-path="url(#gallb)"/>
    ${[[34, 0], [58, 0.9], [46, 1.7]].map(([x, d]) => `<circle class="gelembung" cx="${x}" cy="190" r="3" fill="#fff" style="animation-delay:${d}s"/>`).join("")}</svg>`;
  const setGalon = (el, k) => { el.querySelector("[data-air]").style.transform = `translateY(${k ? 200 - 162 * k : 215}px)`; el.classList.toggle("penuh", k >= 1); };

  // AHS: Le Minerale memakan toko lalu minum dari galon. Logo dibelah di bawah tulisannya, jadi utuh saat mulut menutup.
  const ahs = {
    label: "Le Minerale makan toko lalu minum galon. Ketuk untuk memberi makan",
    kata: [["NYAM!", "KRAUK!", "NYAM NYAM!", "GLEK GLEK…", "SEGERRR!"], ["HAP!", "KRES KRES!", "ENAK NIH!", "SRUPUT…", "ADA MANISNYA!"], ["AAAM!", "KRIUK!", "NAMBAH DONG!", "GLEK GLEK…", "AAAHHH!"]],
    html: (u) => svg("s-makan", `<defs>
        <clipPath id="${u}up"><path d="M-20-20h300v205H-20z"/></clipPath><clipPath id="${u}dn"><path d="M-20 183h300v80H-20z"/></clipPath>
        <mask id="${u}m" maskUnits="userSpaceOnUse" x="-10" y="-10" width="400" height="400"><path d="M-10-10h400v400H-10z" fill="#fff"/><g data-bite><path d="M-420-10H0v400h-420z"/>${[18, 74, 128, 184, 240, 296, 346].map((y, i) => `<circle cx="${i % 2 ? -4 : 4}" cy="${y}" r="33"/>`).join("")}</g></mask></defs>
      <g transform="translate(121 58) scale(.37)"><g class="come"><g data-shop><g class="nudge"><g mask="url(#${u}m)">${SHOP}</g></g></g></g></g>
      <g class="galon-in"><g class="tuang"><image href="${GAL}" x="168" y="46" width="58" height="121"/></g></g>
      <g class="gulp"><g transform="translate(-14 28) scale(.66)">
        <path class="maw" d="M48 184 206 126q22 58 0 112Z" fill="#7a0f1d"/><path class="maw" d="M110 190q50-20 92 4 0 26-24 34-40 4-68-38Z" fill="#f2637a"/>
        <g class="jaw dn"><image href="${LM}" width="248" height="238" clip-path="url(#${u}dn)"/><path class="maw" d="M118 185l11-15 11 15 11-15 11 15 11-15 11 15Z" fill="#fff"/></g>
        <g class="jaw up"><image href="${LM}" width="248" height="238" clip-path="url(#${u}up)"/><path class="maw" d="M112 183l11 16 11-16 11 16 11-16 11 16 11-16 11 16 10-16Z" fill="#fff"/>${eyes(88, 130, 78, 17)}</g>
      </g></g>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<circle class="crumb" cx="128" cy="150" r="${3 + (i % 3)}" fill="${["#2a8cf0", "#8fd0ff", "#5fd08a"][i % 3]}" style="--x:${[34, 14, -8, 46, 24, 2][i]}px;--y:${[-46, -60, -40, -22, -34, -66][i]}px"/>`).join("")}
      <g class="kucur"><path d="M139 124q-14 5-17 25" fill="none" stroke="#5cc4ff" stroke-width="8" stroke-linecap="round"/><path class="alir" d="M139 124q-14 5-17 25" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 9"/></g>
      <g transform="translate(186 40)"><text class="kata" text-anchor="middle"></text></g>`),
    // Setiap mulut menutup = satu gigitan. Setelah habis, galon datang dan diminum, lalu toko berikutnya.
    start(el) {
      const shop = el.querySelector("[data-shop]"), bite = el.querySelector("[data-bite]"), eaten = [0, 0.27, 0.6, 1.1];
      const sc = el.querySelector(".scene"), kata = el.querySelector(".kata");
      let n = 0, lap = 0;
      const bilang = (i) => { kata.textContent = ahs.kata[lap % ahs.kata.length][i]; kata.classList.remove("in"); kata.getBoundingClientRect(); kata.classList.add("in"); };
      const datang = () => { const c = el.querySelector(".come"); c.classList.remove("in"); c.getBoundingClientRect(); c.classList.add("in"); };
      const put = () => { const x = eaten[n] * 330; shop.setAttribute("transform", `translate(${-x} 0)`); bite.setAttribute("transform", `translate(${n ? x : -60} 0)`); sc.classList.toggle("empty", n === 3); };
      put();
      el.querySelector(".jaw.up").addEventListener("animationiteration", () => {
        if (sc.classList.contains("minum")) return;
        n++;
        if (n < 4) { put(); bilang(n - 1); return; }
        sc.classList.add("minum");
        setTimeout(() => bilang(3), 900);
        setTimeout(() => { sc.classList.remove("minum"); bilang(4); lap++; n = 0; put(); datang(); }, 3000);
      });
    },
    set() {},
  };

  // LM: tokoh juara dengan piala, dikerubungi toko yang belum jual LM. Isi piala mengikuti persentase.
  const store = (cls, x, wall, awn) => `<g transform="translate(${x} 120)"><g class="${cls}"><path d="M8 18h54v50H8z" fill="${wall}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${3 + i * 16} 6h16v13a8 8 0 0 1-16 0Z" fill="${i % 2 ? "#fff" : awn}"/>`).join("")}${eyes(26, 45, 37, 7)}<path d="M26 51h20q-1 13-10 13t-10-13Z" fill="#7a0f1d"/><path d="M30 60q6-5 12 0-3 4-6 4t-6-4Z" fill="#f2637a"/></g></g>`;
  const lm = {
    label: "Le Minerale sang juara. Ketuk untuk lelucon berikutnya",
    lines: [["kiri", "Kapan tokoku dikirimi Le Minerale?"], ["tengah", "Sabar, Bang. Juara juga antre."], ["kanan", "Kulkasku kosong, hatiku juga."], ["tengah", "Aku datang bawa kesegaran… dan nota."],
      ["kiri", "Pembeli nanyain kamu terus, nih."], ["tengah", "Ada manis-manisnya, kan?"], ["kanan", "Aku belum jual LM. Jangan bilang siapa-siapa."], ["tengah", "Ssst… petugasnya sudah di depan pintu."]],
    win: ["kiri", "Akhirnya tokoku ikut juara!"],
    html: (u) => svg("s-juara", `<ellipse cx="130" cy="187" rx="112" ry="6" fill="#000" opacity=".18"/>
      ${store("cheer", 2, "#ffb020", "#e5383b")}${store("cheer late", 190, "#5fd08a", "#0b7a4b")}
      <g class="hero-lm"><path class="cape" d="M104 108Q78 150 62 182q26-9 40 1 14-9 28 0 14-9 28 0 14-10 38-1-14-34-40-74Z" fill="#e5383b" stroke="#a4161a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M86 140q-20 4-18 22 6 6 16 2" fill="none" stroke="#0a2540" stroke-width="6" stroke-linecap="round"/>
        <g class="lift"><path d="M172 140q26-4 34-38" fill="none" stroke="#0a2540" stroke-width="6" stroke-linecap="round"/>
          <path d="M188 54q-15 0-13 11 2 13 18 13M228 54q15 0 13 11-2 13-18 13" fill="none" stroke="#f0a800" stroke-width="5"/>
          <clipPath id="${u}c"><path d="M186 46h44q0 40-22 42-22-2-22-42Z"/></clipPath><path d="M186 46h44q0 40-22 42-22-2-22-42Z" fill="#ffe9a3"/><g clip-path="url(#${u}c)"><path data-fill d="M180 0h56v60h-56z" fill="#ffb700"/></g>
          <path d="M186 46h44q0 40-22 42-22-2-22-42Z" fill="none" stroke="#b87900" stroke-width="3" stroke-linejoin="round"/><path d="M204 88h8v8h8v7h-24v-7h8Z" fill="#f0a800" stroke="#b87900" stroke-width="2" stroke-linejoin="round"/>
          <path class="twinkle" d="M197 50l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#fff"/></g>
        <image href="${LM}" x="66" y="60" width="130" height="125"/>${eyes(112, 134, 101, 9)}
        <g class="shades"><path d="M99 93h48l-2 11q-2 7-10 7-9 0-10-8h-4q-1 8-10 8-8 0-10-7Z" fill="#0a2540"/><path d="M105 97l6 0-4 8ZM129 97l6 0-4 8Z" fill="#fff" opacity=".6"/></g></g>
      ${Array.from({ length: 12 }, (_, i) => `<rect class="conf" x="${8 + ((i * 47) % 244)}" y="-14" width="7" height="11" rx="2" fill="${["#ffd43b", "#ff6b6b", "#63e6be", "#fff"][i % 4]}" style="animation-delay:${-i * 0.13}s"/>`).join("")}`),
    set(el, k) { el.querySelector("[data-fill]").setAttribute("transform", `translate(0 ${88 - 42 * k})`); },
  };

  // Kaleng Collagena digambar, logonya dari materi merek; Tujuh Kurma memakai foto kalengnya.
  const COL = `<path d="M5 4h42l2 8 3 5v86l-4 5H4l-4-5V17l3-5Z" fill="#fff"/><path d="M42 12h7l3 5v86l-4 5h-6Z" fill="#c9d6e6"/><path d="M5 17h5v86H5z" fill="#eaf1f8"/><path d="M5 1q21-4 42 0l1 8H4ZM1 103h50l-3 6q-22 4-44 0Z" fill="#aab6c4"/>
    <image href="img/collagena.webp" x="3" y="22" width="46" height="46"/><path d="M11 78h30M15 85h22" stroke="#0b4a9c" stroke-width="3" stroke-linecap="round"/>`;
  const KUR = '<image href="img/tujuh-kurma.webp" width="50" height="112"/>';
  const can = (cls, x, body) => `<g transform="translate(${x} 76)"><g class="${cls}"><path d="M4 92q-14-4-12-18M48 92q14-4 12-18" fill="none" stroke="#3b1f0c" stroke-width="4" stroke-linecap="round"/>${body}</g></g>`;

  // Beruang: lesu, diapit Collagena dan Tujuh Kurma yang menggodanya. Makin banyak outlet didatangi, makin berat kelopak matanya.
  const F = "#8a5a33", D = "#6d4425", C = "#e8c79a";
  const beruang = {
    label: "Beruang lesu diapit Collagena dan Tujuh Kurma. Ketuk untuk lelucon berikutnya",
    // [siapa, kalimat]: kiri = Collagena, tengah = beruang, kanan = Tujuh Kurma
    lines: [["tengah", "Lemes… belum minum susu kurma."], ["kanan", "Kami bertujuh, kamu sendirian. Yakin, Bang?"], ["kiri", "Aku glowing, kamu growling."], ["tengah", "Aku hibernasi dulu ya. Jangan dibangunin."],
      ["kanan", "Madu boleh manis, tapi kurma lebih akrab."], ["kiri", "Mata panda? Kamu kan beruang, Bang."], ["tengah", "Rak kulkasku kok makin sempit, ya?"], ["kanan", "Geser dikit, Bang. Kami mau masuk kulkas."]],
    win: ["tengah", "Yah… satu toko lagi pindah hati."],
    html: (u) => svg("s-lesu", `${can("tease l", 6, COL)}${can("tease r", 204, KUR)}<g transform="translate(37 44) scale(.76)"><ellipse cx="124" cy="178" rx="92" ry="9" fill="#000" opacity=".16"/>
            <g class="breath"><path d="M70 176q-12-78 54-82 66 4 54 82Z" fill="${F}"/><path d="M94 176q-6-50 30-54 36 4 30 54Z" fill="${C}"/></g>
      <path d="M78 122q-26 18-24 48 12 10 20-2 0-20 16-34Z" fill="${D}"/><path d="M170 122q26 18 24 48-12 10-20-2 0-20-16-34Z" fill="${D}"/>
      ${[84, 164].map((x) => `<g><ellipse cx="${x}" cy="172" rx="22" ry="15" fill="${F}"/><ellipse cx="${x}" cy="174" rx="11" ry="8" fill="${C}"/></g>`).join("")}
      <g class="droop"><circle cx="84" cy="36" r="16" fill="${F}"/><circle cx="84" cy="36" r="8" fill="${C}"/><circle cx="164" cy="36" r="16" fill="${F}"/><circle cx="164" cy="36" r="8" fill="${C}"/>
        <path d="M66 74q0-52 58-52t58 52-58 48-58-48Z" fill="${F}"/><ellipse cx="124" cy="92" rx="30" ry="22" fill="${C}"/><ellipse cx="124" cy="82" rx="10" ry="7" fill="#3b1f0c"/>
        <path class="sad" d="M110 104q14-11 28 0" fill="none" stroke="#3b1f0c" stroke-width="4" stroke-linecap="round"/><ellipse class="oh" cx="124" cy="102" rx="6" ry="8" fill="#3b1f0c"/>
        ${[98, 150].map((x, i) => `<clipPath id="${u}e${i}"><circle cx="${x}" cy="66" r="12"/></clipPath><circle cx="${x}" cy="66" r="12" fill="#fff"/><circle cx="${x}" cy="70" r="6" fill="#3b1f0c"/><g clip-path="url(#${u}e${i})"><path class="lid" data-lid d="M${x - 14} 40h28v27q-14 5-28 0Z" fill="${D}"/></g>
          <path d="M${x - 11} 82q11 6 22 0" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/><path class="brow" d="${i ? "M140 44l20 8" : "M108 44l-20 8"}" stroke="#3b1f0c" stroke-width="4" stroke-linecap="round"/>`).join("")}
        <path class="sweat" d="M176 40q10 14 0 18-10-4 0-18Z" fill="#7cc8f5"/></g>
      ${[[184, 46, 15], [202, 28, 20], [224, 8, 26]].map(([x, y, s], i) => `<text class="zz" x="${x}" y="${y}" font-size="${s}" style="animation-delay:${i * 0.5}s">z</text>`).join("")}
      <text class="hey" x="206" y="44" font-size="44">!</text></g>`),
    set(el, k) { el.querySelectorAll("[data-lid]").forEach((l) => l.setAttribute("transform", `translate(0 ${Math.round(k * 9)})`)); },
  };
  return { ahs, lm, beruang, galon, setGalon };
})();
