#!/bin/zsh
# Render scripts/og-card.html to public/og-image.png (1200x630, drawn at 2x then scaled down, no alpha).
# After changing the card, bump OG_IMAGE_PATH's ?v in src/app/core/brand.ts and the og:/twitter:image
# URLs in src/index.html, so share previews refetch it.
set -e
ROOT=${0:A:h:h}
TMP=$(mktemp -d)
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
("$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --user-data-dir="$TMP/profile" \
  --window-size=1200,630 --force-device-scale-factor=2 --virtual-time-budget=4000 \
  --screenshot="$TMP/card.png" "file://$ROOT/scripts/og-card.html" >/dev/null 2>&1 &)
for i in $(seq 1 40); do [ -s "$TMP/card.png" ] && break; sleep 1; done
sleep 1; pkill -f "user-data-dir=$TMP/profile" || true
python3 -I -c "
import sys
from PIL import Image
Image.open(sys.argv[1]).convert('RGB').resize((1200, 630), Image.LANCZOS).save(sys.argv[2], optimize=True)
" "$TMP/card.png" "$ROOT/public/og-image.png"
rm -rf "$TMP"
echo "public/og-image.png written"
