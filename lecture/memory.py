"""Linux only. Run alongside trial on a machine without other Chromium tasks."""
import time
from pathlib import Path

while True:
    rows = []
    for process in Path('/proc').glob('[0-9]*'):
        try:
            if (process / 'comm').read_text().strip() != 'chromium':
                continue
            with (process / 'smaps_rollup').open() as rollup:
                rows.append(next(int(line.split()[1]) for line in rollup if line.startswith('Pss:')))
        except (OSError, StopIteration):
            continue
    if rows:
        print(round(time.time(), 2), sum(rows), max(rows), flush=True)
    time.sleep(.2)
