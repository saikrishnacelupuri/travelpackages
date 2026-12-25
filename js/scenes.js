// Flat poster illustrations, 300 x 400. Focal points sit mid-frame so wide crops still work.
const SCENES = {
  backwaters: `
    <rect width="300" height="400" fill="#f6c667"/><circle cx="196" cy="150" r="42" fill="#fff0c4"/>
    <path d="M0 176q50-30 96-8t100-10 104 6v60H0z" fill="#6fa287"/>
    <path d="M0 196q70-18 140-4t160-8v40H0z" fill="#2f6f5e"/>
    <rect y="214" width="300" height="186" fill="#1f7f86"/>
    <path d="M168 224h56M156 240h82M172 262h50M30 300h70M196 320h80M60 350h110" stroke="#f9d98d" stroke-width="4" stroke-linecap="round"/>
    <path d="M66 248q74 24 158 0l-14 26q-66 12-130 0z" fill="#3a2418"/>
    <path d="M88 250q2-40 34-42h42q34 2 38 42-56 12-114 0z" fill="#c4813d"/>
    <path d="M100 247v-12q4-14 16-16v30zM126 251v-33h16v34zM152 252v-34h14v33z" fill="#5b3420"/>
    <g fill="none" stroke="#143f3b" stroke-width="7"><path d="M34 400q-6-140 20-262M272 400q8-100-14-212"/></g>
    <g fill="#143f3b"><path d="M54 140q-40-34-62 6 34-18 62-6zM54 140q-26-48-58-34 34 6 58 34zM54 140q6-52 46-48-30 14-46 48zM54 140q44-26 60 14-28-20-60-14zM54 140q30 8 28 44-10-28-28-44zM54 140q-32 10-32 42 12-26 32-42z"/><path d="M258 190q-38-30-56 6 30-16 56-6zM258 190q-20-44-50-34 30 8 50 34zM258 190q10-46 44-42-28 14-44 42zM258 190q34-20 50 14-24-18-50-14zM258 190q-24 12-24 40 8-24 24-40z"/></g>`,
  mountains: `
    <rect width="300" height="400" fill="#a9d3dc"/><circle cx="82" cy="104" r="26" fill="#fdf3dc"/>
    <path d="M0 220l60-74 44 48 62-110 60 92 34-38 40 50v60H0z" fill="#7a86ae"/>
    <path d="M166 84l28 43-16 12-12-12-14 16-10-14zM60 146l18 20-16 6-14-10zM260 138l16 20-14 2-14-8z" fill="#fff"/>
    <path d="M0 250l74-54 60 40 74-50 92 54v30H0z" fill="#a4694b"/>
    <path d="M0 260l90-28 70 22 60-18 80 20v20H0z" fill="#7b4837"/>
    <rect y="258" width="300" height="74" fill="#167a99"/><rect y="258" width="300" height="16" fill="#4fb3bf"/>
    <path d="M40 292h70M150 304h90M60 318h50" stroke="#8fd3d6" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 326q80-18 160-4t140-6v84H0z" fill="#dcb27a"/><path d="M0 362q100-20 300 2v36H0z" fill="#b98350"/>
    <path d="M214 330v-34h32v34z" fill="#fdf3dc"/><path d="M208 330h44v10h-44z" fill="#e9d9b6"/><path d="M216 296q14-26 28 0z" fill="#fdf3dc"/><path d="M227 280l3-22 3 22z" fill="#d49a2a"/>
    <path d="M230 260Q150 284 62 330" fill="none" stroke="#7b4837" stroke-width="1.5"/>
    <g><path d="M206 268l12-3-4 14z" fill="#c8402f"/><path d="M182 276l12-4-4 14z" fill="#f1b63a"/><path d="M158 285l12-4-4 14z" fill="#2f7d5b"/><path d="M134 295l12-5-4 14z" fill="#fff"/><path d="M110 305l12-5-4 14z" fill="#23629c"/><path d="M86 317l12-6-4 14z" fill="#c8402f"/></g>`,
  desert: `
    <rect width="300" height="400" fill="#ef8a5b"/><rect width="300" height="110" fill="#e36f50"/><circle cx="150" cy="142" r="58" fill="#fbd68a"/>
    <path d="M30 262v-64h18v-16h26v16h14v-40h30v-18q16-24 32 0v18h30v40h16v-22h24v22h22v64z" fill="#9c3f35"/>
    <path d="M54 182q7-16 14 0zM204 176h-8q10-20 24 0z" fill="#9c3f35"/>
    <path d="M100 262v-24q9-16 18 0v24zM140 262v-34q10-18 20 0v34zM184 262v-24q8-16 16 0v24zM128 176v-12q5-8 10 0v12zM52 220v-12q5-8 10 0v12zM222 222v-12q5-8 10 0v12z" fill="#5f2230"/>
    <path d="M0 254q80-24 160 0t140-8v154H0z" fill="#e8a552"/><path d="M0 300q90-44 170-10t130 0v110H0z" fill="#d18438"/><path d="M0 356q120-56 300-6v50H0z" fill="#a95b2b"/>
    <g fill="#4b1c28"><path id="c" d="M108 292q-1-12 8-14 4-12 10 0 10 0 12 6 6 0 8-12l8-1v5h-5q-1 16-10 17l1 23h-3l-3-21h-14l-3 21h-3z"/><use href="#c" x="52" y="4"/></g>`,
  beach: `
    <rect width="300" height="400" fill="#f9b9a0"/><rect width="300" height="90" fill="#f4967f"/><circle cx="116" cy="172" r="44" fill="#fff0cf"/>
    <rect y="194" width="300" height="100" fill="#167e8c"/><path d="M84 206h64M94 220h46M76 234h80M100 248h30" stroke="#fbd9b4" stroke-width="4" stroke-linecap="round"/>
    <path d="M300 160q-60 0-88 36h88z" fill="#2b5d55"/>
    <path d="M192 226h44l-8 12h-28z" fill="#5b2438"/><path d="M212 224v-46q24 20 22 44zM208 224v-36q-16 16-16 34z" fill="#fff6e4"/>
    <path d="M0 290q70-22 150 0t150-8v118H0z" fill="#d9f0e6"/><path d="M0 302q70-22 150 0t150-8v106H0z" fill="#f3cf8e"/>
    <path d="M168 372l-14-76" stroke="#5b2438" stroke-width="4"/><path d="M98 306q18-46 58-44t54 24z" fill="#d6402f"/><path d="M126 299q8-34 30-37 18 4 28 30z" fill="#fff6e4"/>
    <path d="M192 366l62-14 16 8-62 16z" fill="#167e8c"/>
    <path d="M30 400q10-150 40-270" stroke="#5b2438" stroke-width="8" fill="none"/>
    <path d="M70 132q-46-34-74 8 40-20 74-8zM70 132q-30-54-70-42 42 8 70 42zM70 132q4-58 52-54-36 16-52 54zM70 132q50-28 70 18-34-24-70-18zM70 132q36 10 34 54-12-34-34-54zM70 132q-34 14-32 50 10-32 32-50z" fill="#23473f"/>`,
  terraces: `
    <rect width="300" height="400" fill="#f7dfa4"/><circle cx="92" cy="122" r="30" fill="#ee8a4e"/>
    <path d="M40 220l96-104q14-8 28 0l110 104z" fill="#6b8fa0"/><path d="M0 214q80-30 150-6t150-10v50H0z" fill="#3e7f63"/>
    <g fill="#3b2230"><path d="M206 240v-20h28v20z"/><path d="M190 222q30-6 30-14 0 8 30 14zM195 208q25-5 25-12 0 7 25 12zM200 195q20-4 20-11 0 7 20 11zM205 183q15-4 15-10 0 6 15 10zM209 172q11-3 11-20 0 17 11 20z"/></g>
    <path d="M0 236q90-24 170 2t130-6v168H0z" fill="#8dbb4c"/><path d="M0 262q100-30 180 2t120-8v144H0z" fill="#5f9c45"/>
    <path d="M0 288q110-34 190 4t110-10v118H0z" fill="#a9cc5c"/><path d="M0 316q120-36 200 4t100-8v88H0z" fill="#4b8a44"/>
    <path d="M0 346q110-34 200 2t100-6v58H0z" fill="#86b54a"/><path d="M0 376q120-26 300 0v24H0z" fill="#2f6b40"/>
    <g fill="none" stroke="#e8f0b4" stroke-width="2.5"><path d="M0 262q100-30 180 2t120-8M0 316q120-36 200 4t100-8M0 288q110-34 190 4t110-10M0 346q110-34 200 2t100-6"/></g>
    <path d="M96 318v-22q0-6 6-6t6 6v22z" fill="#b5382c"/><path d="M88 291l14-13 14 13z" fill="#f7dfa4"/>`,
  skyline: `
    <rect width="300" height="400" fill="#2b3a67"/><rect y="120" width="300" height="80" fill="#5a4a7d"/><rect y="176" width="300" height="90" fill="#e2806a"/>
    <circle cx="86" cy="176" r="30" fill="#fbd68a"/>
    <path d="M0 266v-40h22v-20h24v30h18v-44h22v50h20v-30h20v54zM184 266v-60h20v24h16v-46l22-12v60h16v-34h20v26h22v42z" fill="#8c4a6b"/>
    <path d="M136 266v-60h6v-44h5v-46h4l3-62 3 62h4v46h5v44h6v60z" fill="#1b2347"/>
    <path d="M222 266q-4-54 24-82 4 50-2 82z" fill="#1b2347"/><path d="M36 266v-46l12-12 12 12v46zM92 266v-58h18v58zM190 266v-40h18v40z" fill="#1b2347"/>
    <path d="M151 130v120M157 130v120M99 216v40M46 224v32M199 234v22" stroke="#fbd68a" stroke-width="1.5" stroke-dasharray="3 5"/>
    <rect y="264" width="300" height="136" fill="#1d5c7c"/>
    <path d="M140 280h30M128 294h54M144 340h26M58 284h50M210 288h50M40 352h60" stroke="#fbd68a" stroke-width="3" stroke-linecap="round"/>
    <path d="M84 312q70 22 142-6-10 30-26 32h-86q-22-4-30-26z" fill="#6b2d2a"/><path d="M150 316v-74" stroke="#1b2347" stroke-width="4"/><path d="M152 244q50 28 56 60-32 8-56 6z" fill="#fff0cf"/>`,
};

function sceneMarkup(pkg) {
  if (pkg.image) return `<img src="${esc(pkg.image)}" alt="${esc(pkg.title)}">`;
  return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENES[pkg.scene] || SCENES.beach}</svg>`;
}
