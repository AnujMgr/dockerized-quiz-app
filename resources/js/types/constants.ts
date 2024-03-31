export const SET_CURRENT_ANSWER = 'SET_CURRENT_ANSWER';
export const SET_CURRENT_QUESTION = 'SET_CURRENT_QUESTION';
export const SET_CURRENT_ROUND = 'SET_CURRENT_ROUND';
export const SET_CURRENT_TURN = 'SET_CURRENT_TURN';
export const SET_CURRENT_QUESTION_INDEX = 'SET_CURRENT_QUESTION_INDEX';
export const SET_CURRENT_TIME = 'SET_CURRENT_TIME';
export const SET_CURRENT_WRONG_ANSWERS = 'SET_CURRENT_WRONG_ANSWERS';
export const SET_CURRENT_SCORE = 'SET_CURRENT_SCORE';
export const SET_CURRENT_HISTORY = 'SET_CURRENT_HISTORY';
export const SET_PREV_TURN = 'SET_PREV_TURN';

export const SET_CURRENT_MODAL = 'SET_CURRENT_MODAL';
export const SET_CURRENT_MODAL_CONTENT = 'SET_CURRENT_MODAL_CONTENT';
export const SET_CURRENT_MODAL_TITLE = 'SET_CURRENT_MODAL_TITLE';
export const SET_CURRENT_MODAL_OPEN = 'SET_CURRENT_MODAL_OPEN';
export const SET_CURRENT_MODAL_CLOSE = 'SET_CURRENT_MODAL_CLOSE';


export type ActionType =
  | { type: 'SET_CURRENT_ANSWER'; payload: number }
  | { type: 'SET_CURRENT_QUESTION'; payload: string }
  | { type: 'SET_CURRENT_ROUND'; payload: string }
  | { type: 'SET_CURRENT_QUESTION_INDEX'; payload: number }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_CURRENT_WRONG_ANSWERS'; payload: number[] }
  | { type: 'SET_CURRENT_SCORE'; payload: GameStateT['score'] }
  | { type: 'SET_CURRENT_HISTORY'; payload: GameStateT['history'] }
  | { type: 'SET_PREV_TURN'; payload: string };
