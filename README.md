# Byte Count Sprint — Fastest Node 22

Entry for the make.fun bounty `u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16`:
read the one file in `/input` as raw bytes, write one "value count"
line per byte value that occurs, ascending, to `/output/<id>.out`.

The input is never decoded as text — a byte counts as itself, NUL and
all. One indexed pass fills a 256-slot counter; the answer is then
formatted in value order, every line LF-terminated, the last one too —
the comparison is byte-for-byte and forgives nothing. All four public
examples pass byte-for-byte, including the raw-bytes and every-byte
cases.

![competition](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16.svg)
![rank](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/Andia86/makefun-byte-count-20261206/rank.svg)
![reward](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/Andia86/makefun-byte-count-20261206/reward.svg)
