// template from https://github.com/ZhangMYihua/useReducer-example
// reducer pattern https://github.com/shlee-mz/quiz/blob/master/src/reducers/QuizReducer.js

import { PASSED_POINT, POINT, RAPID_FIRE_POINT } from "resources/js/types/constants";

export default function quizReducer(state: GameStateT, action: ActionTypeT): GameStateT {
  let roundType = state.round_type;
  const point = roundType === 'rapid_fire' ? RAPID_FIRE_POINT : state.passed_turn ? PASSED_POINT : POINT;

  switch (action.type) {
    case 'START_GAME':
      return {
        ...state,
        questionData: action.payload.questionData,
        question: action.payload.question,
        answer: action.payload.answer,

        round_name: action.payload.round_name,
        round_type: action.payload.round_type,
        total_question: action.payload.total_question,
        options: action.payload.options,
        can_go_back: false,
      };

    case 'CORRECT_ANSWER':
      return {
        ...state,
        wrong_answers: [],
        score: {
          ...state.score,
          [state.turn]: state.score[state.turn as keyof typeof state.score] + point,
        },
        current_question_index: state.round_type === 'rapid_fire' ? state.current_question_index + 1 : state.current_question_index,
        time: state.round_type === 'rapid_fire' ? RAPID_FIRE_POINT : state.passed_turn ? PASSED_POINT : POINT,
        turn: state.round_type == 'rapid_fire' ? getRapidTurn(state) : state.turn,
        history: {
          ...state.history,
          is_correct: true,
          turn: state.turn,
          point,
        },
        passed_turn: 0,
        prev_turn: state.turn,
        modal: {
          is_open: roundType == 'rapid_fire' ? state.current_question_index + 1 === state.total_question : true,
          type: handleModal(state)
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
        prev_turn: state.turn,
        resetKey: state.resetKey + 1,
        passed_turn: state.passed_turn + 1,
        time: roundType === 'rapid_fire' ? state.time : [30, 20, 10][state.passed_turn],
        turn: roundType == 'rapid_fire' ? getRapidTurn(state) : getNextTurn(false, state),
        modal: {
          is_open: state.wrong_answers.length == 3 || state.passed_turn == 3,
          type: 'revealAnswer'
        }
      };

    case 'NEXT_QUESTION':
      return {
        ...state,
        question: state.questionData[state.round - 1].questions[state.current_question_index].question,
        answer: state.questionData[state.round - 1].questions[state.current_question_index].answer,
        options: state.questionData[state.round - 1].questions[state.current_question_index].options,
        current_question_index: state.current_question_index + 1,
        can_go_back: state.current_question_index > 0,
        resetKey: state.resetKey + 1,
        time: roundType === 'rapid_fire' ? state.time : 60,
        turn: getNextTurn(true, state),
        modal: {
          is_open: (state.current_question_index + 1) === state.total_question ? true : false,
          type: handleModal(state)
        },
        prev_turn: state.turn,
        passed_turn: 0,
        wrong_answers: [],
        history: {
          is_correct: false,
          turn: '',
          point: 0,
          wrong_answer_index: 0,
          passed_turn: 0,
        }
      };

    case 'NEXT_ROUND':
      return {
        ...state,
        time: 60,
        resetKey: 0,
        modal: {
          is_open: true,
          type: 'roundOver',
        }
      };

    case 'NEW_ROUND':
      return {
        ...state,
        round: state.round + 1,
        round_name: state.questionData[state.round].round_name,
        round_type: state.questionData[state.round].type,
        total_question: state.questionData[state.round - 1].total_questions,
        current_question_index: 0,
        can_go_back: false,
        time: 60,
        turn: getNextTurn(true, state),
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
        }
      }
    case 'NEXT_RAPID_TURN':
      return {
        ...state,
        turn: getRapidTurn(state),
        modal: {
          is_open: false,
          type: '',
        }
      }

    case 'TIME_UP':
      return {
        ...state,
        passed_turn: state.passed_turn + 1,
        turn: getNextTurn(false, state),
        history: {
          ...state.history,
          passed_turn: state.passed_turn + 1,
        },
        resetKey: state.resetKey + 1,
        time: roundType === 'rapid_fire' ? state.time : [30, 20, 10][state.passed_turn],
        modal: {
          is_open: true,
          type: 'timeUp'
        }
      }

    case 'PASS_TURN':
      return {
        ...state,
        passed_turn: state.passed_turn + 1,
        turn: getNextTurn(false, state),
        history: {
          ...state.history,
          passed_turn: state.passed_turn + 1,
        },
        resetKey: state.resetKey + 1,
        time: roundType === 'rapid_fire' ? state.time : [30, 20, 10][state.passed_turn],
        modal: {
          is_open: state.passed_turn === 3,
          type: 'revealAnswer'
        }
      }
    default:
      return state;
  }
}

const handleModal = (state: GameStateT) => {
  if (state.round === state.questionData.length && (state.current_question_index + 1) === state.total_question) {
    return 'gameOver'
  }
  if ((state.current_question_index + 1) === state.total_question) {
    return 'roundOver'
  }
  if (state.round_type !== 'rapid_fire') {
    return 'correct'
  }
  return ''
}

const getRapidTurn = (gameState: GameStateT) => {
  const turn = gameState.turn;
  const questions = gameState.total_question;
  const perQuestion = questions / 4;

  if (perQuestion <= (gameState.current_question_index + 1) && turn === 'A') {
    return 'B'
  } else if ((perQuestion * 2) <= (gameState.current_question_index + 1) && turn === 'B') {
    return 'C'
  } else if ((perQuestion * 3) <= (gameState.current_question_index + 1) && turn === 'C') {
    return 'D'
  } else {
    return turn
  }
}

export const getNextTurn = (isNewQuestion: boolean, gameState: GameStateT) => {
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