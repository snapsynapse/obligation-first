"""One online preparation step. Validation uses only verified local bytes."""
import hashlib
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from xml.etree import ElementTree as ET

OASIS = 'https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/xsd-schema/'
MAIN = 'compact/lrml-compact.xsd'
PINS = {
    MAIN: '2c9b30232309cb9e5bb62de58bec4287f0fdf0f7df78ea02ea43a679ebdee1ed',
    'compact/ruleml.xsd': '6c98ab7d328c92e0d77b2b4cfc3ef8c66dab05d9217b3e4daf7064f4405cfa84',
    'datatypes/SimpleWithAttributes.xsd': '206c416e51a529cda7839e3450d792172fcb80d1da49aca648dba6113b679239',
    'xml.xsd': 'cc701736c42cc64126fad063bb95f94484b5de3b5f808a86ea098b0957aff829',
    'types.xsd': '052c88327a4c73d66fc39efdb1ae4cabd4f4e2e1210207e0448e23cd8d23aa4a',
}
W3C = {'xml.xsd': '2009/01/xml.xsd', 'types.xsd': '2001/XMLSchema-datatypes'}


def verified(name, data):
    if hashlib.sha256(data).hexdigest() != PINS[name]:
        raise ValueError('schema digest mismatch: ' + name)
    return data


def prepare(cache):
    cache.mkdir(parents=True, exist_ok=False)
    for name in PINS:
        url = 'https://w3.org/' + W3C[name] if name in W3C else OASIS + name
        data = subprocess.check_output(['curl', '-qfsSL', '--proto', '=https',
                                        '--max-time', '45', '--max-filesize', '2000000', url])
        path = cache / name
        path.parent.mkdir(exist_ok=True)
        path.write_bytes(verified(name, data))


def validate(xml, cache):
    # Supply a private copy and a catalog for the literal import identifiers.
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        catalog = ET.Element('catalog', xmlns='urn:oasis:names:tc:entity:xmlns:xml:catalog')
        for name in PINS:
            path = root / name
            path.parent.mkdir(exist_ok=True)
            path.write_bytes(verified(name, (cache / name).read_bytes()))
            if name in W3C:
                ET.SubElement(catalog, 'system', systemId='http://www.w3.org/' + W3C[name], uri=name)
        ET.ElementTree(catalog).write(root / 'catalog.xml')
        result = subprocess.run(['xmllint', '--nonet', '--noout', '--schema', MAIN, '-'],
                                cwd=root, input=xml, capture_output=True, timeout=15,
                                env={'XML_CATALOG_FILES': 'catalog.xml', 'PATH': os.environ['PATH']})
        diagnostics = result.stderr.decode(errors='replace')
        if result.returncode or 'warning' in diagnostics.lower() or 'validates' not in diagnostics:
            raise ValueError('Compact XSD: ' + diagnostics.strip())


if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] != 'prepare':
        sys.exit('Usage: schema.py prepare NEW_CACHE_DIRECTORY')
    prepare(Path(sys.argv[2]))
