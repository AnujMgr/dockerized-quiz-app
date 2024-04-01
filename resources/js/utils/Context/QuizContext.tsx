import { createContext } from 'react';
import { initialGameState } from '../state';

const QuizContext = createContext<GameStateT>(initialGameState);
export const QuizDispatchContext = createContext<React.Dispatch<ActionTypeT>>(() => { });


export default QuizContext;