# Oxygen Pro Light Control

A free, unofficial browser app for the **M-Audio Oxygen Pro 49** that takes over the pad and button lights:

- **Turn off the idle light show** in one click
- **18 presets**, plus your own saved presets (export/import to share them)
- **Pads that react**: flash while held, toggle, color cycle, or color by velocity
- **Your own color palette**, and a color test to find what looks right on your unit

**[Open the app](app.html)** · **[Showcase page](index.html)**

## How to use

1. Close your DAW (Windows lets only one program use a MIDI port at a time).
2. Open `app.html` in **Chrome, Edge or Opera**, click **Connect to keyboard**, and allow MIDI + SysEx. Firefox hasn't been tested yet. Safari doesn't support MIDI on web pages.
3. Set **Keyboard is in** to match your keyboard (DAW mode or Preset mode).
4. Click **Take over lights & apply**, then pick a preset or paint the pads.

**DEFAULT LIGHTS** gives the lights back to the keyboard. Switching the keyboard off and on does the same.

## Notes

- Made for the Oxygen Pro 49 on firmware 2.1.x. The 25 and 61 probably work too (the 25 has only 8 pads).
- Reacting pads only work while the app is open and connected.
- Nothing on the keyboard is changed permanently.
- How it works: the app sends the same LED SysEx commands Ableton Live's Oxygen Pro script uses (`F0 00 01 05 7F 00 00 6B/6C 00 01 <value> F7` on the keyboard's third MIDI port), then sets pad colors with Note On messages.

## Files

| File | What it is |
|---|---|
| `index.html` | Showcase page with a playable demo |
| `app.html` | The app itself: a single file, nothing to install |
| `device.js` | The keyboard illustration used by the showcase page |
| `showcase.mp4` | 28-second vertical demo video with a disco soundtrack |
| `poster.jpg`, `thumb.jpg` | Video poster and link-preview image |
| `LICENSE` | MIT license |

---

Made by Claes Lanng. Free, MIT licensed. Unofficial fan tool. Not made, supported or endorsed by M-Audio or inMusic. Provided as-is, without warranty.
Firmware updates: [m-audio.com](https://www.m-audio.com/keyboard-controllers/oxygen-pro-49.html)
