export type ActionType =
  | { type: 'CORRECT_ANSWER'; payload: any }
  | { type: 'WRONG_ANSWER'; payload: any }
  | { type: 'NEXT_QUESTION'; payload: any }
  | { type: 'REVERT_BACK'; payload: any }
  | { type: 'NEXT_ROUND'; payload: any }
  | { type: 'PASS_TURN'; payload: any }
  | { type: 'NEXT_RAPID_TURN'; payload: any }

export const POINT = 10;
export const PASSED_POINT = 5;
export const RAPID_FIRE_POINT = 5;

export const ROUND_TIME = 60;
export const PASSED_TIME = [30, 20, 10];