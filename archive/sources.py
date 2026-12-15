"""Build or check the public source index from the released files only."""
import csv
import gzip
import io
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

base = Path(__file__).resolve().parent
public = base.parent / 'public'
sources = {}
threads = defaultdict(dict)
ids = ('id', 'idstr', 'weibo_id', 'cid', 'mid')
for filename in ('responses.jsonl.gz', 'supplement.jsonl.gz'):
    with gzip.open(base / filename, 'rt', encoding='utf-8') as stream:
        for line in stream:
            source = json.loads(line)
            sha = source['sha256']
            sources[sha] = source
            if source['endpoint'].endswith(('/fetch_post_comments', '/fetch_status_comments')):
                params = source['params']
                post = params.get('status_id', params.get('id'))
                for e in source['entries']:
                    if 'rootid' in e and str(e['rootid']) == str(e.get('id')):
                        threads[str(e['rootid'])][post] = sha


def text_check(event, entry):
    text = event['text']
    if not text:
        return '正文为空'
    options = [entry[key] for key in ('text_raw', 'text', 'content') if entry.get(key)]
    if entry.get('longText', {}).get('content'):
        options.append(entry['longText']['content'])
    if text in options:
        return '逐字一致'

    def normalize(s):
        return re.sub(r'[\s\u200b]+', '', s).replace('@…', '…')

    if normalize(text) in map(normalize, options):
        return '规范化后一致'
    if any(normalize(text) in normalize(value) for value in options):
        return '摘文'
    return '有差异'


def locate(event):
    source = sources[event['sha']]
    entries = source['entries']
    rid = event['id']
    post = event['root']
    if source.get('source_post_id') == rid:
        matched = [e for e in entries if e.get('created_at', '').split()[3:4] == [event['time']]]
    else:
        matched = [e for e in entries if any(str(e.get(k)) == rid for k in ids)]
    if not matched:
        raise ValueError('Missing source object ' + rid)
    entry = min(matched, key=lambda e: len(e['path']))
    support = ''
    if event['kind'] not in ('评论', '回复'):
        target = rid
        basis = '编辑历史' if source.get('source_post_id') else '记录编号'
        kind = '转发页' if event['kind'] == '转发' else '微博页'
    else:
        params = source.get('params', {})
        target = params.get('note_id') or params.get('aweme_id') or params.get('status_id') or params.get('id')
        basis = '评论接口'
        if source['endpoint'].endswith('/fetch_post_sub_comments'):
            if target != str(entry['rootid']):
                raise ValueError('Thread mismatch ' + rid)
            support = threads[target][post]
            target, basis = post, '主评论回溯'
        elif event['platform'] == 2 and entry.get('aweme_id'):
            target, basis = str(entry['aweme_id']), '评论所属视频'
        else:
            status = next((e for e in entries if e['path'] == entry['path'] + '/status'), None)
            if status:
                target, basis = str(status['id']), '评论内嵌微博'
        if target != post:
            raise ValueError('Parent mismatch ' + rid)
        kind = ('所属微博', '所属笔记', '所属视频')[event['platform']]
    platform = event['platform']
    prefix = ('https://m.weibo.cn/detail/', 'https://www.xiaohongshu.com/explore/', 'https://www.douyin.com/video/')[platform]
    if not re.fullmatch((r'\d{16}', r'[a-f0-9]{24}', r'\d{19}')[platform], target):
        raise ValueError('Invalid target ' + target)
    return dict(id=rid, platform=('微博', '小红书', '抖音')[platform], kind=event['kind'],
                url=prefix + target, target=kind, basis=basis, sha256=event['sha'], path=entry['path'],
                thread_sha256=support, comparison=text_check(event, entry))


index = []
for dataset in ('events', 'supplement'):
    for event in json.loads((public / (dataset + '.json')).read_bytes()):
        index.append(dict(dataset=dataset, **locate(event)))
if len({(r['platform'], r['id']) for r in index}) != len(index):
    raise ValueError('Duplicate source rows')
csv_text = io.StringIO()
writer = csv.writer(csv_text, lineterminator='\n')
writer.writerow(['样本', '记录ID', '平台', '类型', '平台网址', '链接指向', '关联依据', '原始档案SHA-256', '对象位置', '主评论来源SHA-256', '正文对照'])
for r in index:
    writer.writerow({**r, 'id': "'" + r['id']}.values())
for name, content in {
    'sources.csv': csv_text.getvalue().encode('utf-8-sig'),
    'sources.json': json.dumps(index, ensure_ascii=False, separators=(',', ':')).encode()
}.items():
    file = public / name
    if '--write' in sys.argv:
        file.write_bytes(content)
    elif file.read_bytes() != content:
        raise ValueError('Source index mismatch ' + name)
print(len(index), Counter(r['target'] for r in index), Counter(r['comparison'] for r in index))
