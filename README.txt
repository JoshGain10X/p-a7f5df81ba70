MASON: MY LITTLE BROTHER — best man deck v1 (opening section)

RUN LOCALLY: double-click index.html (Chrome recommended), press F for fullscreen. Works fully offline.
LIVE LINK (once published): https://joshgain10x.github.io/p-a7f5df81ba70/   (unlisted, no password)

LAPTOP / CLICKER CONTROLS
  Next (click/build):  Right arrow, Space, PageDown, Down, Enter, left mouse click
  Back:                Left arrow, PageUp, Up, Backspace, right mouse click
  Skip to next slide:  Shift+Right
  N  speaker notes overlay (shows slide/click count + what the next click reveals)
  G then number (then Enter or wait 1.5 s)  jump to slide, e.g. G 4
  B or .  blank (black) screen          F  fullscreen
  Home / End  first / last slide        URL #4.6 opens slide 4 at click 6

PHONE / TABLET CONTROLS
  Tap right two-thirds of the screen = next    Tap left third = back
  Swipe left = next                            Swipe right = back
  "..." button bottom-right = menu with Notes and Full screen
  (iPhone Safari has no full-screen for web pages: use landscape, or Share > Add to Home Screen
   and open it from the home-screen icon for a full-screen view.)
  Portrait works (letterboxed) with a "Rotate for best view" hint; landscape fills the screen.
  Videos play muted inline; if iOS blocks autoplay, the next tap starts them.

PHOTOS / VIDEOS: put files in assets/photos/ and assets/videos/ with the names listed
in the PHOTOS / VIDEOS config at the top of assets/js/deck.js (or edit the paths there).
Missing files show a labelled grey placeholder automatically.

SPEAKER SCRIPT: edit the <aside class="notes"> inside each slide in index.html.

REDEPLOYING UPDATES (same URL every time)
  On the Grok Bot box, after editing anything in /workspace/speech/deck/:
      /workspace/speech/publish-tools/deploy.sh
  It copies the deck (minus screens/) into the GitHub repo JoshGain10X/p-a7f5df81ba70,
  pushes, and waits until the live URL answers 200. Then just refresh the page on the phone/laptop.
  GitHub Pages caches for up to ~10 minutes; if the old version still shows, wait a bit or
  add ?v=2 (any number) to the end of the URL.
  One-time requirement: `gh auth login` on the box (GitHub account JoshGain10X).
