/* =====================================================================
   THE OPENING LINES. This is the file to edit to add or change a line.

   id     a short unique name (your progress is saved under it, so don't
          change it once you've started practising)
   group  the variation it belongs to
   name   what White does that makes this line different
   moves  the whole line, ending on a move by Black
   plan   what to aim for once the line is over
   why    the reason for each BLACK move, by move number

   If two lines share the same early moves, only explain them once: the
   app finds the explanation by itself whenever the position is the same.
   Black must always answer the same position with the same move.
   ===================================================================== */

export const LINES = [
  {
    id: "classical-main",
    group: "Classical",
    name: "Main line with h4-h5",
    moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O Be7",
    plan: "You're solid, with no weak pawns. Castle, then break with ...c5 to challenge White's centre.",
    why: {
      1: "This prepares ...d5 with a pawn ready to recapture. Unlike ...e6, it leaves the light-squared bishop free to come out.",
      2: "Hit the centre straight away. If White takes, you take back with the c-pawn and keep a pawn in the middle.",
      3: "White has protected the e4 pawn, so trade it off. That clears the centre and gives your light-squared bishop an open diagonal.",
      4: "The bishop comes out with tempo, attacking the knight. Get it outside the pawn chain before you play ...e6.",
      5: "The knight hit your bishop. On g6 it stays on the good diagonal and helps cover the kingside.",
      6: "White wants h5, which would trap the bishop. This gives it an escape square on h7.",
      7: "This stops White's knight jumping into e5, and gets ready to support your other knight on f6.",
      8: "This is the square you made with ...h6. The bishop is safe and still controls the long diagonal.",
      9: "Trade it off. White's bishop on d3 was a good attacker, and swapping pieces eases your slightly cramped position.",
      10: "Now the bishop is gone, you can close the diagonal. This opens the way for your f8 bishop and holds d5.",
      11: "Bring the knight to its best square. The one on d7 backs it up, so a trade on f6 won't damage your pawns.",
      12: "A safe, flexible square. Your king is one move from castling."
    }
  },
  {
    id: "classical-bf4",
    group: "Classical",
    name: "White plays 11.Bf4",
    moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bf4 Qa5+ Bd2 Bb4 c3 Be7",
    plan: "Play ...Ngf6 and castle. White has been nudged into c3, which loosens the queenside if they castle there.",
    why: {
      11: "The bishop is strong on f4. This check makes White deal with it now, usually by stepping back to d2.",
      12: "White's bishop is attacking your queen. Block it with a bishop that wants to develop anyway.",
      13: "The bishop was attacked, so drop back. White's c3 pawn now blocks the line to your queen, and you've lost nothing."
    }
  },
  {
    id: "classical-quiet",
    group: "Classical",
    name: "Quiet line without h4",
    moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 Nd7 Bd3 e6 O-O Ngf6 Re1 Be7 c4 O-O",
    plan: "Both sides are developed. Look for ...c5 to take on White's d4 and c4 pawns.",
    why: {
      6: "The same idea as in the main line: stop Ne5 and prepare ...Ngf6. White hasn't played h4, so ...h6 can wait.",
      7: "Let White trade on g6 if they like. You'd recapture with the h-pawn and open a file for your rook.",
      8: "Natural development, with the d7 knight in support.",
      9: "Get ready to castle. Now that White has a rook on the e-file, don't leave your king there.",
      10: "King safe, all minor pieces out. The opening has gone well."
    }
  },
  {
    id: "advance-short",
    group: "Advance",
    name: "Short system, Nf3 and Be2",
    moves: "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7 O-O Nbc6 Bb5 a6 Bxc6+ bxc6 c4 Qd7",
    plan: "Move the e7 knight, develop the f8 bishop and castle. You have the bishop pair to look forward to.",
    why: {
      3: "White closed the centre, so get the bishop out before ...e6 locks it in.",
      4: "Support d5 and open the f8 bishop's diagonal. Your light-squared bishop is already outside.",
      5: "Attack the base of White's pawn chain. In the Advance, ...c5 is your main way to fight back.",
      6: "Trade in the centre. White loses the d4 pawn that was holding up e5.",
      7: "White's knight is attacking your bishop. If they take on f5, this knight takes back.",
      8: "Develop and challenge the strong knight on d4. The e5 pawn feels the pressure too.",
      9: "White has pinned the c6 knight. Ask the bishop right away whether it will trade or retreat.",
      10: "Take back with the b-pawn. It strengthens d5, and White has given up a bishop for a knight.",
      11: "The queen protects c6 and keeps your centre together."
    }
  },
  {
    id: "advance-bd3",
    group: "Advance",
    name: "White trades bishops with Bd3",
    moves: "e4 c6 d4 d5 e5 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Qb6 O-O Qa6 Qd1 c5 c3 cxd4 cxd4 Ne7",
    plan: "Bring your knights to c6 and f5 to press on d4. White has lost the bishop that guarded the light squares.",
    why: {
      4: "Happily trade. White's pawns sit on dark squares, so their light-squared bishop was their better one.",
      5: "With the bishops gone, make a solid pawn chain and open the f8 bishop's diagonal.",
      6: "The queen eyes b2 and d4, and is on its way to a6.",
      7: "Offer a queen trade on the light squares White has just weakened. It also takes the sting out of any attack.",
      8: "White avoided the trade and lost time. Now play the key break against d4.",
      9: "Open the c-file and leave White with a d4 pawn to look after.",
      10: "This knight is heading for f5, where it attacks d4."
    }
  },
  {
    id: "advance-tal",
    group: "Advance",
    name: "Tal variation, 4.h4",
    moves: "e4 c6 d4 d5 e5 Bf5 h4 h5 c4 e6 Nc3 dxc4 Bxc4 Nd7 Nge2 Be7 Ng3 Bg6",
    plan: "Use the d5 square: bring a knight there through b6 or e7. White's h4 pawn is a target.",
    why: {
      4: "White wants g4 followed by h5 to trap your bishop. This stops g4 for now.",
      5: "Hold d5 firmly and open the f8 bishop's diagonal.",
      6: "Take on c4 to leave White's d4 pawn without a neighbour, and to free d5 for your pieces.",
      7: "Develop and keep an eye on e5. From here the knight can go to b6, hitting the c4 bishop.",
      8: "Develop with a threat: this bishop looks straight at the h4 pawn.",
      9: "The knight attacked your bishop. On g6 it is safe and still protects h5."
    }
  },
  {
    id: "advance-g4",
    group: "Advance",
    name: "Sharp attack, 4.Nc3 and 5.g4",
    moves: "e4 c6 d4 d5 e5 Bf5 Nc3 e6 g4 Bg6 Nge2 c5 h4 h5 Nf4 Bh7 Nxh5 Nc6",
    plan: "Take on d4 and go for the centre. White has spent many moves on the kingside and their king is exposed.",
    why: {
      4: "Stay with the usual setup. Your bishop has g6 to go to if White plays g4.",
      5: "The only good retreat. It looks awkward, but g4 has also weakened White's own king.",
      6: "When White attacks on the side, hit back in the centre. Don't get stuck defending.",
      7: "You must stop h5, which would trap the bishop on g6.",
      8: "White's knight attacked the bishop. On h7 it stays on its diagonal.",
      9: "Let the h-pawn go. White's knight has left the defence of d4, so pile up on that pawn at once."
    }
  },
  {
    id: "exchange-main",
    group: "Exchange",
    name: "Main line with Bd3 and Bf4",
    moves: "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7 Nd2 e6 Ngf3 Bxf3 Nxf3 Bd6 Bxd6 Qxd6",
    plan: "Castle, then push ...b5-b4 to attack White's c3 pawn. This is called the minority attack.",
    why: {
      3: "Take back with the c-pawn. You swap a wing pawn for a centre pawn and get the half-open c-file.",
      4: "Develop and attack d4, so White has to spend a move protecting it.",
      5: "A natural square: it guards d5 and controls e4.",
      6: "Get the bishop out before ...e6. Here it makes it awkward for White to bring out the g1 knight.",
      7: "White's queen attacks b7. This protects it and keeps your pieces working together.",
      8: "Your bishop is already outside, so now you can support d5 and free the other one.",
      9: "Trade before White can bother the bishop. It has done its job.",
      10: "Offer to swap White's best bishop, the one that controls e5.",
      11: "Take back with the queen, which lands on a strong central square."
    }
  },
  {
    id: "exchange-nf3",
    group: "Exchange",
    name: "Simple development, Nf3 and Bb5",
    moves: "e4 c6 d4 d5 exd5 cxd5 Nf3 Nc6 Bb5 e6 O-O Bd6 c3 Ne7 Re1 O-O",
    plan: "Play ...Bd7 or ...a6, then use the c-file and ...b5-b4 for queenside play.",
    why: {
      4: "Develop and put pressure on d4.",
      5: "Protect d5 and get ready to develop the other bishop and castle.",
      6: "An active square, pointing at White's king.",
      7: "This backs up the c6 knight, so White can't damage your pawns by trading there.",
      8: "Get the king safe. You're level and comfortable."
    }
  },
  {
    id: "panov-main",
    group: "Panov",
    name: "Main line, White takes on d5",
    moves: "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2 Nc6 Bd3 O-O O-O Be7",
    plan: "White's d4 pawn has no neighbours to protect it. Block it, trade pieces and make it a target.",
    why: {
      4: "Add a defender to d5. White is trying to break up your centre.",
      5: "Support d5 again and open the way for the f8 bishop.",
      6: "Pin the c3 knight. That takes away one of the pieces attacking d5.",
      7: "Take back with the knight. It sits right in front of White's isolated d4 pawn, which is a great square.",
      8: "Develop with pressure on d4, the weak point in White's position.",
      9: "Finish getting your king safe before anything opens up.",
      10: "The pin is over, so bring the bishop back to protect your kingside. You keep up the pressure on d4."
    }
  },
  {
    id: "panov-bd3",
    group: "Panov",
    name: "White plays 7.Bd3",
    moves: "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 Bd3 dxc4 Bxc4 O-O O-O b6 Bg5 Bb7",
    plan: "Play ...Nbd7 and ...Rc8. Your bishop on b7 and a knight on d5 will hold back White's d4 pawn.",
    why: {
      7: "White just moved this bishop, so take now. It has to move a second time to win the pawn back.",
      8: "Get castled while White is recapturing.",
      9: "Your e6 pawn blocks the c8 bishop, so open another diagonal for it.",
      10: "The bishop controls d5 and e4, the key squares in this kind of position."
    }
  },
  {
    id: "two-knights-main",
    group: "Two Knights",
    name: "White plays 6.d4",
    moves: "e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nf6 Bd3 dxe4 Nxe4 Nxe4 Qxe4 Nd7 c3 Nf6",
    plan: "Play ...Bd6 or ...Be7 and castle. White has two bishops, but your position has no weaknesses.",
    why: {
      2: "The same plan as always: challenge e4 at once.",
      3: "Pin the knight. The usual ...dxe4 and ...Bf5 is riskier here, because White's f3 knight can jump to e5 quickly.",
      4: "Take the knight. Going back to h5 lets White chase the bishop with g4.",
      5: "Build a solid wall on light squares. With your light bishop gone, pawns on c6, d5 and e6 make sense.",
      6: "Develop and put more pressure on e4.",
      7: "White is ready to push e5, so clear the tension first.",
      8: "Trade a pair of knights. White has the bishop pair, so fewer pieces on the board suits you.",
      9: "Get ready to bring this knight to f6, where it will hit the queen.",
      10: "Develop with tempo: White's queen has to move again."
    }
  },
  {
    id: "two-knights-d3",
    group: "Two Knights",
    name: "Slower plan with 6.d3",
    moves: "e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d3 Nf6 Bd2 Nbd7 O-O-O Bb4",
    plan: "White has castled long, so think about attacking there with ...Qa5 and pushing your b-pawn.",
    why: {
      6: "Develop and keep an eye on e4 and d5.",
      7: "Support the f6 knight, so that a push to e5 won't trouble you.",
      8: "Put pressure on the c3 knight, which is close to White's king."
    }
  },
  {
    id: "fantasy-main",
    group: "Fantasy",
    name: "Main line, 5.Nf3",
    moves: "e4 c6 d4 d5 f3 dxe4 fxe4 e5 Nf3 Bg4 Bc4 Nd7 c3 Ngf6 O-O Bd6",
    plan: "Castle and keep pressing on d4 and e4. White has a big centre but it needs a lot of protection.",
    why: {
      3: "White's f3 has weakened their king. Open things up to take advantage.",
      4: "Strike at d4. If White grabs on e5, the check on h4 is very strong.",
      5: "Pin the knight that protects d4 and guards the h4 square.",
      6: "Protect e5 and get ready for ...Ngf6.",
      7: "Develop and attack the e4 pawn.",
      8: "Protect e5 again and prepare to castle."
    }
  },
  {
    id: "fantasy-greedy",
    group: "Fantasy",
    name: "Punish the mistake 5.dxe5",
    moves: "e4 c6 d4 d5 f3 dxe4 fxe4 e5 dxe5 Qh4+ g3 Qxe4+ Qe2 Qxh1 Nf3 Bg4",
    plan: "You're a rook up. Watch out for your queen in the corner, develop quickly and trade pieces.",
    why: {
      5: "White's king has no f-pawn to shield it. This check either drags the king out or wins material.",
      6: "This checks the king and attacks the rook on h1 at the same time.",
      7: "Take the rook.",
      8: "White wants to trap your queen. Develop and pin the f3 knight to the queen on e2."
    }
  },
  {
    id: "accelerated-panov",
    group: "Other tries",
    name: "Accelerated Panov, 2.c4",
    moves: "e4 c6 c4 d5 exd5 cxd5 cxd5 Nf6 Nc3 Nxd5 Nf3 Nc6 Bb5 e6 O-O Be7 d4 O-O",
    plan: "This is just like the Panov: White has an isolated d4 pawn. Block it and trade pieces.",
    why: {
      2: "Play it anyway. You have enough support to win the pawn back.",
      3: "Take back with the c-pawn, as in the Exchange.",
      4: "Don't rush to take with the queen, because Nc3 would chase it. The knight will win the pawn back.",
      5: "You've won the pawn back, with a knight on a strong central square.",
      6: "Develop and control d4.",
      7: "Support the d5 knight and open the f8 bishop's diagonal.",
      8: "Get ready to castle, which also ends any trouble from the pin on c6.",
      9: "King safe, and White's d4 pawn is a long-term target."
    }
  },
  {
    id: "kings-indian-attack",
    group: "Other tries",
    name: "King's Indian Attack, 2.d3",
    moves: "e4 c6 d3 d5 Nd2 e5 Ngf3 Bd6 g3 Nf6 Bg2 O-O O-O Re8 Re1 Nbd7",
    plan: "You own the centre. Gain space on the queenside with ...a5 and ...b5, and keep e5 well protected.",
    why: {
      2: "White is playing quietly, so take your share of the centre.",
      3: "White hasn't played d4, so take the space yourself with two centre pawns.",
      4: "Protect the e5 pawn and develop.",
      5: "Develop and put pressure on e4.",
      6: "Get the king safe early.",
      7: "Give e5 more support and line up against White's e4 pawn.",
      8: "Protect e5 once more. Your centre is now rock solid."
    }
  }
];
