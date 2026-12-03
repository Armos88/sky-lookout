from pathlib import Path
import hashlib,json,sys
root=Path(__file__).resolve().parent
manifest=json.loads((root/'manifest.json').read_text())
bad=[name for name,info in manifest.items() if not (root/name).is_file() or hashlib.sha256((root/name).read_bytes()).hexdigest()!=info['sha256']]
print('FAILED: '+', '.join(bad) if bad else f'OK: {len(manifest)} assets match the manifest')
sys.exit(bool(bad))
