// template from https://github.com/ZhangMYihua/useReducer-example
// reducer pattern https://github.com/shlee-mz/quiz/blob/master/src/reducers/QuizReducer.js

import { PASSED_POINT, POINT, RAPID_FIRE_POINT } from "resources/js/types/constants";

export default function quizReducer(state: GameStateT, action: ActionTypeT): GameStateT {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...state,
        question: action.payload.question,
        answer: action.payload.answer,

        round: action.payload.round,
        round_name: action.payload.round_name,
        round_type: action.payload.round_type,
        total_question: action.payload.total_question,
        current_question_index: 1,
        options: action.payload.options,
        can_go_back: false,
        time: action.payload.time,
      };

    case 'CORRECT_ANSWER':
      const roundType = state.round_type;
      const point = roundType === 'rapid_fire' ? RAPID_FIRE_POINT : state.passed_turn ? PASSED_POINT : POINT;

      return {
        ...state,
        score: {
          ...state.score,
          [state.turn]: state.score[state.turn as keyof typeof state.score] + point,
        },
        // turn: getNextTurn(true, state),
        history: {
          ...state.history,
          is_correct: true,
          turn: state.turn,
          point,
        },
        modal: {
          is_open: true,
          type: 'correct',
        }
      };

    case 'WRONG_ANSWER':
      return {
        ...state,
        wrong_answers: [...state.wrong_answers, action.payload],
        history: {
          ...state.history,
          is_correct: false,
          wrong_answer_index: action.payload,
        },
        turn: getNextTurn(false, state),
      };

    default:
      return state;
  }
}

const getNextTurn = (isNewQuestion: boolean, gameState: GameStateT) => {
  const turn = (isNewQuestion && gameState.prev_turn) ? gameState.prev_turn : gameState.turn;
  if (gameState.round % 2 !== 0 || gameState.round_type == 'rapid_fire') {
    if (turn === 'A') {
      return 'B'
    } else if (turn === 'B') {
      return 'C'
    } else if (turn === 'C') {
      return 'D'
    } else {
      return 'A'
    }
  } else {
    if (turn === 'D') {
      return 'C'
    } else if (turn === 'C') {
      return 'B'
    } else if (turn === 'B') {
      return 'A'
    } else {
      return 'D'
    }
  }
}