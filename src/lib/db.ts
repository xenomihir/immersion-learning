/* ────────────────────────────────────────────────────────────
   Local, offline data store. Replaces the Supabase client.

   Everything lives as plain JSON under data/ on this drive:

     data/forces.json                 the Forces taxonomy
     data/mental-models.json          the ~100 fs.blog mental models
     data/cases/<track>/*.json        the case library, one file per batch
     data/user/responses.json         every attempt
     data/user/profile.json           the personalisation layer

   Library files are read-only at runtime and rebuilt by
   scripts/build-local-data.js. Only the two files under data/user/
   are ever written to.

   Server-only — these functions touch the filesystem and must never
   be imported into a 'use client' component.
   ──────────────────────────────────────────────────────────── */

import fs from 'node:fs';
import path from 'node:path';
import type { Track, MentalModelLevel } from './tracks';
import { TRACKS } from './tracks';

const DATA = path.join(process.cwd(), 'data');
const USER_DIR = path.join(DATA, 'user');

/* The single local learner. Kept as the original MVP uuid so nothing
   downstream has to care that auth never arrived. */
export const LOCAL_USER_ID = '00000000-0000-0000-0000-000000000001';

export type { Track, MentalModelLevel };

/* ── Types ──────────────────────────────────────────────────── */

export type Force = {
  id: string;
  key: string;
  name: string;
  category: string;
  description: string;
};

export type MentalModel = {
  key: string;
  name: string;
  category: string;
  categoryLabel: string;
  source: string | null;
  description: string;
};

export type CaseStudy = {
  id: string;
  track: 'case-studies';
  code: string;
  title: string;
  mode: string;
  domain_tags: string[];
  forces: string[];
  difficulty: number;
  obscurity: number;
  date: string;
  geography: string;
  setup: string;
  answer_causal_chain: string;
  answer_dominant_forces: string;
  answer_common_mistake: string;
  answer_nonobvious_force: string;
  answer_probability_note: string;
  status: string;
};

export type MentalModelCase = {
  id: string;
  track: 'mental-models';
  code: string;
  title: string;
  level: MentalModelLevel;
  /* 1 | 3 | 5 — lets the shared difficulty badge styling work unchanged */
  difficulty: number;
  domain: string;
  setting: string;
  readMinutes: number;
  /* the answer key: 1 model for easy, 2 for medium, 3 for hard */
  models: string[];
  /* exactly 10 model keys shown to the learner, answer keys included */
  options: string[];
  brief: string;
  answer: {
    summary: string;
    per_model: { key: string; why: string }[];
    common_mistake: string;
    transfer: string;
  };
  status: string;
};

export type LearningCase = CaseStudy | MentalModelCase;

export const isMentalModelCase = (c: LearningCase): c is MentalModelCase =>
  c.track === 'mental-models';

export type LearnerResponse = {
  id: string;
  user_id: string;
  case_id: string;
  track: Track;
  rationale: string;
  reasoning_score: number | null;
  ai_feedback: string | null;
  created_at: string;

  /* case-studies only */
  forces_identified?: string[];
  outcome_distribution?: Record<string, number>;
  brier_score?: number | null;
  force_recall?: number | null;
  missed_nonobvious_force?: boolean | null;

  /* mental-models only */
  models_selected?: string[];
  model_accuracy?: number | null;
  model_recall?: number | null;
  model_precision?: number | null;
};

export type Profile = {
  user_id: string;
  calibration_curve: Record<string, number> | null;
  force_blindspots: Record<string, number> | null;
  domain_strength: Record<string, number> | null;
  recurring_biases: string[];
  session_notes: string[];
  updated_at: string;
};

/* ── Reading ────────────────────────────────────────────────── */

function readJson<T>(file: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf-8')) as T;
  } catch {
    /* A missing or half-written file must not take the whole app down —
       an empty library reads as "nothing here yet", which is true. */
    return fallback;
  }
}

/* Deliberately uncached: the library is small (a few hundred KB) and
   re-reading means newly authored case files show up on refresh without
   restarting the dev server.
   ponytail: add an mtime-keyed cache only if page loads actually drag. */
function readCaseDir(track: Track): LearningCase[] {
  const dir = path.join(DATA, 'cases', track);
  let files: string[];
  try {
    files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
  } catch {
    return [];
  }
  return files.flatMap(f => readJson<LearningCase[]>(path.join(dir, f), []));
}

export function getForces(): Force[] {
  return readJson<Force[]>(path.join(DATA, 'forces.json'), [])
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getMentalModels(): MentalModel[] {
  return readJson<MentalModel[]>(path.join(DATA, 'mental-models.json'), []);
}

export function getMentalModelMap(): Record<string, MentalModel> {
  return Object.fromEntries(getMentalModels().map(m => [m.key, m]));
}

export function getCases(track?: Track): LearningCase[] {
  const tracks: Track[] = track ? [track] : TRACKS.map(t => t.key);
  return tracks.flatMap(readCaseDir);
}

export function getCaseStudies(): CaseStudy[] {
  return getCases('case-studies') as CaseStudy[];
}

export function getMentalModelCases(): MentalModelCase[] {
  return getCases('mental-models') as MentalModelCase[];
}

export function getCase(id: string): LearningCase | null {
  return getCases().find(c => c.id === id) ?? null;
}

/* ── Writing (data/user only) ───────────────────────────────── */

function writeJson(file: string, value: unknown): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  /* Write-then-rename so a crash mid-write can't leave a truncated file
     where the whole response history used to be. */
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
  fs.renameSync(tmp, file);
}

const RESPONSES_FILE = path.join(USER_DIR, 'responses.json');
const PROFILE_FILE = path.join(USER_DIR, 'profile.json');

export function getResponses(userId: string = LOCAL_USER_ID): LearnerResponse[] {
  return readJson<LearnerResponse[]>(RESPONSES_FILE, [])
    .filter(r => r.user_id === userId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export function getLatestResponse(caseId: string, userId: string = LOCAL_USER_ID): LearnerResponse | null {
  return getResponses(userId).find(r => r.case_id === caseId) ?? null;
}

export function saveResponse(
  input: Omit<LearnerResponse, 'id' | 'created_at'>
): LearnerResponse {
  const all = readJson<LearnerResponse[]>(RESPONSES_FILE, []);
  const record: LearnerResponse = {
    ...input,
    id: `r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    created_at: new Date().toISOString(),
  };
  /* ponytail: read-modify-write, no lock. One local learner in one
     browser — add file locking only if this ever grows a second writer. */
  writeJson(RESPONSES_FILE, [...all, record]);
  return record;
}

const emptyProfile = (userId: string): Profile => ({
  user_id: userId,
  calibration_curve: null,
  force_blindspots: null,
  domain_strength: null,
  recurring_biases: [],
  session_notes: [],
  updated_at: new Date().toISOString(),
});

export function getProfile(userId: string = LOCAL_USER_ID): Profile {
  const all = readJson<Profile[]>(PROFILE_FILE, []);
  return all.find(p => p.user_id === userId) ?? emptyProfile(userId);
}

export function saveProfile(profile: Partial<Profile> & { user_id: string }): Profile {
  const all = readJson<Profile[]>(PROFILE_FILE, []);
  const existing = all.find(p => p.user_id === profile.user_id) ?? emptyProfile(profile.user_id);
  const merged: Profile = { ...existing, ...profile, updated_at: new Date().toISOString() };
  writeJson(PROFILE_FILE, [...all.filter(p => p.user_id !== profile.user_id), merged]);
  return merged;
}
