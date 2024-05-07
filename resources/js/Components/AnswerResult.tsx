import { useContext } from "react";
import QuizContext, { QuizDispatchContext } from "../utils/Context/QuizContext";
import { getNextTurn } from "../utils/Reducers/QuizReducer";

function AnswerResult() {
  const state = useContext(QuizContext);
  const dispatch = useContext(QuizDispatchContext);
  const handleNext = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  }

  const nextRound = () => {
    dispatch({ type: 'NEXT_ROUND' });
  }

  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>

      <p className='text-center secondary-font text-2xl mb-8'>
        Correct!
      </p>

      <p className='text-center secondary-font text-3xl mb-8'>
        Next: Team {getNextTurn(false, state)}
      </p>
      {
        (state.current_question_index + 1) == (state.questionData[state.round - 1].questions.length) ?
          <button onClick={() => nextRound()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Show Score
          </button>
          :
          <button onClick={() => handleNext()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Next
          </button>
      }
    </div>
  )
}

export default AnswerResult