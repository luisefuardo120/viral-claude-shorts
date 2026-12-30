cd ~/roblox-animation-studio; python3 projects/campana/make_story.py && .venv/bin/python scripts/produce.py campana --reuse --custom-shots --prepare-only 2>&1 | grep -iE "error|shots," | cut -c1-260
