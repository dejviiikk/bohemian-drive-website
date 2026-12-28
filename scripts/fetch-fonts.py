from pathlib import Path
from urllib.request import urlretrieve

target = Path('public/fonts')
target.mkdir(parents=True, exist_ok=True)
for family, package, filename in [
    ('manrope', '@fontsource-variable/manrope@5.2.8', 'manrope-{subset}-wght-normal.woff2'),
    ('barlow-condensed', '@fontsource/barlow-condensed@5.2.8', 'barlow-condensed-{subset}-600-normal.woff2'),
]:
    for subset in ['latin', 'latin-ext']:
        name = filename.format(subset=subset)
        urlretrieve(f'https://cdn.jsdelivr.net/npm/{package}/files/{name}', target / name)
    urlretrieve(f'https://cdn.jsdelivr.net/npm/{package}/LICENSE', target / f'{family}-LICENSE.txt')
