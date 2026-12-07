// Current portfolio, shown on /invest/. One block per account (A-shares, US, crypto).
// Each weight is a percentage of THAT account's own capital; whatever is left is cash.
// Weights may add up to more than 100: the part above 100 is bought on margin.
// No share counts or amounts are published.
import { T, type Bi } from './profile';

export type Position = {
  name: string;          // 中际旭创
  code: string;          // 300308.SZ / QS
  weight: number;        // % of this account
  note?: Bi | string;    // optional short tag, e.g. the theme
};
export type Account = { id: string; name: Bi; positions: Position[] };

export const holdings = {
  asOf: '2026-12-07',    // date of the snapshot
  accounts: [
    { id: 'a', name: T('China A-shares', 'A 股'), positions: [
      { name: '爱美客', code: '300896.SZ', note: T('Aesthetic medicine', '医美'), weight: 52 },
      { name: '中际旭创', code: '300308.SZ', note: T('Optical modules', '光模块'), weight: 15 },
      { name: '新易盛', code: '300502.SZ', note: T('Optical modules', '光模块'), weight: 15 },
      { name: '片仔癀', code: '600436.SH', note: T('Chinese medicine', '中药'), weight: 10 },
      { name: '舍得酒业', code: '600702.SH', note: T('Baijiu', '白酒'), weight: 10 },
    ] },
    { id: 'us', name: T('US stocks', '美股'), positions: [
      { name: 'QuantumScape', code: 'QS', weight: 80, note: T('Solid-state batteries', '固态电池') },
    ] },
    { id: 'crypto', name: T('Crypto', '加密货币'), positions: [] },
  ] as Account[],
};
