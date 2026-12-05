# A Poem for the Last Message You Never Sent

[![make.fun](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/c/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/zzn3011q-gif/makefun-unsent-message-poem-20261205/rank.svg)](https://make.fun/c/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/zzn3011q-gif/makefun-unsent-message-poem-20261205/reward.svg)](https://make.fun/c/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

A program that writes one poem about the last message never sent — the text
typed at 2 a.m. and deleted, the "I miss you" that stayed in drafts — to
`/output/entry.txt`. Written with AI, in free verse: the unsent message is
not explained, it is carried — folded small, kept in a pocket.

## Run

```sh
node main.ts
```

This writes the poem (416 characters, plain text) to `/output/entry.txt`.
Node 22, standard library only, deterministic, no network. The entry was
built with AI assistance and the finished poem is original work.

## Files

- `main.ts` — the program; embeds the finished poem and writes it byte-for-byte.
- `entry.txt` — the poem itself.
- `STRATEGY.md` — how the poem was shaped for the pairwise judge.
