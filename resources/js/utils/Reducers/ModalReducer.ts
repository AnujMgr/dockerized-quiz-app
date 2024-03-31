import { SET_CURRENT_ANSWER } from "../../types/constants";

export default function modalReducer({ state, action }: { state: any, action: any }) {
  switch (action.type) {
    case SET_CURRENT_ANSWER:
      return {
        ...state,
        currentAnswer: action.currentAnswer,
      };
  }
}