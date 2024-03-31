// template from https://github.com/ZhangMYihua/useReducer-example
// reducer pattern https://github.com/shlee-mz/quiz/blob/master/src/reducers/QuizReducer.js
import { SET_CURRENT_ANSWER, SET_CURRENT_HISTORY, SET_CURRENT_QUESTION, SET_CURRENT_QUESTION_INDEX, SET_CURRENT_ROUND, SET_CURRENT_SCORE, SET_CURRENT_TIME, SET_CURRENT_WRONG_ANSWERS, SET_PREV_TURN } from "../../types/constants";
type ActionType =
  | { type: 'SET_CURRENT_ANSWER'; payload: number }
  | { type: 'SET_CURRENT_QUESTION'; payload: string }
  | { type: 'SET_CURRENT_ROUND'; payload: string }
  | { type: 'SET_CURRENT_QUESTION_INDEX'; payload: number }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_CURRENT_WRONG_ANSWERS'; payload: number[] }
  | { type: 'SET_CURRENT_SCORE'; payload: GameStateT['score'] }
  | { type: 'SET_CURRENT_HISTORY'; payload: GameStateT['history'] }
  | { type: 'SET_PREV_TURN'; payload: string };

export default function quizReducer(state: GameStateT, action: ActionTypeT): GameStateT {
  switch (action.type) {
    case SET_CURRENT_ANSWER:
      return {
        ...state,
        answer_index: action.payload,
      };

    case SET_CURRENT_QUESTION:
      return {
        ...state,
        question: action.payload
      };

    case SET_CURRENT_ROUND:
      return {
        ...state,
        question: action.payload
      };

    case SET_CURRENT_QUESTION_INDEX:
      return {
        ...state,
        current_question_index: action.payload,
      };

    case SET_CURRENT_TIME:
      return {
        ...state,
        time: action.payload,
      };

    case SET_CURRENT_WRONG_ANSWERS:
      return {
        ...state,
        wrong_answers: action.payload,
      };

    case SET_CURRENT_SCORE:
      return {
        ...state,
        score: action.payload,
      };

    case SET_CURRENT_HISTORY:
      return {
        ...state,
        history: action.payload,
      };

    case SET_PREV_TURN:
      return {
        ...state,
        prev_turn: action.payload,
      };
    default:
      return state;
  }
}