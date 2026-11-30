"""Stellt die Produktdateien in einem neuen, lokalen Pages-Ordner zusammen."""
import argparse
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', type=Path)
    target = parser.parse_args().destination
    files = [Path(line) for line in (ROOT / 'scripts/pages-files.txt').read_text().splitlines() if line]
    for file in files:
        if file.is_absolute() or '..' in file.parts or not (ROOT / file).is_file():
            raise ValueError(f'Ungültiger oder fehlender Releasepfad: {file}')
    target.mkdir(parents=True, exist_ok=False)
    for file in files:
        destination = target / file
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / file, destination)
    print(f'{len(files)} Produktdateien in {target}')


if __name__ == '__main__':
    main()
