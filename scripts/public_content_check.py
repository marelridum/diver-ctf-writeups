from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1]
content = root / 'src' / 'content' / 'writeups'
files = sorted(content.glob('*.md'))
errors: list[str] = []

if len(files) != 11:
    errors.append(f'公開用Markdownが11件ではありません: {len(files)}件')

required = ['order:', 'slug:', 'title:', 'points:', 'difficulty:', 'solvedAt:', 'answer:', 'publish:']
for path in files:
    text = path.read_text(encoding='utf-8')
    for key in required:
        if key not in text:
            errors.append(f'{path.name}: 必須項目 {key} がありません')

# link課題で再公開してはいけない既知の直接識別子。
blocked_patterns = {
    'LinkedIn profile URL': r'linkedin\.com/in/',
    'current Instagram handle': r'teresapengtt',
    'old Instagram handle': r'teresatongtong',
    'takeover contact handle': r'socialmedia\.expert',
}
link = content / '11-link.md'
if link.exists():
    text = link.read_text(encoding='utf-8').lower()
    for label, pattern in blocked_patterns.items():
        if re.search(pattern, text, flags=re.I):
            errors.append(f'11-link.md: 公開禁止情報を検出しました ({label})')

if errors:
    print('PUBLIC CONTENT CHECK: FAILED')
    for error in errors:
        print(f'- {error}')
    sys.exit(1)

print(f'PUBLIC CONTENT CHECK: OK ({len(files)} files)')
