"""Rebuild reviewed Commons photographs and their attribution. Requires Pillow.

Source files are cached under .tmp-commons; missing originals are downloaded
using the URLs returned by Commons. The site itself serves only local WebP.
"""
import hashlib
import io
import json
import re
import time
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
JOBS = json.loads((ROOT / 'scripts/image-sources.json').read_text(encoding='utf-8'))
CHANGES = '居中裁剪为 16:9、调整尺寸并压缩为 WebP；照片沿用原许可。'


def quote(value):
    return json.dumps(str(value), ensure_ascii=False)


def read_source(entry):
    local = ROOT / entry['local']
    if not local.exists():
        local.parent.mkdir(parents=True, exist_ok=True)
        for attempt in range(3):
            try:
                request = urllib.request.Request(entry['thumbUrl'], headers={
                    'User-Agent': 'TripGuide/1.0 (https://github.com/francis452/trip)',
                })
                with urllib.request.urlopen(request, timeout=45) as response:
                    raw = response.read()
                # Validate downloaded data before storing it in the cache.
                with Image.open(io.BytesIO(raw)) as photo:
                    photo.verify()
                local.write_bytes(raw)
                break
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(1 + attempt)
    return local


def credit(entry):
    return {
        'source': 'Wikimedia Commons',
        'author': entry['author'],
        'title': entry['title'].removeprefix('File:'),
        'url': entry['pageUrl'],
        'license': entry['license'],
        'licenseUrl': entry['licenseUrl'],
        'changes': CHANGES,
    }


def image_yaml(slug, item, gallery=False):
    prefix, indent = ('  - ', '    ') if gallery else ('  ', '  ')
    result = [f"{prefix}src: {quote('/images/attractions/' + slug + '/' + item['out'])}"]
    for key in ['alt', 'width', 'height']:
        value = quote(item[key]) if isinstance(item[key], str) else item[key]
        result.append(f'{indent}{key}: {value}')
    result.append(f'{indent}credit:')
    for key, value in credit(item['entry']).items():
        result.append(f'{indent}  {key}: {quote(value)}')
    return '\n'.join(result)


all_credits = []
for job in JOBS:
    slug = job['slug']
    target = ROOT / 'public/images/attractions' / slug
    target.mkdir(parents=True, exist_ok=True)
    for index, item in enumerate([job['cover'], *job['gallery']]):
        with Image.open(read_source(item['entry'])) as source:
            photo = ImageOps.fit(ImageOps.exif_transpose(source).convert('RGB'),
                                 (item['width'], item['height']), Image.Resampling.LANCZOS)
            # Keep cover <=300 KiB and gallery <=200 KiB, as specified in PRD.
            budget = (300 if index == 0 else 200) * 1024
            for quality in [80, 65, 50, 40, 30, 25, 20, 15, 10, 5, 1]:
                buffer = io.BytesIO()
                photo.save(buffer, format='WEBP', quality=quality, method=5)
                if buffer.tell() <= budget:
                    break
            if buffer.tell() > budget:
                raise ValueError(f'Image exceeds size budget: {slug}/{item["out"]}')
            raw = buffer.getvalue()
            (target / item['out']).write_bytes(raw)
        all_credits.append({
            'src': f'/images/attractions/{slug}/{item["out"]}',
            'alt': item['alt'], 'sha256': hashlib.sha256(raw).hexdigest(),
            **credit(item['entry']),
        })

    path = ROOT / 'src/content/attractions' / f'{slug}.mdx'
    text = path.read_text(encoding='utf-8')
    cover = 'cover:\n' + image_yaml(slug, job['cover']) + '\n'
    gallery = 'gallery:\n' + '\n'.join(image_yaml(slug, item, True) for item in job['gallery']) + '\n'
    for field, replacement in [('cover', cover), ('gallery', gallery)]:
        text, count = re.subn(r'^' + field + r':\n(?:[ \t].*\n)*',
                             lambda _: replacement, text, count=1, flags=re.M)
        if count != 1:
            raise ValueError(f'Could not update {field} in {path}')
    path.write_text(text, encoding='utf-8', newline='\n')
    print(f'Updated {slug}', flush=True)

(ROOT / 'public/images/credits.json').write_text(
    json.dumps(all_credits, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'Prepared {len(all_credits)} locally served photographs.')
