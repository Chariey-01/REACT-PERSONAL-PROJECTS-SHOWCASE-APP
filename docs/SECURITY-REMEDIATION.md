# Security remediation plan

**Status: requires owner approval. Do not execute the history-purge steps in this document unless the repository owner explicitly approves them.**

This plan covers a credential that was committed to this repository. Treat that credential as **compromised**.

This document does **not** rewrite git history. History rewrite, force-push, and collaborator re-clone are owner-only follow-up actions.

## What happened

- A `.env` file containing `VITE_ADMIN_PASSWORD` was committed.
- The same value was also present as a client-side fallback in `src/components/AdminLogin.jsx`.
- Because the name starts with `VITE_`, Vite inlined the value into browser JavaScript. A client-side password check cannot keep that value secret.
- `.env` is no longer tracked on `recovery/2027-security`, and the admin screen no longer uses that credential. The value remains in git history.

The secret value is omitted from this document on purpose.

## Step 1 — Rotate first (required)

Do this **before** any optional history cleanup.

1. Treat the committed admin password as public.
2. If that password is reused anywhere else — another app, hosting panel, email account, password manager entry, CI secret, or shared team login — change it there immediately.
3. Revoke or replace any other credential that used the same value.
4. Do not put the replacement secret in this frontend app, in `.env` committed to git, or in any `VITE_` variable.

Rotation is the control that actually reduces risk. Removing the value from the current tree does not make the old value safe.

## Step 2 — Optional history purge (owner approval required)

History rewrite is optional. It does **not** replace rotation. Anyone who already cloned, forked, or downloaded the repo may still have the old value.

Pick **one** tool. Do not run both unless you know why.

### Option A: git filter-repo

Install: [https://github.com/newren/git-filter-repo](https://github.com/newren/git-filter-repo)

```bash
# Fresh mirror clone recommended by git-filter-repo
git clone --mirror <repository-url> repo-mirror.git
cd repo-mirror.git

# Remove the committed env file from every commit
git filter-repo --invert-paths --path .env

# Also remove the historical client fallback if it still contains the old credential.
# Review the file after rewrite; keep the current demo-only login that does not use the old secret.
git filter-repo --path src/components/AdminLogin.jsx --replace-text ../replacements.txt
```

Create `replacements.txt` locally. Do **not** commit it. Use a placeholder, not the live secret, in any shared notes:

```text
OLD_COMPROMISED_VALUE==>REMOVED_COMPROMISED_VALUE
```

Replace `OLD_COMPROMISED_VALUE` with the actual compromised string only in the local rewrite workspace.

### Option B: BFG Repo-Cleaner

Install: [https://rtyley.github.io/bfg-repo-cleaner/](https://rtyley.github.io/bfg-repo-cleaner/)

```bash
git clone --mirror <repository-url> repo-mirror.git

# Delete .env from history
bfg --delete-files .env repo-mirror.git

# Replace the historical password text. passwords.txt stays local and uncommitted.
bfg --replace-text passwords.txt repo-mirror.git

cd repo-mirror.git
git reflog expire --expire=now --all
git gc --prune=now --aggressive
```

`passwords.txt` should contain the compromised value, one per line, and must never be committed.

## Step 3 — Force-push implications (owner approval required)

A history rewrite changes commit SHAs. Publishing it requires a force-push of rewritten branches, for example:

```bash
git push --force --mirror
```

Implications:

- Every rewritten branch SHA changes, including `main`.
- Open pull requests based on old SHAs will break or show incorrect diffs.
- Branch protection that blocks force-push must be temporarily changed by the owner.
- This recovery task **must not** force-push, rewrite history, or push to `main`.

## Step 4 — Collaborator re-clone

After a successful owner-approved rewrite and force-push:

1. Every collaborator must stop using old clones.
2. Each person should re-clone the repository, or reset hard onto the rewritten branch and discard old local commits.
3. Old local branches, stashes, and worktrees can reintroduce the secret if they are pushed later.
4. CI caches keyed by old SHAs should be cleared.

## Step 5 — GitHub cache, forks, and residual copies

Even after a rewrite:

- GitHub may retain unreachable commits for a period of time. SHAs can remain accessible by direct URL until GitHub garbage-collects them.
- Pull request refs, Actions logs, and cached build artifacts may still contain the old file contents.
- Forks are independent copies. A rewrite of this repository does **not** rewrite forks. Fork owners must purge or delete their copies.
- Anyone who cloned before rotation/purge still has the old history.

If the repo is public or was public, assume the credential is permanently disclosed.

## What this recovery branch already did

These steps do **not** require a history rewrite:

- Stop tracking `.env`
- Ignore `.env` going forward
- Add `.env.example` with no secrets
- Replace the client-side secret check with a public demo-only gate
- Document that the admin gate is not real security

## Owner approval checklist

- [ ] Compromised credential rotated everywhere it was reused
- [ ] Owner decides whether history purge is worth the disruption
- [ ] Owner approves force-push and branch-protection changes, if purging
- [ ] Collaborators notified to re-clone
- [ ] Fork owners notified
- [ ] GitHub support requested if unreachable objects must be purged from GitHub storage
