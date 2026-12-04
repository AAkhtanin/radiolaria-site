#!/usr/bin/env python3
"""Preserve the accepted GitLab availability edition while adding navigation."""
from pathlib import Path
import hashlib,json,datetime,sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'deliverables/github-gitlab-links-20261109'
BASE=ROOT/'deliverables/gitlab-availability-20261109/build-manifest.json'
def identity(p):
    b=p.read_bytes();return {'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest()}
failures=[];immutable=[];readers=[]
def check(ok,name):
    if not ok:failures.append(name)
check(identity(BASE)['sha256']=='ee82f542c2e0d9236784a6ea8286b7be89529827c4c09ad990661db168109c10','Accepted prior manifest')
m=json.loads(BASE.read_text())
allowed={'astro.config.mjs','src/components/Footer.astro','src/lib/content.ts','src/styles/global.css','src/content/pages/downloads.md','src/pages/workshop/work-assistant-handoff/read.astro','scripts/verify-build.mjs','package.json'}
for name,expected in m['source_files'].items():
    check(identity(OUT/'before'/name)==expected,'Captured baseline '+name)
    if name in allowed:continue
    actual=identity(ROOT/name);check(actual==expected,'Preserved source '+name)
    immutable.append({'path':name,'before':expected,'after':actual,'unchanged':actual==expected})
for name,expected in m['files'].items():
    if name.startswith(('assets/','downloads/cases/')) or name in ['robots.txt','_headers','downloads/RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt']:
        actual=identity(ROOT/'dist'/name);check(actual==expected,'Preserved frozen payload '+name)
        if name.startswith('downloads/cases/'):readers.append({'id':name,'before':expected,'after':actual,'changed':actual!=expected})
check((ROOT/'src/styles/global.css').read_text().startswith((OUT/'before/src/styles/global.css').read_text()),'Existing typography preserved; only added scoped rules')
report={'result':'FAIL' if failures else 'PASS','mode':'production','checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'before':{'kind':'Accepted GitLab availability edition','comparison':'RUN'},'completion_status':'STATIC_SCOPE_ONLY','immutable_files':immutable,'reader_payloads':readers,'failures':failures}
(OUT/'preservation.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report));sys.exit(bool(failures))
