export const ROUND_TIME = 60;

export const initialGameState: GameStateT = {
  round: 1,
  round_name: '',
  round_type: 'multiple_choice',

  question: '',
  questionData: [],
  question_image: null,
  total_question: 8,
  current_question_index: 0,
  options: ['', '', '', ''],
  can_go_back: false,

  turn: 'A',
  prev_turn: '',
  passed_turn: 0,

  answer: '',
  wrong_answers: [] as number[],

  time: ROUND_TIME,
  resetKey: 0,

  score: {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
  },
  history: {
    is_correct: false,
    turn: '',
    point: 0,
    wrong_answer_index: 0,
    passed_turn: 0,
  },

  modal: {
    is_open: false,
    type: '',
  },

  // dispatch: ({ type: ActionTypeT, payload: any }) => {
  //   // Implementation of dispatch function
  // },
}