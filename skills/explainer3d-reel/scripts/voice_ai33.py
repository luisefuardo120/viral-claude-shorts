#!/usr/bin/env python3
"""Narration through ai33 (api.ai33.pro, ElevenLabs voices) instead of ElevenLabs directly.

Same output as voice.py: voice.mp3 + words.json ([{"w","start","end"}...]) + a ledger line.
Key: the connection to api.ai33.pro is authenticated for you (or set AI33_API_KEY, sent as xi-api-key).
"""
import argparse, json, os, sys, time, urllib.request, urllib.error

API = 'https://api.ai33.pro'

def call(path, body=None, timeout=120):
    h = {'Content-Type': 'application/json'}
    if os.environ.get('AI33_API_KEY'):
        h['xi-api-key'] = os.environ['AI33_API_KEY']
    r = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None, headers=h)
    try:
        return json.load(urllib.request.urlopen(r, timeout=timeout))
    except urllib.error.HTTPError as e:
        sys.exit(f'ai33 {e.code}: {e.read()[:300].decode(errors="ignore")}')

def fetch(url, timeout=120):
    r = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (explainer3d-reel)'})
    return urllib.request.urlopen(r, timeout=timeout).read()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--script', required=True); ap.add_argument('--out', required=True)
    ap.add_argument('--voice', default='cjVigY5qzO86Huf0OWal', help='ElevenLabs voice id. Default: Eric (calm, smooth)')
    ap.add_argument('--model', default='eleven_multilingual_v2')
    ap.add_argument('--speed', type=float, default=1.0)
    ap.add_argument('--stability', type=float, default=0.55)
    ap.add_argument('--run', default=None)
    a = ap.parse_args()
    text = ' '.join(l.strip() for l in open(a.script) if l.strip())
    pre = ('elevenlabs_', 'minimax_', 'clone_', 'edge_', 'kokoro_', 'vbee_', 'fishaudio_')
    vid = a.voice if a.voice.startswith(pre) else 'elevenlabs_' + a.voice
    body = {'voice_id': vid, 'text': text, 'model_id': a.model, 'with_transcript': True,
            'voice_settings': {'stability': a.stability, 'similarity_boost': 0.75, 'style': 0.15,
                               'use_speaker_boost': True, 'speed': a.speed}}
    d = call('/v3/text-to-speech', body)
    if not d.get('success'):
        sys.exit(f'ai33: {d.get("message")}')
    tid = d['task_id']
    for _ in range(300):
        t = call(f'/v1/task/{tid}', timeout=60)
        m = t.get('metadata') or {}
        if t.get('status') == 'error' or m.get('transcript_status') == 'failed':
            sys.exit(f'ai33 task failed: {json.dumps(t)[:400]}')
        if t.get('status') == 'done' and m.get('json_url'):
            break
        time.sleep(2)
    else:
        sys.exit(f'ai33 task {tid} still not done after 10 minutes')
    os.makedirs(a.out, exist_ok=True)
    open(os.path.join(a.out, 'voice.mp3'), 'wb').write(fetch(m['audio_url']))
    tr = json.loads(fetch(m['json_url']))
    tr = tr[0] if isinstance(tr, list) else tr
    words = [{'w': w['text'].strip(), 'start': round(w['start'], 3), 'end': round(w['end'], 3)}
             for w in tr['words'] if w.get('type') == 'word' and w['text'].strip()]
    json.dump(words, open(os.path.join(a.out, 'words.json'), 'w'), indent=0)
    run = a.run or os.path.dirname(os.path.abspath(a.out))
    os.makedirs(run, exist_ok=True)
    with open(os.path.join(run, 'ledger.jsonl'), 'a') as f:
        f.write(json.dumps({'what': f'narration ai33 {a.voice}', 'model': a.model, 'chars': len(text),
                            'ai33_credits': t.get('credit_cost', 0) + m.get('transcript_credit_cost', 0),
                            'usd': 0, 'bucket': 'voice', 'at': time.strftime('%Y-%m-%d %H:%M')}) + '\n')
    print(f'{len(text)} chars, {len(words)} words, {words[-1]["end"]:.1f} s, '
          f'{t.get("credit_cost", 0) + m.get("transcript_credit_cost", 0)} ai33 credits -> {a.out}/voice.mp3')

if __name__ == '__main__':
    main()
