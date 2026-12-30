# Plug's daily inventions

A scheduled Claude task runs this every morning. It can also be started by hand at any time.

1. **Invent:** Plug uses Spark's best upgrades to make up to ten new inventions, all software. Ten is a cap, not a goal, so he stops before the ideas get weak.
2. **Check:** he searches the web for the closest real product. If something already does the same job the same way, he drops the idea.
3. **Save:** the inventions go into Lumen, under "Made today".
4. **Show:** he draws four pictures for each one, sends a phone notification, and shows a numbered list. He always offers to make more.
5. **Pick:** Malcolm picks one, a few or none. **Nothing is posted without his pick.**
6. **Post:** Buffer posts each pick to Instagram at a random time between 8 a.m. and 1 p.m. New York time, or at a time he names. Posts carry Instagram's AI label and say that the invention is an idea, not something to buy yet.
7. **Tell:** a second notification says it is live, or that something went wrong.

## Drawing the pictures

`slides.py` turns one saved invention into four 1080 by 1350 pictures. It borrows the drawing code and the helpers from Lumen's own `index.html`, so the pictures always match the page.

```
python3 -I slides.py ../index.html invention.json output-folder
```

It needs Playwright for Python and Google Chrome at `/usr/bin/google-chrome`. It prints `True` for each picture where all the words fit.

The task itself, the Buffer account and the saved inventions are not in this repository.
