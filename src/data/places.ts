// Where the places named in src/content/travel/*.md sit on the travel map.
// Key = a name used in a trip's `places:` list. A place missing here is simply
// not drawn (the trip still appears in the list). Several names can share one
// pin (明洞 / 江南 / 东大门 are all Seoul). `country` is the ISO 3166 numeric
// code; those countries are shaded on the map.
export type Place = { pin: string; lon: number; lat: number; country: string };

const seoul = { pin: '首尔', lon: 126.98, lat: 37.57, country: '410' };
const hk = { pin: '香港', lon: 114.17, lat: 22.32, country: '156' };

export const places: Record<string, Place> = {
  香港: hk, 九龙: hk, 尖沙咀: hk, 中环: hk,
  澳门: { pin: '澳门', lon: 113.54, lat: 22.19, country: '156' },
  珠海: { pin: '珠海', lon: 113.58, lat: 22.27, country: '156' },
  东京: { pin: '东京', lon: 139.69, lat: 35.69, country: '392' },
  明洞: seoul, 江南: seoul, 东大门: seoul, 首尔: seoul,
  伊斯坦布尔: { pin: '伊斯坦布尔', lon: 28.98, lat: 41.01, country: '792' },
  卡帕多奇亚: { pin: '卡帕多奇亚', lon: 34.83, lat: 38.64, country: '792' },
  // Country-level places: the pin sits on the capital.
  荷兰: { pin: '荷兰', lon: 4.9, lat: 52.37, country: '528' },
  比利时: { pin: '比利时', lon: 4.35, lat: 50.85, country: '056' },
  法国: { pin: '法国', lon: 2.35, lat: 48.86, country: '250' },
  西班牙: { pin: '西班牙', lon: -3.7, lat: 40.42, country: '724' },
  葡萄牙: { pin: '葡萄牙', lon: -9.14, lat: 38.72, country: '620' },
  英国: { pin: '英国', lon: -0.13, lat: 51.51, country: '826' },
  瑞士: { pin: '瑞士', lon: 7.45, lat: 46.95, country: '756' },
  美国: { pin: '美国', lon: -98.5, lat: 39.5, country: '840' },
};

// Home, where the arcs start.
export const home = { pin: '北京', lon: 116.4, lat: 39.9 };
