# rust-2048

> **This repository has moved to [Neyu703/2048](https://github.com/Neyu703/2048/tree/develop/rust),** together with
> the other two versions and the whole history. Play at https://neyu703.github.io/2048/rust/.
> The issues stay here to read.

2048 written in Rust, compiled to WebAssembly. The sibling of
[blood-2048](https://github.com/Neyu703/blood-2048), without any framework.

| | Touch | Key |
|---|---|---|
| Move | Swipe | Arrow keys or WASD |
| New game | New | `R` |
| Undo the last move, new game or solver run | Undo | `U` |
| Let the solver play | Auto | `P` |
| Board size and seed | 4 × 4 | `B` |
| Performance figures | Tap the title | `F` |

**Sizes** go from 3 × 3 to 1000 × 1000. Large boards get one new tile per 16 cells and move, so they
fill up like the classic one. Best scores count per size.
From about 20 × 20 on a phone the tiles are plain colours, and a million cells become one image.

**Seeds:** the same seed, size and moves always give the same game. Every end screen names the seed.

**Solver:** on 4 × 4 an expectimax search, which usually reaches 8192; other sizes search less deeply.
It makes one move per frame. Its games do not count towards the best score, and Undo returns to
where it took over.

The board and your best scores stay in your browser.

The **performance figures** are the frame rate now and on average, the 1 % low, the
worst frame, the time Rust needs to draw one frame, and how many moves per second the rules manage
on this device, or the time per move once the solver plays. The display caps the frame rate, so the
last two say more about speed. While the
figures are shown the game draws continuously, which costs battery.

The dialog for size and seed names the running build. Add `?log` to the address to get a button that
shares a short diagnostics report (or copies it).

On an iPhone, open the link in Safari and choose "Add to Home Screen". The game then starts
full screen and works offline. New versions load by themselves while the app is in the background
or before the first move.

## What is where

| Path | Content |
|---|---|
| `src/` | Rules, saves, layout, digits, animation and drawing, all testable without a browser |
| `src/web.rs` | The only browser code: canvas, input, storage, accessible buttons, updates |
| `xtask/` | Builds the site into `dist/`, icons and splash screen included |
| `web/index.html`, `web/sw.js` | What browsers do not accept as Wasm: the page and the offline cache |

## Build and test

Needs only [Rust](https://rustup.rs); no Node, no Trunk, no wasm-pack.

```sh
cargo test --workspace
cargo xtask build
python -m http.server -d dist
```

`cargo run --release --example versus_python` plays the same random games in Rust and in plain
Python (3.12 or newer) and compares the speed. A checksum proves that both did the same work.

`cargo run --release --example solve -- 4 42 2000` lets the solver play 2000 moves on a 4 × 4 board
from seed 42 and prints a fingerprint. Every implementation of this game has to print the same one,
which makes their times comparable.

A push to `develop` deploys to GitHub Pages (Pages > Source must be "GitHub Actions").

## Credits

The weights of the solver come from [Robert Xiao's 2048 AI](https://github.com/nneonneo/2048-ai) (MIT).
2048 was created by [Gabriele Cirulli](https://github.com/gabrielecirulli/2048).
