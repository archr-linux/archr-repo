#!/usr/bin/env node
// Builds the store catalogue the ArcherOS launcher reads instead of asking
// the GitHub API itself: every answer its theme, module and boot screen stores need,
// keyed by the exact API URL the launcher builds, trimmed to the fields it
// reads. null means GitHub answered 404. An answer the launcher does not
// find here it asks GitHub for, as before.
//
//   GITHUB_TOKEN=... node store-index/build.mjs OUT.json
import { readFileSync, writeFileSync } from 'node:fs';

const API = 'https://api.github.com';
const STORES = [
  { topic: 'archr-launcher-theme', sorts: ['stars', 'updated'], trees: true },
  { topic: 'archr-launcher-module', sorts: ['stars'], trees: false },
  { topic: 'archr-boot-screen', sorts: ['stars', 'updated'], trees: false },
];
// Repositories taken out of the stores (offensive content, art without
// permission): "owner/repo", in lower case.
const BLOCKED = new Set(JSON.parse(readFileSync(new URL('./blocked.json', import.meta.url), 'utf8')));
const EXTRA_RELEASES = ['archr-linux/archr-modules']; // the reviewed list

const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error('GITHUB_TOKEN is not set');

async function api(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const reply = await fetch(url, {
      headers: {
        authorization: `Bearer ${token}`,
        accept: 'application/vnd.github+json',
        'user-agent': 'archr-store-index',
      },
    });
    if (reply.status === 404) return null;
    if (reply.ok) return reply.json();
    if (reply.status >= 500) continue;
    throw new Error(`${url}: ${reply.status}`);
  }
  throw new Error(`${url}: server errors`);
}

const ok = (s) => typeof s === 'string' && /^[A-Za-z0-9._-]{1,100}$/.test(s) && !s.startsWith('.');

const answers = {};
const releases = new Set(EXTRA_RELEASES);
const trees = new Map(); // owner/repo -> default branch

for (const store of STORES) {
  for (const sort of store.sorts) {
    const url = `${API}/search/repositories?q=topic:${store.topic}+archived:false&sort=${sort}&order=desc&per_page=30`;
    const json = await api(url);
    const allowed = (json?.items ?? []).filter((i) => !BLOCKED.has(`${i.owner.login}/${i.name}`.toLowerCase()));
    const items = allowed.map((i) => ({
      owner: { login: i.owner.login },
      name: i.name,
      stargazers_count: i.stargazers_count,
      default_branch: i.default_branch,
      pushed_at: i.pushed_at,
    }));
    answers[url] = { items };
    for (const i of items) {
      const full = `${i.owner.login}/${i.name}`;
      releases.add(full);
      if (store.trees) trees.set(full, i.default_branch);
    }
  }
}

for (const full of [...releases].sort()) {
  const url = `${API}/repos/${full}/releases/latest`;
  const r = await api(url);
  answers[url] = r && {
    tag_name: r.tag_name,
    published_at: r.published_at,
    assets: (r.assets ?? []).map((a) => ({ name: a.name, size: a.size, digest: a.digest ?? '' })),
  };
  if (trees.has(full)) {
    const reference = r?.tag_name ?? trees.get(full);
    if (!ok(reference)) continue;
    const turl = `${API}/repos/${full}/git/trees/${reference}?recursive=1`;
    const t = await api(turl);
    answers[turl] = t && {
      sha: t.sha,
      tree: (t.tree ?? []).map((e) => (e.type === 'blob'
        ? { path: e.path, type: e.type, size: e.size }
        : { path: e.path, type: e.type })),
    };
  }
}

const out = process.argv[2];
if (!out) throw new Error('usage: build.mjs OUT.json');
// Sorted keys: an unchanged catalogue is byte for byte the same file.
const sorted = Object.fromEntries(Object.keys(answers).sort().map((k) => [k, answers[k]]));
writeFileSync(out, `${JSON.stringify({ version: 1, answers: sorted })}\n`);
console.log(`${out}: ${Object.keys(sorted).length} answers`);
