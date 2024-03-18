interface GameStateT {
  round: number;
  current_question: number;
  turn: string;
  passed_turn: number;
  time: number;
  score: {
    A: number;
    B: number;
    C: number;
    D: number;
  };
}

// round: 1,
// round_name: 'Physics Round',
// round_description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
// current_question: 1,
// turn: 'A',
// passed_turn: 0,
// time: ROUND_TIME,
// score: {
//     A: 0,
//     B: 0,
//     C: 0,
//     D: 0,
// }