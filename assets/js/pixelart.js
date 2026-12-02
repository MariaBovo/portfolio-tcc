/* =========================================================
   Pixel art ORIGINAL do site, gerada como SVG.
   Nada aqui vem da internet: cada arte é um mapa de pixels.

   Letras = cores da paleta (classes .px-* em styles.css):
     o = grafite (contorno)   e = borda
     w = creme   a = âmbar   c = ciano   r = vermelho   . = transparente
   (o avatar usa também uma paleta extra, descrita mais abaixo)
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Ícones 16×16 dos projetos ---------- */
  const SPRITES = {
    // Sentinela Verde: folha
    leaf: [
      "................",
      ".......oo.......",
      "......occo......",
      ".....occcco.....",
      "....occcccco....",
      "...occcwcccco...",
      "...occcwcccco...",
      "..occccwccccco..",
      "..occccwccccco..",
      "..occccwccccco..",
      "...occcwcccco...",
      "....occwccco....",
      ".....occwco.....",
      "......owwo......",
      ".......ww.......",
      ".......ww.......",
    ],
    // SmithAI: engrenagem
    gear: [
      "................",
      "......aaaa......",
      "..aa..aaaa..aa..",
      "..aaaaaaaaaaaa..",
      "...aaaaaaaaaa...",
      "..aaaaaaaaaaaa..",
      "aaaaaaooooaaaaaa",
      "aaaaaaooooaaaaaa",
      "aaaaaaooooaaaaaa",
      "aaaaaaooooaaaaaa",
      "..aaaaaaaaaaaa..",
      "...aaaaaaaaaa...",
      "..aaaaaaaaaaaa..",
      "..aa..aaaa..aa..",
      "......aaaa......",
      "................",
    ],
    // Pata: patinha
    paw: [
      "................",
      "....ww....ww....",
      "...wwww..wwww...",
      "...wwww..wwww...",
      "....ww....ww....",
      ".ww..........ww.",
      "wwww........wwww",
      "wwww..wwww..wwww",
      ".ww..wwwwww..ww.",
      "....wwwwwwww....",
      "...wwwwwwwwww...",
      "...wwwwwwwwww...",
      "...wwwwwwwwww...",
      "....wwwwwwww....",
      ".....ww..ww.....",
      "................",
    ],
    // Projeto Agro: broto no vaso
    sprout: [
      "................",
      "................",
      ".ccc........ccc.",
      "ccccc......ccccc",
      "cccccc....cccccc",
      ".cccccc..cccccc.",
      "...ccccwwcccc...",
      ".......ww.......",
      ".......ww.......",
      ".......ww.......",
      "..aaaaaaaaaaaa..",
      "...rrrrrrrrrr...",
      "...rrrrrrrrrr...",
      "....rrrrrrrr....",
      "....rrrrrrrr....",
      "................",
    ],

    /* ---------- Ícones 8×8 da faixa separadora ---------- */
    heart: [
      ".rr..rr.",
      "rrrrrrrr",
      "rrrrrrrr",
      "rrrrrrrr",
      ".rrrrrr.",
      "..rrrr..",
      "...rr...",
      "........",
    ],
    star: [
      "...aa...",
      "...aa...",
      "aaaaaaaa",
      ".aaaaaa.",
      "..aaaa..",
      ".aa..aa.",
      ".a....a.",
      "........",
    ],
    coin: [
      "..aaaa..",
      ".aawwaa.",
      "aaawaaaa",
      "aaawaaaa",
      "aaawaaaa",
      "aaawaaaa",
      ".aawwaa.",
      "..aaaa..",
    ],
    sprig: [
      "....cc..",
      "...cccc.",
      "..ccccc.",
      ".cccwcc.",
      ".ccwcc..",
      ".cwcc...",
      "w.......",
      "........",
    ],
    spark: [
      "...cc...",
      "...cc...",
      "...cc...",
      "cccccccc",
      "cccccccc",
      "...cc...",
      "...cc...",
      "...cc...",
    ],
    /* ---------- Ícones 8×8 de informação (hero e links) ---------- */
    // FATEC: capelo de formatura
    cap: [
      "...aa...",
      ".aaaaaa.",
      "aaaaaaaa",
      ".aaaaaa.",
      "..wwww.a",
      "..wwww.a",
      "...ww..a",
      "........",
    ],
    // IA: chip
    chip: [
      "..c..c..",
      ".eeeeee.",
      "cewwwwec",
      ".ew..we.",
      ".ew..we.",
      "cewwwwec",
      ".eeeeee.",
      "..c..c..",
    ],
    // aberta a novos desafios: bandeira
    flag: [
      ".w......",
      ".waaaa..",
      ".waaaaa.",
      ".waaaa..",
      ".w......",
      ".w......",
      ".w......",
      "www.....",
    ],
    // meu papel: pessoa
    person: [
      "...ww...",
      "..wwww..",
      "..wwww..",
      "...ww...",
      ".wwwwww.",
      "wwwwwwww",
      "wwwwwwww",
      "........",
    ],
    // repositório: pasta
    folder: [
      "........",
      "aaa.....",
      "aaaaaaaa",
      "a......a",
      "a......a",
      "a......a",
      "aaaaaaaa",
      "........",
    ],
    lock: [
      "........",
      "..aaaa..",
      ".a....a.",
      ".a....a.",
      "aaaaaaaa",
      "aaa..aaa",
      "aaaaaaaa",
      "........",
    ],
    camera: [
      "........",
      "..aaa...",
      "aaaaaaaa",
      "a..aa..a",
      "a.a..a.a",
      "a..aa..a",
      "aaaaaaaa",
      "........",
    ],
  };

  /* ---------- Avatar 48×48: garota de olhos verdes, cabelo castanho-claro e moletom ciano ----------
     Paleta extra só do avatar (classes .px-* em styles.css):
       h = cabelo castanho-claro   H = mecha clara   d = sombra do cabelo   x = contorno do cabelo
       k = pele   s = sombra da pele   S = contorno do rosto   p = bochecha rosada   M = boca
       g = olho verde   G = verde escuro (íris)   w = brilho do olho / cordões
       c = moletom ciano   T = sombra do moletom   V = contorno do moletom
     Camadas animadas: av-hair (balança 1px) e av-eyes-closed (piscar).
     Os mapas foram gerados a partir de formas simples (elipses, retângulos, contornos)
     e ajustados à mão. */
  const AV_SIZE = 48;
  const AV_BASE = [
    "................................................",
    "................................................",
    "................................................",
    ".....................xxxxxx.....................",
    "...................xxHhhhhHxx...................",
    ".................xxhhHhhhhHhhxx.................",
    "................xhhhhHhhhhHhhhhx................",
    "................xhhhhHhhhhHhhhhx................",
    "...............xhhhhhHhhhhHhhhhhx...............",
    "..............xhhhhhhhhhhhhhhhhhhx..............",
    "..............xhhHhhhhhkkkkkhhHhhx..............",
    "..............xhhHhhdddkkdddkhHhhx..............",
    "..............xhhHhdkkkkkkkkdhHhhx..............",
    "..............xhhHhoookkkkooohHhhx..............",
    "..............xhhHhdGwkkkkGwdhHhhhx.............",
    "..............xHhHhdgGkkkkgGdhHhhdx.............",
    "..............xHhHhdkkkkkkkkdhHhhdx.............",
    "..............xHhHhppkkkkkkpphHhhdx.............",
    "..............xHhHhdkkkkskkkdhHhhdx.............",
    "..............xHhHhdskkkkkkkdhHhhdx.............",
    "..............xHhHhdskkMMkkkdhHhhdx.............",
    "..............xHhHhdSskkkkkSdhHhhdx.............",
    "..............xHhHhxTSSkkSSTxhHhhdx.............",
    "..............xxxHhxTTsSSkTTxhHxxxx.............",
    "..............xccxhxVTkkkkTVxhxcccx.............",
    ".............VcccxhxTVkkkkVTxhxccccV............",
    "...........VVccxxHhxccVkkVccxdHxxcccVV..........",
    "..........VTcccxdHhxcccVVcccxdHHxcccccV.........",
    ".........VTTccTxdHhxcwcccccwxdHHxcTccccV........",
    ".........VTTccTxdHhxcwcccccwxdHHxcTccccV........",
    ".........VTTccTxdHhxcwcccccwxdHHxcTccccV........",
    ".........VTTccTxdHhxcwcccccwxdHHxcTccccV........",
    ".........VTTccTxdHhxcwcccccwxdHHxcTccccV........",
    ".........VTTccTcdHhccacccccahdHHccTccccV........",
    ".........VTTccTcdHhccccccccccdHHccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VTTccTcccccTTTTTTTTccccccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VTTccTcccTcccccccccccTcccTccccV........",
    ".........VTTccTcccTcccccccccccTcccTccccV........",
    ".........VTTccTcccTcccccccccccTcccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VTTccTcccccccccccccccccccTccccV........",
    ".........VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV........",
  ];
  // [classe da camada, x, y, linhas]
  const AV_LAYERS = [
    ["av-hair", 15, 33, [
      "xdHhx........hdHHx",
      "xdHhx........xdHHx",
      "xdHhx........xdHHx",
      "xdHhx........xdHHx",
      "xxxxx........xxxxx",
    ]],
    ["av-eyes-closed", 19, 13, [
      "kkk....kkk",
      "kkk....kkk",
      "ooo....ooo",
    ]],
  ];

  /* ---------- Gerador de SVG ---------- */
  const open = (w, h, label, cls) =>
    `<svg class="pixel ${cls || ""}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" shape-rendering="crispEdges" ` +
    (label ? `role="img" aria-label="${label}">` : 'aria-hidden="true" focusable="false">');

  // junta pixels vizinhos da mesma cor em retângulos (menos elementos no SVG)
  const fromRows = (rows, ox = 0, oy = 0) => {
    let out = "";
    rows.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        let end = x + 1;
        while (end < row.length && row[end] === ch) end++;
        if (ch !== ".") out += `<rect class="px-${ch}" x="${x + ox}" y="${y + oy}" width="${end - x}" height="1"/>`;
        x = end;
      }
    });
    return out;
  };

  window.PIXEL = {
    /** ícone pelo nome; `label` já escapado (ou vazio = decorativo) */
    sprite(name, label = "", cls = "") {
      const rows = SPRITES[name];
      if (!rows) return "";
      return open(rows[0].length, rows.length, label, cls) + fromRows(rows) + "</svg>";
    },
    /** avatar em camadas: cada <g class="av-..."> é animado pelo CSS */
    avatar(label = "", cls = "") {
      return (
        open(AV_SIZE, AV_SIZE, label, cls) +
        `<g class="av-base">${fromRows(AV_BASE)}</g>` +
        AV_LAYERS.map(([c, x, y, rows]) => `<g class="${c}">${fromRows(rows, x, y)}</g>`).join("") +
        "</svg>"
      );
    },
    // usado nos testes: confere se todos os mapas têm o tamanho certo
    _maps: { base: AV_BASE, layers: AV_LAYERS, sprites: SPRITES },
    dividerIcons: ["heart", "star", "coin", "sprig", "spark"],
  };
})();
