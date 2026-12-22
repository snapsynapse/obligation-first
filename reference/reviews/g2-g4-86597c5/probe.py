from pathlib import Path
import subprocess
s, marker, _ = Path('scripts/test-conformance.mjs').read_text().partition('let count = 0;')
if not marker or s.count('>=0.6.0') != 2 or s.count('/.well-known/profile.jsonld') != 2:
    raise SystemExit('Review the changed fixture before replay')
for name,floor,path in [('control','0.6.0','/.well-known/obligation-first-naming-profile.jsonld'),('floor','0.5.0','/.well-known/obligation-first-naming-profile.jsonld'),('excluded','0.6.99','/.well-known/obligation-first-naming-profile.jsonld'),('path','0.6.0','/elsewhere.jsonld')]:
 code=s.replace('>=0.6.0','>='+floor).replace('/.well-known/profile.jsonld',path)+"""
try {
 await reset()
 const r=await validateConformance(config,{baseDir:root})
 console.log(JSON.stringify({range:profile.appliesTo,records:r.recordCount,checks:r.checks.map(c=>c.status),failures:r.failures}))
} finally {await rm(root,{recursive:true,force:true})}
"""
 print(name,subprocess.check_output(['node','--input-type=module','-'],cwd='scripts',input=code,text=True).strip())
