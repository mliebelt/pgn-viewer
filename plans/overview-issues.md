# Overview of issues (pgn-viewer)

## Status 2026-12-06 (after release 1.7.0)

Release 1.7.0 is published (tag `v1.7.0`, npm `@mliebelt/pgn-viewer@1.7.0`). The column **Status** in all tables below
shows the state in GitHub at that time:

* **Open**: not solved yet.
* **Fix**: closed. Fixed in 1.7.0 (or earlier), or closed because it is not reproducible any more (#477, #548).
* **Won't fix**: closed as a design decision (#228).

Numbers: 46 open, 14 fix, 1 won't fix (61 issues in the tables, the 56 of the first snapshot plus the 5 new ones).

New tickets of 2026-12-06 (found while testing the release):

* #789 pgnPrint diagrams layout (enhancement, **Fix**), table *Features*, cluster *Print mode*.
* #790 `pgnEdit` with `startPlay` and `hideMovesBefore` throws a TypeError (bug, **Open**), table *Bugs*, cluster
  *Start position / hide moves* (together with #116).
* #791 heading of the example `22_movable.html` (documentation, **Fix**), table *Documentation*.
* #792 text of the moves is selected when clicking *Next* in many games (bug, **Open**), table *Bugs*, cluster *Multigame*.
* #793 some NAGs are shown as `$n` (bug, **Open**), table *Bugs*, cluster *NAGs* (together with #83, #415, #786).

Things to remember for the next bunch of fixes:

* #587 (null moves) is still **Open**, although the viewer side is done (PR #787, 1.7.0). Close it, or keep it until the reader
  supports null moves as well (reader #113).
* #127 (npm install) is shown as reopened in GitHub, so it is not closed.
* Notes about the pgn-reader (unreleased changes, `writePgn()` change, open reader tickets), the chore for `.npmrc` / `package.json`
  warnings and the release procedure are in `../../plan-pgn.md` (one level above the repository, not part of it).
* The estimates in the tables are still only from the ticket text, except for the tickets that were checked in code or browser
  during the session.

---

## Summary of the first snapshot (2026-12-05)

The file covers all 56 open issues, each with a link, its kind, and a short summary. Bugs carry T-shirt sizes for reproducing, analysing and fixing. Features and tasks get one overall size.

- **Estimates:** The sizes come only from the ticket text, labels and comment counts. I didn't reproduce anything or read the code, so treat them as a first guess.
- **Bugs:** There are 16 bugs. Suggested starting points:
  - **Multigame and error display:** #477 (switching games throws an error), #339 (an error is not shown in the UI) and #548 (a crash in Android WebView).
  - **Width and layout:** #228 and #350, where `width` and `movesWidth` don't combine correctly.
  - **Theme and piece style:** #344, #345 and #346, which share one root cause in theme and CSS precedence.
  - **Print mode:** #190, #207, #237 and #606 belong together.
  - **Harder:** #121 (Chess960 castling) looks like the hardest bug.
- **Likely closable or answerable:** #127 (npm install; the package is already published), #266, #484 and #92.
- **#415:** It has no label, but it looks like a CSS spacing bug, so it is listed under questions with that note.
- **Next step:** Pick which clusters to start with, then check the code to firm up the estimates for those.

---

Snapshot: 2026-12-05, 56 open issues from https://github.com/mliebelt/pgn-viewer/issues.

**Caveat:** Sizes are estimates from the ticket text only (title, body, labels). I did not reproduce anything or read the code for them. Treat them as a first guess to check together.

Size legend: XS (<1h), S (hours), M (about a day), L (several days), XL (open-ended or architectural).
For bugs: **Repro / Analyse / Fix**. A "?" means the ticket is too vague to judge.

## Suggested clean-up candidates

Small and low risk, so good to do first. (Done in 1.7.0: #128, #228, #339, #344, #345, #346, #350, #477, #548. See the column Status.)

- Bugs: #344, #345, #346 (pieceStyle / theme CSS), #228, #350 (width handling), #339 (missing error in the UI), #477 (multigame switch), #548 (null `parentNode` crash), #128 ('use strict' / undefined config).
- Tasks and docs: #491 (Windows npm install), #566 (tags), #603 (screenshots), #520 (HTML errors in docs).
- Feature requests that look small: #605 (expose currentMove), #482 (go to a move), #608 (load game N from a file), #587 (null move).
- Probably answerable or closable: #266, #484, #92, #127.

## Bugs

| Issue | Status | Summary | Repro / Analyse / Fix |
|---|---|---|---|
| [#121](https://github.com/mliebelt/pgn-viewer/issues/121) | Open | Chess960 castling fails with "No legal move: O-O". Depends on chess.js 960 support, and the ticket has 15 comments. | S / M / L |
| [#128](https://github.com/mliebelt/pgn-viewer/issues/128) | Fix | 'use strict' in the dist bundle, and an undefined variable if the user sets no config. Breaks use as a WebExtension. | S / S / S |
| [#190](https://github.com/mliebelt/pgn-viewer/issues/190) | Fix | `pgnPrint` shows only the last board instead of the intermediate positions. | S / M / M |
| [#207](https://github.com/mliebelt/pgn-viewer/issues/207) | Fix | `pgnPrint` places pieces wrongly in Chromium browsers (Firefox is fine). CSS/layout. | S / M / M |
| [#228](https://github.com/mliebelt/pgn-viewer/issues/228) | Won't fix | Layout `top`: `width` is ignored for the moves panel, and only `boardSize` counts. | XS / S / S |
| [#237](https://github.com/mliebelt/pgn-viewer/issues/237) | Fix | Print mode shows scrollbars at the start, and they vanish on resize. | S / M / S |
| [#322](https://github.com/mliebelt/pgn-viewer/issues/322) | Open | chess.js writes the en passant square in the FEN even when no capture is possible, so it differs from lichess. This is a chess.js behaviour, so it may need a workaround or may be won't-fix. | XS / S / M |
| [#339](https://github.com/mliebelt/pgn-viewer/issues/339) | Fix | With multiple games, an error in game 2 is thrown but not shown in the UI. | XS / S / S |
| [#344](https://github.com/mliebelt/pgn-viewer/issues/344) | Fix | If `pieceStyle` is unset, no pieces are shown. Needs a default. | XS / S / XS |
| [#345](https://github.com/mliebelt/pgn-viewer/issues/345) | Fix | Setting `pieceStyle: merida` cannot override a `wikipedia` set in CSS. | S / M / S |
| [#346](https://github.com/mliebelt/pgn-viewer/issues/346) | Fix | A theme set outside the board wins over one set inside it, depending on CSS order. Same root cause family as #345. | S / M / M |
| [#350](https://github.com/mliebelt/pgn-viewer/issues/350) | Fix | `width` and `movesWidth` combined give the wrong board width, and the moves overlap. Related to #228. | XS / S / S |
| [#477](https://github.com/mliebelt/pgn-viewer/issues/477) | Fix | Switching games in a multigame PGN doesn't reset the board and throws `g is null`. High user impact. | XS / S / S |
| [#520](https://github.com/mliebelt/pgn-viewer/issues/520) | Open | HTML warnings/errors in the docs html files. Not critical. | XS / XS / S |
| [#548](https://github.com/mliebelt/pgn-viewer/issues/548) | Fix | Many-games select crashes in an Android WebView (`parentNode` of null). | M / M / ? |
| [#606](https://github.com/mliebelt/pgn-viewer/issues/606) | Fix | No board when printing the page or in reader mode. Likely the background-image board, so a print CSS fix. Related to #190, #207 and #237. | XS / S / M |
| [#790](https://github.com/mliebelt/pgn-viewer/issues/790) | Open | `pgnEdit` with `startPlay` and `hideMovesBefore` throws `TypeError: Cannot read properties of null (reading 'index')` (example `20_hideMovesBefore.html`, board 3). Related to #116. New, found 2026-12-06. | XS / S / S |
| [#792](https://github.com/mliebelt/pgn-viewer/issues/792) | Open | Many games: text of the moves (move number, move or the whole text) is sometimes selected when clicking *Next*. Not reliably reproducible, idea: `user-select: none` on the buttons. New, found 2026-12-06. | M / M / S |
| [#793](https://github.com/mliebelt/pgn-viewer/issues/793) | Open | Some NAGs are shown as `$n` instead of a symbol (`$8`, `$9`, `$20`, `$21`, `$24`, `$136`), see example `6_nags.html`. Related to #786. New, found 2026-12-06. | XS / S / S |

## Features and enhancements

| Issue | Status | Summary | Size |
|---|---|---|---|
| [#2](https://github.com/mliebelt/pgn-viewer/issues/2) | Open | Guess the Move, a third-party prototype built on the viewer (2015). Probably an idea for a new mode. | L |
| [#19](https://github.com/mliebelt/pgn-viewer/issues/19) | Open | Real-time updates: refresh the view when moves arrive from a backend. Overlaps with #175, #176 and #640. | M |
| [#22](https://github.com/mliebelt/pgn-viewer/issues/22) | Open | Integrate stockfish.js as a local engine for analysis. | XL |
| [#25](https://github.com/mliebelt/pgn-viewer/issues/25) | Open | Let users put the generated divs (board, moves, ...) in their own markup. | L |
| [#57](https://github.com/mliebelt/pgn-viewer/issues/57) | Open | Support the chess variant Horde. Needs a variant-capable chess library. | XL |
| [#83](https://github.com/mliebelt/pgn-viewer/issues/83) | Open | Make NAGs colour-neutral in the edit UI and convert them to the concrete symbol. Overlaps with #786. | M |
| [#107](https://github.com/mliebelt/pgn-viewer/issues/107) | Open | Responsive layout for mobile. Overlaps with #202 and #484. | L |
| [#116](https://github.com/mliebelt/pgn-viewer/issues/116) | Open | Hide moves before a start move (rest of #46). | M |
| [#118](https://github.com/mliebelt/pgn-viewer/issues/118) | Open | More placement options for coordinates and the current marker (left, top, inside, outside). | M |
| [#157](https://github.com/mliebelt/pgn-viewer/issues/157) | Open | Edit tags in edit mode. | L |
| [#175](https://github.com/mliebelt/pgn-viewer/issues/175) | Open | Define a stable external API. Related to #176, #605 and #640. | L |
| [#176](https://github.com/mliebelt/pgn-viewer/issues/176) | Open | Events (moveMade, pgnChanged, ...) for external consumers. Related to #640 and #266. | M |
| [#179](https://github.com/mliebelt/pgn-viewer/issues/179) | Open | Combine board and edit mode into a board editor (arrows, circles, piece setup). | XL |
| [#202](https://github.com/mliebelt/pgn-viewer/issues/202) | Open | Switch layout automatically (left to top) depending on parent width. | M |
| [#223](https://github.com/mliebelt/pgn-viewer/issues/223) | Open | Add a result marker and Result tag when the last move is mate. | S |
| [#233](https://github.com/mliebelt/pgn-viewer/issues/233) | Open | Keyboard bindings to enter and leave variations. | M |
| [#260](https://github.com/mliebelt/pgn-viewer/issues/260) | Open | Better default CSS for variations in inline mode. CSS is already proposed in the ticket. | XS |
| [#268](https://github.com/mliebelt/pgn-viewer/issues/268) | Open | Invisible first move to avoid edge cases (refactoring). Risky. | L |
| [#397](https://github.com/mliebelt/pgn-viewer/issues/397) | Open | Add UCI protocol specifications to the docs and library. Unclear scope. | M |
| [#416](https://github.com/mliebelt/pgn-viewer/issues/416) | Open | Keep the move number and the white move together on one line (no wrapping or justified gap). CSS or HTML structure. | S |
| [#482](https://github.com/mliebelt/pgn-viewer/issues/482) | Open | Programmatically go to a specific move number. | S |
| [#531](https://github.com/mliebelt/pgn-viewer/issues/531) | Open | Dark mode via media query. Can share work with #197. | M |
| [#587](https://github.com/mliebelt/pgn-viewer/issues/587) | Open | Understand null moves. Depends on the pgn-parser and pgn-reader. | M |
| [#605](https://github.com/mliebelt/pgn-viewer/issues/605) | Open | Expose `currentMove` via the public API (a patch is offered by the reporter). | XS |
| [#607](https://github.com/mliebelt/pgn-viewer/issues/607) | Open | Optional buttons to copy the PGN and FEN of the current position. | S |
| [#608](https://github.com/mliebelt/pgn-viewer/issues/608) | Open | Load game number N from a `pgnFile`. | S |
| [#640](https://github.com/mliebelt/pgn-viewer/issues/640) | Open | Event listeners for moves in view mode (`board.onMove`). Duplicate-ish of #176. | M |
| [#394](https://github.com/mliebelt/pgn-viewer/issues/394) | Open | New mode `pgnPlay`: two players over WebRTC with no backend. | XL |
| [#197](https://github.com/mliebelt/pgn-viewer/issues/197) | Open | Add a `colorTheme` setting that only changes colours, separate from `theme` and `pieceStyle`. | M |
| [#789](https://github.com/mliebelt/pgn-viewer/issues/789) | Fix | `pgnPrint`: show diagrams centered on their own line, with the comments and moves after them below. Done in 1.7.0. | S |

## Maintenance, build and tasks

| Issue | Status | Summary | Size |
|---|---|---|---|
| [#127](https://github.com/mliebelt/pgn-viewer/issues/127) | Open | npm install of the library. This is already published as `@mliebelt/pgn-viewer`, so probably closable. | XS |
| [#192](https://github.com/mliebelt/pgn-viewer/issues/192) | Open | Convert piece images to SVG and measure the effect. | M |
| [#491](https://github.com/mliebelt/pgn-viewer/issues/491) | Open | `npm install` fails on Windows because `$npm_execpath` is used in a script. Fix with a cross-platform script. Cannot be tested on Linux, so needs the reporter or CI. | S |
| [#538](https://github.com/mliebelt/pgn-viewer/issues/538) | Open | Evaluate switching from webpack to rollup. | L |
| [#566](https://github.com/mliebelt/pgn-viewer/issues/566) | Open | Add git tags for releases after 1.5.1. | XS |
| [#786](https://github.com/mliebelt/pgn-viewer/issues/786) | Open | Analysis: use the NAG symbols from pgn-reader and pgn-writer instead of an own table. Analysis only, no implementation yet. | S for the analysis |

## Documentation

| Issue | Status | Summary | Size |
|---|---|---|---|
| [#603](https://github.com/mliebelt/pgn-viewer/issues/603) | Open | Redo the screenshots because of the new icons. | S |
| [#791](https://github.com/mliebelt/pgn-viewer/issues/791) | Fix | Example `22_movable.html`: heading said coordsFontSize instead of movable. Done in 1.7.0. | XS |

## Questions and unlabelled issues (probably answer and close)

| Issue | Status | Summary | Note |
|---|---|---|---|
| [#92](https://github.com/mliebelt/pgn-viewer/issues/92) | Open | Hide moves for a "Guess the next move" app. | Related to #2. |
| [#266](https://github.com/mliebelt/pgn-viewer/issues/266) | Open | In React, how do I get the current move and the edited PGN? | Partly answered by #176 and #605. |
| [#415](https://github.com/mliebelt/pgn-viewer/issues/415) | Open | A NAG after a move breaks the line spacing. Looks like a CSS bug (S/S/S). | Probably a bug despite having no label. |
| [#484](https://github.com/mliebelt/pgn-viewer/issues/484) | Open | How to use the viewer on a responsive site. | Docs answer, related to #107. |

## Clusters worth tackling together

- **Layout and width:** #228, #350, #202, #107, #484.
- **Theme and CSS precedence:** #344, #345, #346, #197, #531.
- **Print mode:** #190, #207, #237, #606, #789.
- **Public API and events:** #175, #176, #640, #605, #266, #482, #19.
- **Multigame:** #339, #477, #548, #608, #792.
- **NAGs:** #83, #415, #786, #793.
- **Start position / hide moves:** #116, #790.
- **Guess-the-move family:** #2, #92 (new mode, belongs with the "big new things").
