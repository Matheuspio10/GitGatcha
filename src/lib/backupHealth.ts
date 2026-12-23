/**
 * Is there a recent database backup? Backups are made by a GitHub workflow
 * (.github/workflows/backup.yml), which warns when a run fails. It can't warn
 * when it doesn't run at all, and GitHub turns scheduled workflows off after 60
 * days without commits. So the daily cron asks from outside. Server only.
 */
import { sendAlert } from './alertService';

const ARTIFACTS_URL = 'https://api.github.com/repos/Matheuspio10/GitGatcha/actions/artifacts?per_page=30';
/** The workflow starts up to 11 hours late and skips a day now and then (gaps of up to 32 hours): two days is not normal. */
export const BACKUP_MAX_AGE_HOURS = 48;

export interface BackupArtifact {
  name: string;
  size_in_bytes: number;
  created_at: string;
  expired: boolean;
}

export type BackupHealth =
  | { state: 'ok' | 'late'; ageHours: number }
  /** No backup is left to restore. */
  | { state: 'missing' }
  /** GitHub didn't answer: nothing is known, so nobody is warned. */
  | { state: 'unknown' };

export function backupHealth(artifacts: readonly BackupArtifact[], now: number): BackupHealth {
  const dates = artifacts
    .filter(a => a.name.startsWith('gitgacha-') && a.name.endsWith('.age') && !a.expired && a.size_in_bytes > 0)
    .map(a => Date.parse(a.created_at)).filter(Number.isFinite);
  if (dates.length === 0) return { state: 'missing' };
  const ageHours = Math.floor((now - Math.max(...dates)) / 3_600_000);
  return { state: ageHours > BACKUP_MAX_AGE_HOURS ? 'late' : 'ok', ageHours };
}

export function backupAlert(health: BackupHealth): string | null {
  const todo = 'Abra Actions > Database backup no GitHub, reative se estiver desligado e rode à mão. Guia: docs/backup.md';
  if (health.state === 'late') return `O último backup do banco tem ${health.ageHours} horas. O normal é até ${BACKUP_MAX_AGE_HOURS}. ${todo}`;
  if (health.state === 'missing') return `Não há nenhum backup do banco guardado. ${todo}`;
  return null;
}

/** Looks at the last backup and warns the owner when it is old. Never throws. */
export async function checkBackup(now = Date.now()): Promise<BackupHealth> {
  let health: BackupHealth;
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(ARTIFACTS_URL, {
      headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    health = backupHealth(((await res.json()) as { artifacts: BackupArtifact[] }).artifacts, now);
  } catch (err) {
    console.error('[Backup] could not check:', (err as Error).message);
    return { state: 'unknown' };
  }
  const text = backupAlert(health);
  if (text) await sendAlert(text);
  return health;
}
