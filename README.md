# neal.fun — Draw a Perfect Circle (99.8%)

My hand score: **30–40%** → this script: **99.8%**

The site lets you draw a freehand circle and scores it. My circles looked like a potato describing what a circle is. So I wrote a script that fakes mouse events tracing a perfect circle instead.

The fun part — it jumps **179 degrees** per step, not 1. The cursor zigzags all over the screen like it's having a breakdown. Looks completely wrong. Scores 99.8%. Meanwhile `diff = 180` just draws a straight line and gives up.

## How to use

1. Go to [neal.fun/perfect-circle](https://neal.fun/perfect-circle/)
2. Open console (`F12`)
3. Paste `main.js` and hit Enter

## Read the full story

I wrote a blog post about how I built this, the failed attempts, and why 179 works but 180 doesn't:

**[Read the blog post →]([https://dev.to/sanz](https://dev.to/sanz21/circle-without-circle-in-nealfun-4acl))**

---

*Hand score: 30–40%. Will not be accepting, Why ?.*
