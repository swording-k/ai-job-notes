#!/usr/bin/env bash
# iCloud Obsidian 真源 -> ai-job-notes 独立仓库（2026-12-23 拆仓后版本）
# 红线：03-实习经历不进仓库；site/、08-归档/、scripts/、.github/ 是仓库侧目录，rsync 不得删除。
set -euo pipefail

SRC="/Users/baojian/Library/Mobile Documents/iCloud~md~obsidian/Documents/AI-jod-notes/"
REPO_ROOT="/Users/baojian/Desktop/ai-job-notes"
DEST="${REPO_ROOT}/"

MODE="dry-run"
for arg in "$@"; do
  case "$arg" in
    --dry-run) MODE="dry-run" ;;
    --apply) MODE="apply" ;;
    --push) MODE="push" ;;
    *)
      echo "Usage: $0 [--dry-run | --apply | --push]" >&2
      exit 1
      ;;
  esac
done

if [[ ! -d "$SRC" ]]; then
  echo "ERROR: Source directory not found: $SRC" >&2
  exit 1
fi
if [[ ! -d "${REPO_ROOT}/.git" ]]; then
  echo "ERROR: $REPO_ROOT is not a git repo" >&2
  exit 1
fi

RSYNC_ARGS=(
  -av
  --delete
  --exclude='/03-实习经历/'
  --exclude='/05-实习经历/'
  --exclude='/site/'
  --exclude='/08-归档/'
  --exclude='/scripts/'
  --exclude='/.github/'
  --exclude='/.git/'
  --exclude='**/.git/'
  --exclude='/.obsidian/'
  --exclude='/.claude/'
  --exclude='/.claudian/'
  --exclude='/.workbuddy/'
  --exclude='.DS_Store'
  --exclude='/同步测试.txt'
  --exclude='/已迁移到iCloud.md'
  --exclude='*.textClipping'
)

if [[ "$MODE" == "dry-run" ]]; then
  RSYNC_ARGS+=(--dry-run --itemize-changes)
  echo "[DRY-RUN] Previewing sync: $SRC -> $DEST"
  rsync "${RSYNC_ARGS[@]}" "$SRC" "$DEST"
  exit 0
fi

echo "[SYNC] Syncing $SRC -> $DEST"
rsync "${RSYNC_ARGS[@]}" "$SRC" "$DEST"
# 实习目录永不进仓库：显式清理（不用 --delete-excluded，它会误删 site/ 等仓库侧目录）
rm -rf "${DEST}03-实习经历" "${DEST}05-实习经历"

if [[ -e "${DEST}03-实习经历" || -e "${DEST}05-实习经历" ]]; then
  echo "ERROR: Excluded internship directory still present in $DEST" >&2
  exit 1
fi
for keep in site 08-归档 scripts .github; do
  if [[ ! -e "${DEST}${keep}" ]]; then
    echo "ERROR: Repo-side directory $keep was deleted by sync. Aborting." >&2
    exit 1
  fi
done

if [[ "$MODE" == "apply" ]]; then
  echo "[APPLY] Sync complete (not committed or pushed)."
  git -C "$REPO_ROOT" status --short | sed -n '1,40p'
  exit 0
fi

# --push: 只提交笔记同步变更，不混入 site/归档/脚本/工作流的改动
PATHSPEC=(-- . ':!site' ':!08-归档' ':!scripts' ':!.github')
UNRELATED_STAGED="$(git -C "$REPO_ROOT" diff --cached --name-only -- site 08-归档 scripts .github)"
if [[ -n "$UNRELATED_STAGED" ]]; then
  echo "ERROR: site/08-归档/scripts/.github 有已暂存改动，拒绝混入同步提交:" >&2
  echo "$UNRELATED_STAGED" >&2
  exit 1
fi

git -C "$REPO_ROOT" add -A "${PATHSPEC[@]}"

if git -C "$REPO_ROOT" diff --cached --name-only | grep -qE '(^|/)(03-实习经历|05-实习经历)/'; then
  echo "ERROR: Staged files include excluded internship directory. Aborting." >&2
  exit 1
fi

if git -C "$REPO_ROOT" diff --cached --quiet; then
  echo "[PUSH] No note changes to commit."
  exit 0
fi

TS="$(date '+%Y-%m-%d %H:%M')"
git -C "$REPO_ROOT" commit -m "sync(ai-job-notes): sync from iCloud (${TS})"
git -C "$REPO_ROOT" push origin main
echo "[PUSH] Committed and pushed to origin/main. Actions 将自动重建公开站。"
