#!/usr/bin/env bash
# Mobile Lighthouse for the three key pages. Run against a production build:
#   SITE_ENV=production npx next build && SITE_ENV=production npx next start -p 3103 &
#   BASE_URL=http://127.0.0.1:3103 npm run lighthouse
# Targets: performance 95+, accessibility, best practices and SEO 100. LCP under 2.5 s, CLS under 0.1.
set -u
BASE_URL="${BASE_URL:-http://127.0.0.1:3103}"
export CHROME_PATH="${CHROME_PATH:-$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome 2>/dev/null | head -1)}"
fail=0
for u in "" office-space-hsr-layout pricing; do
  out="$(mktemp --suffix=.json)"
  npx lighthouse "$BASE_URL/$u" --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo \
    --form-factor=mobile --output=json --output-path="$out" --quiet >/dev/null 2>&1
  node -e '
    const r=require(process.argv[1]); const s=k=>Math.round(r.categories[k].score*100);
    const lcp=r.audits["largest-contentful-paint"].numericValue/1000, cls=r.audits["cumulative-layout-shift"].numericValue;
    const ok=s("performance")>=95&&s("accessibility")===100&&s("best-practices")===100&&s("seo")===100&&lcp<2.5&&cls<0.1;
    console.log((ok?"PASS":"FAIL"),process.argv[2].padEnd(26),"perf",s("performance"),"a11y",s("accessibility"),"bp",s("best-practices"),"seo",s("seo"),"LCP",lcp.toFixed(2)+"s","CLS",cls.toFixed(3));
    process.exit(ok?0:1)' "$out" "/$u" || fail=1
done
exit $fail
