import argparse
import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
PAGES = (
    'inicio-rediseno.html',
    'calendario.html',
    'ventas-cobro.html',
    'despacho-web.html',
    'canjes-terceros.html',
    'rendiciones.html',
)
COMMON = ('nav.js', 'modulos-datos.js', 'modulos.js', 'modulos.css')
BRANDS = {
    'infinyt': ('infinity.css', 'modo.js', 'infinity.png'),
    'supernova': ('supernova.css', 'tema.js', 'supernova.png'),
}


def build(destination):
    destination.mkdir(parents=True)
    shutil.copyfile(ROOT / 'index.html', destination / 'index.html')

    allowed = ' '.join(PAGES)
    root_tag = '<html lang="es">'
    published_tag = f'<html lang="es" data-modulos-publicados="{allowed}">'
    for brand, (stylesheet, theme, logo) in BRANDS.items():
        source = ROOT / brand
        output = destination / brand
        (output / 'assets').mkdir(parents=True)
        for filename in PAGES:
            content = (source / filename).read_text(encoding='utf-8')
            if root_tag not in content:
                raise ValueError(f'No se encontró la etiqueta HTML en {brand}/{filename}')
            (output / filename).write_text(
                content.replace(root_tag, published_tag, 1), encoding='utf-8', newline='\n'
            )
        for filename in (*COMMON, stylesheet, theme):
            shutil.copyfile(source / filename, output / filename)
        for filename in (logo, 'Inter.woff2', 'OFL.txt'):
            shutil.copyfile(source / 'assets' / filename, output / 'assets' / filename)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('destination', type=Path, help='Nueva carpeta del sitio estático')
    build(parser.parse_args().destination)
