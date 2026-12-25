// The finishes a designer can choose from. Sizes are real, so joints and boards keep their scale.
export const FLOORS = {
  oak: { name: 'אלון טבעי', c: '#c39a69', r: .46, t: ['wood', { a: '#cda779', b: '#8c6238', vary: .42 }] },
  oakLight: { name: 'אלון מולבן', c: '#d8c4a4', r: .52, t: ['wood', { a: '#dccaae', b: '#a98d68', vary: .34, grain: .8 }] },
  oakSmoked: { name: 'אלון מעושן', c: '#6d4f38', r: .44, t: ['wood', { a: '#7b5b42', b: '#33231a', vary: .4 }] },
  walnut: { name: 'אגוז', c: '#6b442c', r: .4, t: ['wood', { a: '#7d5336', b: '#2f1a10', vary: .5, w: .16 }] },
  herring: { name: 'פישבון אלון', c: '#bf9566', r: .44, t: ['wood', { a: '#caa275', b: '#875c34', vary: .5 }, 'herring'] },
  herringDark: { name: 'פישבון כהה', c: '#5d4231', r: .42, t: ['wood', { a: '#6b4e3a', b: '#2a1c14', vary: .5 }, 'herring'] },
  herringTaupe: { name: 'פישבון אלון מעושן בהיר', c: '#a58b73', r: .5, t: ['wood', { a: '#ad947c', b: '#7c634e', vary: .34, grain: .62 }, 'herring'] },
  carrara: { name: 'שיש קררה', c: '#e6e5e2', r: .14, t: ['marble', { a: '#e9e8e5', b: '#8d9196', c: '#a9adb0' }, 1.2] },
  calacatta: { name: 'שיש קלקטה', c: '#efebe3', r: .13, t: ['marble', { a: '#f0ece5', b: '#a88f6c', c: '#8f8b86', vein: 1.1, f: .67 }, 1.2] },
  marquina: { name: 'שיש שחור', c: '#1f1f21', r: .12, t: ['marble', { a: '#1d1d1f', b: '#d9d5cd', c: '#77757a', vein: .8 }, 1.2] },
  limestone: { name: 'אבן גיר', c: '#cfc6b7', r: .34, t: ['marble', { a: '#cdc4b5', b: '#a89c8a', c: '#b7ac9b', vein: .55 }, .8] },
  travertine: { name: 'טרוורטין', c: '#d3bf9f', r: .36, t: ['travertine', { a: '#ddccb0', b: '#b99b75' }] },
  porcelain: { name: 'פורצלן אפור 60', c: '#b3b0aa', r: .3, t: ['concrete', { a: '#b4b1ab', vary: .55 }, 1.2, .6] },
  porcelainBig: { name: 'פורצלן בהיר 120', c: '#d9d5cd', r: .26, t: ['concrete', { a: '#d8d4cc', vary: .4 }, 2.4, 1.2] },
  micro: { name: 'מיקרוטופינג', c: '#a9a49b', r: .48, t: ['concrete', { a: '#aaa59c' }, 3] },
  concrete: { name: 'בטון מוחלק', c: '#8c8a86', r: .3, t: ['concrete', { a: '#8f8d89', vary: 1.4 }, 3] },
  terrazzo: { name: 'טרצו', c: '#d6d0c5', r: .2, t: ['terrazzo', { a: '#dcd7cd', chips: ['#8c8a84', '#b99a76', '#5e5f60', '#f3f0ea', '#a65f42', '#c8c2b6'] }] }
};
export const WALLS = { snow: ['לבן נקי', '#f4f3f0'], cream: ['שמנת', '#f1ece2'], sand: ['חול', '#e6ddd0'], greige: ['גריז׳', '#d2c8ba'], clay: ['חימר', '#c5a48b'], sage: ['מרווה', '#b5bba7'], olive: ['זית', '#84846a'], sky: ['תכלת מעושן', '#b9c4c9'], blue: ['כחול דיו', '#3a4857'], stone: ['אפור אבן', '#a9a6a0'], char: ['פחם', '#45454a'] };
export const WOODS = {
  oak: { name: 'אלון', c: '#c39a69', t: ['wood', { a: '#c8a071', b: '#89603a', vary: .3 }, 'veneer'] },
  ash: { name: 'מילה בהיר', c: '#ddcdb2', t: ['wood', { a: '#dfd0b6', b: '#b59b76', grain: .8 }, 'veneer'] },
  walnut: { name: 'אגוז', c: '#6b442c', t: ['wood', { a: '#76503a', b: '#2f1b11' }, 'veneer'] },
  wenge: { name: 'ונגה', c: '#33251d', t: ['wood', { a: '#42332a', b: '#130d0a', grain: .8 }, 'veneer'] },
  black: { name: 'אלון שחור', c: '#26241f', t: ['wood', { a: '#2c2a27', b: '#0f0e0d', grain: .7 }, 'veneer'] },
  white: { name: 'אפוקסי לבן', c: '#f0eeea', r: .34 }, greige: { name: 'אפוקסי גריז׳', c: '#c4b9aa', r: .36 }, sage: { name: 'אפוקסי מרווה', c: '#8f9a84', r: .38 }, navy: { name: 'אפוקסי כחול', c: '#2c3947', r: .36 }, graphite: { name: 'אפוקסי גרפיט', c: '#38393b', r: .36 }, olive: { name: 'אפוקסי זית', c: '#6f7054', r: .44 }, rose: { name: 'אפוקסי ורוד עתיק', c: '#a07670', r: .44 }, mocha: { name: 'אפוקסי מוקה', c: '#6d5646', r: .42 } };
export const METALS = { black: ['שחור מט', '#1d1d1f', .46, .5], brass: ['פליז', '#b98f4c', .28, 1], bronze: ['ברונזה', '#6b5139', .34, 1], nickel: ['ניקל מוברש', '#a9a7a2', .3, 1], chrome: ['כרום', '#d3d6d8', .08, 1] };
export const FABRICS = { boucle: ['בוקלה שמנת', '#e6ddcf', 'boucle'], linen: ['פשתן חול', '#cdbfa9', 'weave'], grey: ['אפור חם', '#9b958c', 'weave'], olive: ['זית', '#76785c', 'weave'], taupe: ['טאופ', '#7d6a59', 'weave'], camel: ['קאמל', '#b1835a', 'weave'], blue: ['כחול עמוק', '#3f4f60', 'weave'], char: ['פחם', '#46454a', 'weave'], rose: ['ורוד עתיק', '#b48781', 'weave'], steel: ['כחול אבן', '#717f8c', 'weave'], ecru: ['שמנת עמוק', '#d8cbb8', 'weave'] };
export const STONES = { carrara: { name: 'קררה', c: '#e6e5e2', t: ['marble', { a: '#eceae7', b: '#8f9397', c: '#a9adb0' }, 1.5, false] }, calacatta: { name: 'קלקטה', c: '#efebe3', t: ['marble', { a: '#f1ede6', b: '#a88f6c', c: '#8f8b86', f: .67 }, 1.5, false] }, marquina: { name: 'שחור', c: '#1f1f21', t: ['marble', { a: '#1d1d1f', b: '#d9d5cd', c: '#77757a', vein: .8 }, 1.5, false] }, travertine: { name: 'טרוורטין', c: '#d3bf9f', t: ['travertine', { a: '#ddccb0', b: '#b99b75' }, 1.6, .8] }, quartz: { name: 'קוורץ אפור', c: '#b7b3ac', t: ['concrete', { a: '#bab6af', vary: .4 }, 1.6] } };
export const WET = { slate: { name: 'אבן אפורה', c: '#77726a', t: ['marble', { a: '#7d776e', b: '#b9b0a2', c: '#5f5a53', vein: .5, f: .5 }, 1.2], w: ['marble', { a: '#7b756c', b: '#b9b0a2', c: '#625d56', vein: .6, f: .45 }, 2.4] }, stoneWarm: { name: 'אבן חמה', c: '#c4b39c', t: ['travertine', { a: '#c9b8a0', b: '#a48d71' }], w: ['travertine', { a: '#cdbda6', b: '#ab957a' }] }, sand: { name: 'פורצלן חול', c: '#cfc3b0', t: ['concrete', { a: '#d0c5b3', vary: .5 }, 1.2, .6], w: ['concrete', { a: '#d6ccbc', vary: .45 }, 1.2, .6] }, white: { name: 'לבן מבריק', c: '#efefec', t: ['concrete', { a: '#c9c6c0', vary: .5 }, 1.2, .6], w: ['tiles', { a: '#f0efec', grout: '#c9c7c2', wavy: 1 }, .2, .1, true] }, grey: { name: 'אפור בטון', c: '#9d9a94', t: ['concrete', { a: '#96938d' }, 1.2, .6], w: ['concrete', { a: '#a5a29c', vary: .8 }, 1.2, .6] }, green: { name: 'ירוק זליג׳', c: '#66786a', t: ['concrete', { a: '#c4bfb4', vary: .5 }, 1.2, .6], w: ['tiles', { a: '#6b7d6e', grout: '#4f5c52', wavy: 1, vary: .3 }, .2, .1, true] }, marble: { name: 'שיש', c: '#e6e5e2', t: ['marble', { a: '#e9e8e5', b: '#8d9196', c: '#a9adb0' }, 1.2], w: ['marble', { a: '#ecebe8', b: '#8d9196', c: '#a9adb0' }, 1.2] } };
// presets: a complete, matching set
// looks for a full render. arch: 'slats' wood ribs, 'classic' painted joinery, lit niches, wallpaper and mouldings
export const LOOKS = {
  nat: ['אגוז ושמנת', '#6b442c', '#e6ddcf', '#7a5a43'], rose: ['זית וורוד עתיק', '#6f7054', '#a07670', '#d9cdbf'], mocha: ['מוקה וקרמל', '#5a4538', '#b1835a', '#d6c6b2'], blue: ['כחול עמוק ופליז', '#2f3e4c', '#b98f4c', '#d6d3ca'] };
export const STYLES = {
  look_rose: { name: '', hidden: 1, floor: 'herringTaupe', wall: '#d3c6b8', wood: 'oak', cab: 'olive', metal: 'black', handle: 'brass', fabric: 'ecru', fabric2: 'rose', stone: 'calacatta', wet: 'stoneWarm', accent: '#96605c', door: 'white', arch: 'classic', paint: '#8a8a6c', paint2: '#a87a74', drape: '#a3a184', quilt: '#e2d6c6', knit: '#9fa088', rug: ['#cdb3a8', '#a98a80'], paper: { a: '#e4d9ca', b: '#b98b84', c: '#7f8063' } },
  look_mocha: { name: '', hidden: 1, floor: 'herringDark', wall: '#cfbfac', wood: 'walnut', cab: 'mocha', metal: 'black', handle: 'bronze', fabric: 'boucle', fabric2: 'camel', stone: 'travertine', wet: 'slate', accent: '#7a4a33', door: 'white', arch: 'slats', niche: 1, paint: '#54402f', drape: '#a98e70', quilt: '#ddcfbb', knit: '#a8805a', rug: ['#cbb89f', '#93795d'] },
  look_blue: { name: '', hidden: 1, floor: 'herring', wall: '#d2cfc6', wood: 'walnut', cab: 'navy', metal: 'black', handle: 'brass', fabric: 'ecru', fabric2: 'steel', stone: 'calacatta', wet: 'slate', accent: '#b8924f', door: 'white', arch: 'classic', paint: '#566a7b', paint2: '#566a7b', drape: '#7f90a0', quilt: '#dcdad2', knit: '#8a99a6', rug: ['#cfc9bc', '#7d8791'], paper: { a: '#dedace', b: '#8d9aa3', c: '#46586a' } },
  signature: { name: 'הדמיה מעוצבת', hidden: 1, floor: 'herringTaupe', wall: 'cream', wood: 'walnut', cab: 'greige', metal: 'black', handle: 'bronze', fabric: 'boucle', fabric2: 'taupe', stone: 'calacatta', wet: 'sand', accent: '#7a5a43', door: 'white' },
  spec: { name: 'לפי מפרט הנגרות', floor: 'limestone', wall: 'cream', wood: 'walnut', cab: 'wenge', metal: 'black', handle: 'brass', fabric: 'boucle', fabric2: 'grey', stone: 'carrara', wet: 'sand', accent: '#a9803f', door: 'black' },
  light: { name: 'טבעי ובהיר', floor: 'oak', wall: 'cream', wood: 'oak', cab: 'white', metal: 'black', handle: 'nickel', fabric: 'boucle', fabric2: 'olive', stone: 'calacatta', wet: 'sand', accent: '#a65f42', door: 'white' },
  dark: { name: 'יוקרה כהה', floor: 'herringDark', wall: 'greige', wood: 'walnut', cab: 'black', metal: 'black', handle: 'brass', fabric: 'boucle', fabric2: 'char', stone: 'marquina', wet: 'grey', accent: '#a9803f', door: 'black' },
  white: { name: 'מודרני לבן', floor: 'porcelainBig', wall: 'snow', wood: 'ash', cab: 'white', metal: 'black', handle: 'black', fabric: 'grey', fabric2: 'char', stone: 'carrara', wet: 'white', accent: '#3a4857', door: 'white' },
  japandi: { name: 'יפנדי', floor: 'oakLight', wall: 'cream', wood: 'ash', cab: 'greige', metal: 'black', handle: 'black', fabric: 'linen', fabric2: 'camel', stone: 'travertine', wet: 'sand', accent: '#6d2f22', door: 'white' },
  loft: { name: 'לופט תעשייתי', floor: 'concrete', wall: 'stone', wood: 'walnut', cab: 'graphite', metal: 'black', handle: 'bronze', fabric: 'camel', fabric2: 'char', stone: 'quartz', wet: 'grey', accent: '#8a3b22', door: 'black' }
};
