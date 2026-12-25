#!/usr/bin/env bash
# 新建文章，pubDate 取当前时间。
#   scripts/new.sh                    → 询问 slug 和标题
#   scripts/new.sh <slug>             → 只询问标题
#   scripts/new.sh <slug> -t 标题     → 不询问
set -euo pipefail
cd "$(dirname "$0")/.."

usage() { echo '用法：scripts/new.sh [<slug> [-t 标题]]' >&2; exit 1; }

# Set $slug, keeping only characters that survive into the URL (Astro drops the rest anyway).
set_slug() {
	slug=$(printf '%s' "$1" | LC_ALL=C tr -cd 'A-Za-z0-9_-')
	[ -n "$slug" ] || { echo 'slug 至少要有一个字母、数字、- 或 _' >&2; return 1; }
	[ "$slug" = "$1" ] || echo "slug 里只能用字母、数字、- 和 _，已改成：$slug" >&2
	[ ! -e "src/content/blog/$slug" ] || { echo "已存在：src/content/blog/$slug" >&2; return 1; }
}

case $# in
	0)
		while :; do
			read -r -e -p 'slug（必填，也是网址）: ' input
			set_slug "$input" && break
		done
		;;
	1 | 3)
		[[ $1 != -* && ${2:--t} == -t ]] || usage
		set_slug "$1"
		;;
	*) usage ;;
esac

title=${3:-}
default=$(printf '%s' "$slug" | tr '_-' '  ')
[ $# -eq 3 ] || read -r -e -p "标题 [$default]: " title
title=${title:-$default}

# Escape for a double-quoted YAML string.
title=${title//\\/\\\\}
title=${title//\"/\\\"}

tz=$(date +%z)
file="src/content/blog/$slug/index.md"
mkdir -p "$(dirname "$file")"
cat > "$file" <<EOF
---
title: "$title"
pubDate: "$(date +%Y-%m-%dT%H:%M:%S)${tz:0:3}:${tz:3:2}"
---

EOF
echo "已创建：$file"
