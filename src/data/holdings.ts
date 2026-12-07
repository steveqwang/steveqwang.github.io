// Current portfolio, shown on /invest/. Weights are percentages of the whole
// account (cash included); no share counts or amounts are published.
// Roles follow my position framework: core = long-term industry thesis,
// tactical = cycle / expectation trade, watch = small starter position.
import { T, type Bi } from './profile';

export type Role = 'core' | 'tactical' | 'watch';
export type Position = {
  name: string;          // 中际旭创
  code: string;          // 300308.SZ / NVDA
  market: 'A' | 'HK' | 'US';
  role: Role;
  weight: number;        // % of account
  thesis?: string;       // one line: why I hold it
  since?: string;        // YYYY-MM
};

export const roles: Record<Role, { t: Bi; color: string }> = {
  core: { t: T('Core', '核心仓'), color: '#b3261e' },
  tactical: { t: T('Tactical', '战术仓'), color: '#e0712c' },
  watch: { t: T('Watch', '观察仓'), color: '#d9a441' },
};

export const holdings = {
  asOf: '' as string,               // 'YYYY-MM-DD' of the snapshot; empty = not published yet
  positions: [] as Position[],
};
