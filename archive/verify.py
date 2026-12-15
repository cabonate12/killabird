"""Check release integrity, API counts and provenance of the public timeline."""
from pathlib import Path
from collections import Counter
import gzip
import hashlib
import json

base = Path(__file__).resolve().parent
public = base.parent / 'public'
for line in (base / 'SHA256SUMS').read_text().splitlines():
    digest, name = line.split('  ')
    if hashlib.sha256((base / name).read_bytes()).hexdigest() != digest:
        raise ValueError(name)

counts = json.loads((public / 'methodCounts.json').read_bytes())
sources = {}
codes, platforms = Counter(), Counter()
for filename in ['responses.jsonl.gz', 'supplement.jsonl.gz']:
    with gzip.open(base / filename, 'rt', encoding='utf-8') as stream:
        for line in stream:
            item = json.loads(line)
            sha = item['sha256']
            if sha in sources:
                raise ValueError('Duplicate source ' + sha)
            if filename == 'responses.jsonl.gz':
                codes[str(item['code'])] += 1
                if item['code'] == 200:
                    platforms[item['platform']] += 1
            ids = {str(entry[key]) for entry in item['entries']
                   for key in ('id', 'idstr', 'weibo_id', 'cid', 'aweme_id', 'mid') if key in entry}
            if item.get('source_post_id') and item['entries']:
                ids.add(item['source_post_id'])
            sources[sha] = ids
if codes != counts['codes'] or platforms != counts['success'] or sum(codes.values()) != counts['requests']:
    raise ValueError('API count mismatch')
events = json.loads((public / 'events.json').read_bytes())
if len(events) != counts['records']:
    raise ValueError('Timeline count mismatch')
for event in events:
    if event['id'] not in sources[event['sha']]:
        raise ValueError('Missing source for ' + event['id'])
print('OK', sum(codes.values()), 'calls,', len(sources), 'sources,', len(events), 'linked timeline records')
