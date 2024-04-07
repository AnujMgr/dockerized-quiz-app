// import { ActionType } from "./constants";

interface GameStateT {
  round: number;
  round_name: string;
  round_type: 'multiple_choice' | 'rapid_fire';

  questionData: QuestionT[];
  question: string;
  options: string[];
  answer: string;
  total_question: number;
  question_image: string | null;
  current_question_index: number;

  wrong_answers: Array<number>;
  can_go_back: boolean;

  turn: string;
  prev_turn: string;
  passed_turn: number;

  time: number;
  resetKey: number; // Key to reset the timer

  score: {
    A: number;
    B: number;
    C: number;
    D: number;
  };
  history: {
    is_correct: boolean;
    turn: string;
    point: number;
    wrong_answer_index: number;
    passed_turn: number;
  },
  modal: {
    is_open: boolean;
    type: '' | 'correct' | 'roundOver' | 'timeUp' | 'newRound' | 'gameOver' | 'revealAnswer' | 'nextRapidFire';
  }

  // dispatch: React.Dispatch<ActionTypeT>; // Dispatcher function for state updates
}

interface QuestionT {
  round: number;
  type: 'multiple_choice' | 'rapid_fire';
  round_name: string;
  round_description: string;
  total_questions: number;
  questions: Array<QuestionItemT>;
}

interface QuestionItemT {
  question: string;
  options: Array<string>;
  answer: string;
  image: string;
}

interface ActionTypeT {
  type: string;
  payload?: any; // Optional payload for the action
}

// export type ActionType =
//   | { type: 'SET_CURRENT_ANSWER'; payload: number }
//   | { type: 'SET_CURRENT_QUESTION'; payload: string }
//   | { type: 'SET_CURRENT_ROUND'; payload: string }
//   | { type: 'SET_CURRENT_QUESTION_INDEX'; payload: number }
//   | { type: 'SET_CURRENT_TIME'; payload: number }
//   | { type: 'SET_CURRENT_WRONG_ANSWERS'; payload: number[] }
//   | { type: 'SET_CURRENT_SCORE'; payload: GameStateT['score'] }
//   | { type: 'SET_CURRENT_HISTORY'; payload: GameStateT['history'] }
//   | { type: 'SET_PREV_TURN'; payload: string };
