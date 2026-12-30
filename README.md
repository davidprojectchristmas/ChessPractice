# ChessPractice
Practice chess openings. First up: the **Caro-Kann Defence**, playing as Black.

- **Learn**: shows each move and why it's played.
- **Practise**: play a line from memory. A wrong move shows the answer and the reason, then you start again.
- **Surprise mix**: White picks a line and doesn't tell you which.

Plain HTML, CSS and JavaScript, with nothing to build. It works offline after the first visit.

## Changing things
- Opening lines and explanations: `js/lines.js`
- Colours: the top of `css/style.css`
- After **any** change, bump the version in `sw.js` (`caro-kann-v1` to `caro-kann-v2`), or devices keep the old files.

## Putting it online
On GitHub: Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

## Credits
- Chess pieces by Cburnett and Rfc1394 (Wikimedia Commons), adapted by shaack for cm-chessboard, CC BY-SA 3.0
- [chess.js](https://github.com/jhlywa/chess.js) for the chess rules (BSD 2-Clause)
- Young Serif and Figtree fonts (SIL Open Font License)

Licence texts are in `licenses/`.
