import { useContext } from "react";
import QuizContext, { QuizDispatchContext } from "../utils/Context/QuizContext";

function ShowAnswer() {
  // { handleNext, gameState, answer }: { handleNext: () => void, gameState: GameStateT, answer: string }
  const state = useContext(QuizContext);
  const dispatch = useContext(QuizDispatchContext);

  const handleNext = () => {
    if (state.current_question_index == state.questionData[state.round - 1].questions.length - 1) {
      dispatch({ type: 'NEXT_ROUND' });
    } else {
      dispatch({ type: 'NEXT_QUESTION' });
    }
  }

  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
      <p className='text-center secondary-font text-lg mb-6'> The correct answer is </p>
      <p className='text-center secondary-font text-3xl mb-8'> {state.answer} </p>

      {
        state.current_question_index == state.questionData[state.round - 1].questions.length - 1 ?
          <button onClick={() => handleNext()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Next Round
          </button>
          :
          <button onClick={() => handleNext()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Next
          </button>
      }
    </div>
  )
}

export default ShowAnswer