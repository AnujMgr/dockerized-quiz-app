import { createContext } from 'react';
import { initialGameState } from '../state';

const QuizContext = createContext<GameStateT>(initialGameState);

export default QuizContext;