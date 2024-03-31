
export enum ActionType {
  AddPlayer,
  ResetGame,
}

export interface SetAnswer {
  type: string;
  payload: {
    answer: string;
    turn: string;
  }
}

export interface ResetGame {
  type: ActionType.ResetGame;
}

export type GameActions = SetAnswer | ResetGame;