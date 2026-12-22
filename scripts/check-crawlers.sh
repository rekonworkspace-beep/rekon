#!/usr/bin/env bash
# Requests the home page, the FAQ content and llms.txt with each crawler user agent and asserts
# a 200 response with the full text in the body. Usage: BASE_URL=https://www.rekonworkspace.in npm run crawlers
# Also run it against a deployment protected by a firewall or bot rule to confirm nothing blocks these agents.
set -u
BASE_URL="${BASE_URL:-http://127.0.0.1:3000}"
fail=0

declare -A UA=(
  [Googlebot]="Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
  [Bingbot]="Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)"
  [OAI-SearchBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot"
  [ChatGPT-User]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"
  [Claude-SearchBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-SearchBot/1.0)"
  [Claude-User]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0)"
  [PerplexityBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)"
  [Perplexity-User]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)"
  [DuckAssistBot]="DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)"
  [Applebot]="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)"
  [GPTBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.1; +https://openai.com/gptbot"
  [ClaudeBot]="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0)"
  [CCBot]="CCBot/2.0 (https://commoncrawl.org/faq/)"
)

# path | text that must be present in the body
checks=(
  "/|One team. One roof."
  "/|Is there a minimum team size?"
  "/|Rekon Workspace is built for teams of 50 seats and above"
  "/|per seat per month"
  "/office-space-hsr-layout|Rekon Workspace at a glance"
  "/pricing|What office space costs at Rekon Workspace"
  "/llms.txt|# Rekon Workspace"
)

for name in "${!UA[@]}"; do
  for c in "${checks[@]}"; do
    path="${c%%|*}"; needle="${c#*|}"
    body="$(mktemp)"
    code="$(curl -sS -o "$body" -w '%{http_code}' -A "${UA[$name]}" "$BASE_URL$path" || echo 000)"
    if [[ "$code" != "200" ]]; then
      echo "FAIL  $name  $path  HTTP $code"; fail=1
    elif ! grep -qF -- "$needle" "$body"; then
      echo "FAIL  $name  $path  200 but body lacks: $needle"; fail=1
    fi
    rm -f "$body"
  done
  echo "done  $name"
done

[[ $fail -eq 0 ]] && echo "PASS  every crawler user agent received 200 with the full text" || { echo "Crawler check failed"; exit 1; }
