// Pixel art for the whole site, drawn from character grids so it stays sharp at any size and is easy to edit.
// It carries the hero's pixel Houston down the page. '.' is empty; other letters are looked up in the palette.

const BASE = { o: '#0a1330', w: '#ffffff', y: '#ffd35c' }

export function PixelArt({ rows, colors, className = '', title }) {
  const w = Math.max(...rows.map((r) => r.length))
  const pal = { ...BASE, ...colors }
  const rects = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const ch = row[x]
      let n = 1
      while (row[x + n] === ch) n++
      if (pal[ch]) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={n} height={1} fill={pal[ch]} />)
      x += n
    }
  })
  return (
    <svg className={`pixel-art ${className}`} viewBox={`0 0 ${w} ${rows.length}`} shapeRendering="crispEdges" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {rects}
    </svg>
  )
}

// One drawing per challenge. '#' main colour, '+' lighter tint, 's' darker shade.
const ART = {
  drone: [
    '+++++++++.......+++++++++',
    '....w...............w....',
    '....##....#####....##....',
    '....#################....',
    '..........#www#..........',
    '..........#wow#..........',
    '.........s#####s.........',
    '........ss..w..ss........',
    '............w............',
    '............w............',
    '............w............',
    '............w............',
    '............w............',
    '............w............',
    '............w............',
    '...........www...........',
    '...........w.w...........',
    '........#########........',
    '........#+++y+++#........',
    '........####y####........',
    '........####y####........',
    '........sssssssss........',
  ],
  laptop: [
    '...##############...',
    '...#oooooooooooo#...',
    '...#oyyyooowwwwo#...',
    '...#oyyyoooooooo#...',
    '...#oyyyooowwwoo#...',
    '...#oooooooooooo#...',
    '...#o++++++++++o#...',
    '...#o+oo+oooo++o#...',
    '...#oooooooooooo#...',
    '...##############...',
    '.++++++++++++++++++.',
    '++++++++####++++++++',
    'ssssssssssssssssssss',
  ],
  truck: [
    '#############.......',
    '#+++++++++++#.......',
    '#+++ww+ww+++######..',
    '#++wwwwwww++#wwww#..',
    '#++wwwwwww++#wwww##.',
    '#+++wwwww+++#wwww##.',
    '#++++www++++#######.',
    '#+++++w+++++#######y',
    '#+++++++++++########',
    'ssssssssssssssssssss',
    '..oooo.......oooo...',
    '..owwo.......owwo...',
    '..oooo.......oooo...',
  ],
  apple: [
    '.........ss.....',
    '........ss.+++..',
    '........s.+++...',
    '..####..s.####..',
    '.######s######s.',
    '##++##########ss',
    '#++###########ss',
    '#+############ss',
    '#+############ss',
    '##############ss',
    '.############ss.',
    '.###########sss.',
    '..#########sss..',
    '...####..#sss...',
  ],
  browser: [
    '####################',
    '#y#w#+##############',
    '####################',
    '#wwwwwwwwwwwwwwwwww#',
    '#wo+++++++++ow####w#',
    '#wo+++++++++ow####w#',
    '#wwwwwwwwwwwwwwwwww#',
    '#w++++++++www+++www#',
    '#wwwwwwwwwwwwwwwwww#',
    '#w+++++wwwwwwwyyyyw#',
    '#wwwwwwwwwwwwwyooyw#',
    '#w+++++++wwwwwyyyyw#',
    '#wwwwwwwwwwwwwwwwww#',
    'ssssssssssssssssssss',
  ],
  drop: [
    '.......##.......',
    '.......##.......',
    '......####......',
    '......####......',
    '.....######.....',
    '....########....',
    '....#+######....',
    '...#++#######...',
    '...#+########...',
    '...#+#######s...',
    '...##+#####ss...',
    '....#######s....',
    '.....####ss.....',
    '++++..####..++++',
    '..++++....++++..',
  ],
  skyline: [
    '.........s..............',
    '.........s..............',
    '........###.............',
    '........#y#......++.....',
    '........#y#.....++++....',
    '...++++.###.....+y++....',
    '...+yy+.#y#.sss.++y+....',
    '...++++.#y#.sys.+y++....',
    '##.+yy+.###.sss.++y+.###',
    '#y.++++.#y#.sys.+y++.#y#',
    '##.+yy+.#y#.sss.++++.###',
    '#y.++++.###.sys.+yy+.#y#',
    '##.+yy+.#y#.sss.++++.###',
    'oooooooooooooooooooooooo',
  ],
}

export function ChallengeArt({ name, color, className }) {
  if (!ART[name]) return null
  return <PixelArt rows={ART[name]} className={className} colors={{ '#': color, '+': `color-mix(in srgb, ${color} 45%, #fff)`, s: `color-mix(in srgb, ${color} 72%, #0a1330)` }} />
}

// 5×7 capitals, one string of 35 cells per letter.
const FONT = {
  A: '01110100011000111111100011000110001', B: '11110100011000111110100011000111110', C: '01110100011000010000100001000101110',
  D: '11110100011000110001100011000111110', E: '11111100001000011110100001000011111', F: '11111100001000011110100001000010000',
  G: '01110100011000010111100011000101110', H: '10001100011000111111100011000110001', I: '01110001000010000100001000010001110',
  J: '00111000100001000010000101001001100', K: '10001100101010011000101001001010001', L: '10000100001000010000100001000011111',
  M: '10001110111010110101100011000110001', N: '10001110011010110011100011000110001', O: '01110100011000110001100011000101110',
  P: '11110100011000111110100001000010000', Q: '01110100011000110001101011001001101', R: '11110100011000111110101001001010001',
  S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100', U: '10001100011000110001100011000101110',
  V: '10001100011000110001100010101000100', W: '10001100011000110101101011010101010', X: '10001100010101000100010101000110001',
  Y: '10001100010101000100001000010000100', Z: '11111000010001000100010001000011111',
}

/** Bitmap lettering. `gap` leaves a hairline between cells so it reads as lit windows. */
export function PixelText({ text, gap = 0.14, className = '' }) {
  const letters = [...text.toUpperCase()].filter((c) => FONT[c])
  return (
    <svg className={`pixel-text ${className}`} viewBox={`0 0 ${letters.length * 6 - 1} 7`} aria-hidden="true">
      {letters.map((c, i) =>
        [...FONT[c]].map((on, k) => on === '1' && <rect key={`${i}-${k}`} x={i * 6 + (k % 5) + gap / 2} y={Math.floor(k / 5) + gap / 2} width={1 - gap} height={1 - gap} style={{ '--k': (k * 7 + i * 11) % 13 }} />),
      )}
    </svg>
  )
}

// The same plot of land at four moments: drawn, framed, finished, lit. One scene per phase in How it works.
const W = 44, H = 20
function buildScene(stage) {
  const g = Array.from({ length: H }, () => Array(W).fill('.'))
  const put = (x, y, c) => g[y]?.[x] !== undefined && (g[y][x] = c)
  const box = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) put(i, j, c) }
  const ground = H - 2
  // neighbours, further back
  for (const [x, w, h] of [[0, 5, 6], [6, 4, 9], [34, 5, 8], [40, 4, 5]]) {
    box(x, ground - h, w, h, '-')
    if (stage === 3) for (let y = ground - h + 1; y < ground - 1; y += 2) for (let i = x + 1; i < x + w - 1; i += 2) put(i, y, 'y')
  }
  const x0 = 16, w = 13, top = 4
  if (stage === 0) {
    // chalk outline on the lot
    for (let x = x0; x < x0 + w; x++) if (x % 2 === 0) { put(x, top, '#'); put(x, ground - 7, '#') }
    for (let y = top; y < ground; y++) if (y % 2 === 0) { put(x0, y, '#'); put(x0 + w - 1, y, '#') }
    box(12, ground - 3, 1, 3, 's'); box(11, ground - 4, 3, 1, 's') // survey stake
    box(31, ground - 2, 1, 2, 's'); box(30, ground - 3, 3, 1, 's')
  }
  if (stage === 1) {
    for (let y = ground - 9; y < ground; y += 3) box(x0, y, w, 1, '#')
    for (let x = x0; x < x0 + w; x += 4) box(x, ground - 9, 1, 9, '#')
    box(x0 + 1, ground - 2, w - 2, 2, '+')
    // crane
    box(31, 2, 1, ground - 2, 's'); box(20, 2, 14, 1, 's'); box(33, 3, 2, 2, 'o'); box(22, 3, 1, 3, 's'); box(20, 6, 5, 1, '#')
  }
  if (stage >= 2) {
    box(x0, top, w, ground - top, '#'); box(x0 + w - 3, top, 3, ground - top, 's'); box(x0 + 2, top - 1, w - 4, 1, '#')
    for (let y = top + 2; y < ground - 2; y += 2) for (let x = x0 + 1; x < x0 + w - 1; x += 2) put(x, y, stage === 3 || (x * 3 + y * 5) % 7 < 2 ? 'y' : '+')
    box(x0 + 5, ground - 2, 2, 2, 'o')
  }
  if (stage === 3) {
    box(x0 + 6, 0, 1, 3, 's')
    for (const [x, y] of [[12, 3], [33, 4]]) { put(x, y, 'y'); put(x - 1, y, 'y'); put(x + 1, y, 'y'); put(x, y - 1, 'y'); put(x, y + 1, 'y') }
  }
  box(0, ground, W, 1, 'o')
  return g.map((r) => r.join(''))
}
const SCENES = [0, 1, 2, 3].map(buildScene)

export function BuildScene({ stage, color, className }) {
  return <PixelArt rows={SCENES[stage]} className={className} colors={{ '#': color, '+': `color-mix(in srgb, ${color} 40%, #fff)`, s: `color-mix(in srgb, ${color} 65%, #0a1330)`, '-': `color-mix(in srgb, ${color} 20%, #fff)` }} />
}
