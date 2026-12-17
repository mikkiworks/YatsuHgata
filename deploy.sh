#!/bin/bash

set -e

HOST="sv17219.xserver.jp"
USER="xs821393"
PORT="10022"
KEY="$HOME/.ssh/xserver_deploy"

LOCAL_DIR="/Users/mikito/YatsuHigata"
REMOTE_DIR="yatsuhigata.com/public_html"

BACKUP_DIR="backups/yatsuhigata"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="yatsuhigata_${TIMESTAMP}.tar.gz"

cd "$LOCAL_DIR"

# 前回デプロイ時のコミットを記録し、コミット済みの変更も対象に含める
# （会社で編集→push、帰宅後に pull してからデプロイする運用に対応）
# 注意: .deployed-revision は .gitignore に入れておくこと（コミット対象にしない）
LAST_DEPLOYED_FILE="$LOCAL_DIR/.deployed-revision"

echo "=== Changed files ==="

# --untracked-files=all: 新規フォルダ内のファイルも個別に拾う
# rename は "old -> new" の new 側を対象にする
CHANGED_FILES=$(git status --porcelain --untracked-files=all | sed -e 's/^...//' -e 's/.* -> //')

if [ -f "$LAST_DEPLOYED_FILE" ]; then
  LAST_DEPLOYED=$(cat "$LAST_DEPLOYED_FILE")
  if git cat-file -e "$LAST_DEPLOYED^{commit}" 2>/dev/null; then
    COMMITTED_FILES=$(git diff --name-only "$LAST_DEPLOYED" HEAD)
    CHANGED_FILES=$(printf '%s\n%s\n' "$CHANGED_FILES" "$COMMITTED_FILES" | sed '/^$/d' | sort -u)
  else
    echo "Warning: .deployed-revision ($LAST_DEPLOYED) is not in this repo; committed changes are NOT included."
  fi
fi

if [ -z "$CHANGED_FILES" ]; then
  echo "No changed files."
  exit 0
fi

echo "$CHANGED_FILES"

echo "=== Backup start ==="

ssh -p "$PORT" \
  -i "$KEY" \
  "$USER@$HOST" \
  "mkdir -p '$BACKUP_DIR' && tar -czf '$BACKUP_DIR/$BACKUP_FILE' -C 'yatsuhigata.com' public_html"

echo "=== Backup completed: $BACKUP_FILE ==="

echo "=== Deploy start ==="

for FILE in $CHANGED_FILES
do
  # 公開不要ファイルは除外
  case "$FILE" in
    .git/*|.gitignore|.DS_Store|.deployed-revision|deploy.sh|jsconfig.json|.agents/*|.agent/*|.gemini/*|AGENTS.md|*/AGENTS.md)
      echo "Skip: $FILE"
      continue
      ;;
  esac

  # 削除されたファイルはひとまずスキップ
  if [ ! -f "$FILE" ]; then
    echo "Skip deleted/non-file: $FILE"
    continue
  fi

  REMOTE_PATH="$REMOTE_DIR/$FILE"
  REMOTE_PARENT=$(dirname "$REMOTE_PATH")

  echo "Upload: $FILE"

  ssh -p "$PORT" \
    -i "$KEY" \
    "$USER@$HOST" \
    "mkdir -p '$REMOTE_PARENT'"

  sftp -P "$PORT" \
    -i "$KEY" \
    "$USER@$HOST" <<EOF
put "$LOCAL_DIR/$FILE" "$REMOTE_PATH"
bye
EOF

done

git rev-parse HEAD > "$LAST_DEPLOYED_FILE"

echo "=== Deploy completed ==="