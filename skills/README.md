# Saved Claude skills

`explainer3d-reel/`: the 3D "what happens if" story reel skill, with one change: the narration
goes through ai33 (`scripts/voice_ai33.py`) instead of an ElevenLabs key. It still needs a VidLab key
(`VIDLAB_API_KEY`) for the 3D stills and clips.

Install it again in a new session:

```bash
mkdir -p ~/.claude/skills && cp -r skills/explainer3d-reel ~/.claude/skills/
```
