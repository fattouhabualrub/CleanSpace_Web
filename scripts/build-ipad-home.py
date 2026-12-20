#!/usr/bin/env python3
"""
Draw the iPad's Home screen for the home page hero, in all 21 site languages,
dark and light.

The picture is not a capture: it is drawn by the iOS project's own iPad mockup
builder (docs/ipad/mockup in the app repo), idea 1, which is the layout the app
ships. Its words come from the app's own Localizable files on the iPad branch,
and its photos are the store pictures' demo photos. Arabic, Persian, Urdu and
Kurdish stay right to left; the other languages are mirrored to left to right
the way the store pictures were.

Usage:  python3 scripts/build-ipad-home.py [lang …]
        With no arguments every language is rebuilt.
Output: public/screens/ipad/home_<lang>_<scheme>.webp (800 x 1055, transparent
        rounded corners). The page picks one with home.ts ipad().
Needs:  the app repo beside this one (paths below), Google Chrome, Pillow.
        Nothing is written into the app repo.
"""
import html
import os
import plistlib
import re
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

from PIL import Image, ImageDraw

APP_REPO = '/Volumes/Second/DevWork/CleanSpace-iOS-App/cleanupapp'
MOCKUP = f'{APP_REPO}/docs/ipad/mockup'
STRINGS = f'{APP_REPO}/.claude/worktrees/ipad/CleanSpace/Resources'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'screens', 'ipad')

LANGS = ['ar', 'en', 'ckb', 'fa', 'ur', 'tr', 'de', 'fr', 'es', 'it', 'nl', 'pl', 'pt-BR', 'ru', 'hi', 'id', 'vi', 'ja',
         'ko', 'zh-Hans', 'zh-Hant']
RTL = {'ar', 'ckb', 'fa', 'ur'}

# The page the builder draws: a 1032 x 1376 iPad with a 24 px bezel, 40 px in.
PAGE_W, PAGE_H, SCALE = 1160, 1504, 2
DEV_X, DEV_Y, DEV_W, DEV_H, DEV_R = 40, 40, 1080, 1424, 54
SIZE = (800, 1055)

# "now", as the system's relative date formatter writes it into "Updated %@".
NOW = {'ar': 'الآن', 'en': 'now', 'ckb': 'ئێستا', 'fa': 'اکنون', 'ur': 'اب', 'tr': 'şimdi', 'de': 'jetzt',
       'fr': 'maintenant', 'es': 'ahora', 'it': 'ora', 'nl': 'nu', 'pl': 'teraz', 'pt-BR': 'agora', 'ru': 'сейчас',
       'hi': 'अब', 'id': 'sekarang', 'vi': 'bây giờ', 'ja': '今', 'ko': '지금', 'zh-Hans': '现在', 'zh-Hant': '現在'}
# The Arabic the builder draws → the app's key for it.
KEY = {'يمكن توفيرها': 'Can be freed', 'فيديوهات': 'Videos', 'الصور': 'Photos', 'لقطات الشاشة': 'Screenshots',
       'التنظيف المجاني': 'Free cleaning', 'بلا حدود': 'Unlimited', 'ألبوم المراجعة': 'Review Album',
       'راجعها': 'Review now', 'في مثل هذا اليوم': 'On This Day', 'أدوات إضافية': 'More tools', 'السحب': 'Swipe',
       'ريلز': 'Reels', 'جهات الاتصال': 'Contacts', 'الخزنة': 'Vault', 'الملفات': 'Files', 'تنظيف': 'Clean up',
       'فيديوهات كبيرة الحجم': 'Large Videos', 'ضغط': 'Compress', 'فيديوهات متشابهة': 'Similar Videos',
       'فيديوهات قصيرة': 'Short Videos', 'صور مكررة': 'Duplicate Photos', 'صور متشابهة': 'Similar Photos',
       'جديد': 'NEW', 'تسجيلات الشاشة': 'Screen Recordings', 'صور متتابعة': 'Burst Photos',
       'صور ضبابية': 'Blurry Photos', 'ملفات كبيرة أخرى': 'Other Large Files', 'الأدوات': 'Tools',
       'الألبومات': 'Albums', 'ويدجت': 'Widgets', 'الإعدادات': 'Settings'}
COUNTS = {'86 فيديو': ('%lld videos', 86), '24 فيديو': ('%lld videos', 24), '318 فيديو': ('%lld videos', 318),
          '412 صورة': ('%lld photos', 412), '286 صورة': ('%lld photos', 286), '96 صورة': ('%lld photos', 96),
          '74 صورة': ('%lld photos', 74), '18 تسجيلًا': ('%lld recordings', 18),
          '640 لقطة شاشة': ('%lld screenshots', 640)}
# The demo chat inside the screenshot tile: English everywhere but Arabic.
CHAT = {'وين نلتقي اليوم؟': 'Where are we meeting today?', 'المقهى الجديد، الساعة سبعة': 'The new café, at seven',
        'تمام، بحجز طاولة لأربعة': 'Great, I’ll book a table for four', 'جيب معك صور الرحلة': 'Bring the trip photos',
        'أكيد، كلها على الجهاز': 'Sure, they’re all on my phone', 'بنشوفك هناك': 'See you there'}
TAB = '<div style="font-size:10px;line-height:12px;font-weight:600">تنظيف</div>'

sys.path.insert(0, MOCKUP)
import ipad  # noqa: E402  (the app repo's builder)
import localize  # noqa: E402

WORK = tempfile.mkdtemp(prefix='ipad-home-')


def photo(n, w, h, fx=.5, fy=.5, zoom=1.0, blur=0):
    """The builder's own crop, written to a temp folder instead of the app repo."""
    im = Image.open(ipad.PICK + n + '.jpg').convert('RGB')
    W, H = im.size
    cw = min(W, H * w / h) / zoom
    ch = cw * h / w
    x = min(max(fx * W - cw / 2, 0), W - cw)
    y = min(max(fy * H - ch / 2, 0), H - ch)
    im = im.crop((int(x), int(y), int(x + cw), int(y + ch))).resize((round(w * 2), round(h * 2)), Image.LANCZOS)
    if blur:
        from PIL import ImageFilter
        im = im.filter(ImageFilter.GaussianBlur(blur))
    f = f'{WORK}/{n}-{round(w)}x{round(h)}-{int(fx * 100)}-{int(fy * 100)}-{int(zoom * 100)}-{blur}.jpg'
    if not os.path.exists(f):
        im.save(f, quality=90)
    return 'file://' + f


ipad.photo = photo
localize.photo = photo


def plural(lang, n):
    """CLDR plural category, for the whole numbers drawn here."""
    if lang == 'ar':
        m = n % 100
        return ('zero' if n == 0 else 'one' if n == 1 else 'two' if n == 2 else 'few' if 3 <= m <= 10
                else 'many' if 11 <= m <= 99 else 'other')
    if lang in ('ru', 'pl'):
        if lang == 'pl' and n == 1:
            return 'one'
        if lang == 'ru' and n % 10 == 1 and n % 100 != 11:
            return 'one'
        return 'few' if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14 else 'many'
    if lang in ('ja', 'ko', 'zh-Hans', 'zh-Hant', 'vi', 'id'):
        return 'other'
    if lang in ('fr', 'pt-BR', 'hi', 'fa'):
        return 'one' if n in (0, 1) else 'other'
    return 'one' if n == 1 else 'other'


def strings(path):
    text = open(path, encoding='utf-8').read()
    pairs = re.findall(r'^\s*"((?:[^"\\]|\\.)*)"\s*=\s*"((?:[^"\\]|\\.)*)"\s*;', text, re.M)
    return {a.replace('\\"', '"'): b.replace('\\"', '"') for a, b in pairs}


def words(lang):
    a = strings(f'{STRINGS}/{lang}.lproj/Localizable.strings')
    d = plistlib.load(open(f'{STRINGS}/{lang}.lproj/Localizable.stringsdict', 'rb'))
    missing = set()

    def A(k):
        if k not in a:
            missing.add(k)
        return a.get(k, k)

    def fmt(t, *v):
        it = iter(v)
        return re.sub(r'%(?:(\d)\$)?(?:lld|@)',
                      lambda m: str(v[int(m.group(1)) - 1]) if m.group(1) else str(next(it)), t).replace('%%', '%')

    def count(k, c):
        if k in d:
            e = d[k]
            inner = [x for x in e.values() if isinstance(x, dict)][0]
            form = inner.get(plural(lang, c), inner['other'])
            return re.sub(r'%(?:\d\$)?#@\w+@', lambda m: re.sub(r'%(?:\d\$)?lld', str(c), form),
                          e['NSStringLocalizedFormatKey'])
        return fmt(A(k), c)

    return A, fmt, count, missing


def page(lang, scheme):
    ipad.theme(ipad.LIGHT if scheme == 'light' else ipad.DARK)
    h = ipad.page(PAGE_W, PAGE_H, ipad.pad(ipad.A_port(), 1032, 1376, DEV_X, DEV_Y))
    if lang == 'ar':
        return h, set(), set()
    A, fmt, count, missing = words(lang)
    h = h.replace(TAB, TAB.replace('تنظيف', html.escape(A('Clean tab'))), 1)
    h = h.replace('Go PRO</div>', html.escape(A('Go PRO')) + '</div>')
    if lang not in RTL:
        h = localize.mirror(h)
    B = r'(<bdi[^>]*>[^<]*</bdi>)'
    h = re.sub(B + r' مستخدم من أصل ' + B + r' · تم التحديث الآن',
               lambda m: fmt(A('%@ of %@ used'), m.group(1), m.group(2)) + ' · ' + fmt(A('Updated %@'), NOW[lang]), h)
    h = re.sub(r'تبقّى لديك ' + B, lambda m: fmt(A('You have %@ left'), m.group(1)), h)
    h = re.sub(r'قبل <bdi[^>]*>(\d+)</bdi> سنوات', lambda m: count('%lld years ago', int(m.group(1))), h)
    h = re.sub(r'<bdi[^>]*>(\d+)</bdi> ذكريات · ' + B,
               lambda m: count('%lld memories', int(m.group(1))) + ' · ' + m.group(2), h)
    h = re.sub(r'بانتظار المراجعة \(' + B + r'\)',
               lambda m: fmt(A('Waiting for review (%lld)'), re.sub(r'<[^>]+>', '', m.group(1))), h)
    table = {k: html.escape(A(v)) for k, v in KEY.items()}
    table.update({k: html.escape(count(*v)) for k, v in COUNTS.items()})
    table.update(CHAT)
    h, untranslated = localize.translate(h, table)
    h = h.replace('lang="ar"', f'lang="{lang}"')
    if lang not in RTL:
        h = h.replace('dir="rtl"', 'dir="ltr"')
    if lang != 'en':
        h = h.replace('</body>', localize.FITJS + '</body>')
    return h, missing, set(untranslated)


def arabic_script(h):
    body = h[h.index('<body'):]
    return {html.unescape(r).strip() for r in re.findall(r'>([^<>]*[؀-ۿ][^<>]*)<', body)} - {''}


def render(name):
    png = f'{WORK}/{name}.png'
    profile = tempfile.mkdtemp(prefix='ipad-chrome-')
    try:
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                        f'--user-data-dir={profile}', '--virtual-time-budget=6000', f'--force-device-scale-factor={SCALE}',
                        f'--window-size={PAGE_W},{PAGE_H}', f'--screenshot={png}', f'file://{WORK}/{name}.html'],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120, check=False)
    finally:
        shutil.rmtree(profile, ignore_errors=True)
    if not os.path.exists(png):
        raise SystemExit(f'Chrome drew nothing for {name}')
    im = Image.open(png).convert('RGBA')
    if im.size != (PAGE_W * SCALE, PAGE_H * SCALE):
        raise SystemExit(f'{name}: unexpected size {im.size}')
    w, h, r = DEV_W * SCALE, DEV_H * SCALE, DEV_R * SCALE
    mask = Image.new('L', (w * 2, h * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w * 2 - 1, h * 2 - 1), r * 2, fill=255)
    dev = im.crop((DEV_X * SCALE, DEV_Y * SCALE, DEV_X * SCALE + w, DEV_Y * SCALE + h))
    dev.putalpha(mask.resize((w, h), Image.LANCZOS))
    dev.resize(SIZE, Image.LANCZOS).save(f'{OUT}/{name}.webp', 'WEBP', quality=82, method=6)
    return name


def main():
    langs = sys.argv[1:] or LANGS
    os.makedirs(OUT, exist_ok=True)
    arabic = arabic_script(page('ar', 'dark')[0])
    names = []
    for lang in langs:
        for scheme in ('dark', 'light'):
            h, missing, untranslated = page(lang, scheme)
            # Persian, Urdu and Kurdish share the script, so for them only the builder's exact Arabic counts.
            left = set() if lang == 'ar' else (arabic_script(h) | untranslated) & arabic if lang in RTL \
                else arabic_script(h) | untranslated
            if missing or left:
                raise SystemExit(f'{lang} {scheme}: missing {sorted(missing)} untranslated {sorted(left)}')
            name = f'home_{lang}_{scheme}'
            open(f'{WORK}/{name}.html', 'w', encoding='utf-8').write(h)
            names.append(name)
    with ThreadPoolExecutor(6) as pool:
        for name in pool.map(render, names):
            print(name)
    shutil.rmtree(WORK, ignore_errors=True)


if __name__ == '__main__':
    main()
