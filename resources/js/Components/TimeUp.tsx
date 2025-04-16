import { Fragment, useContext } from "react"
import { getNextTurn } from "../utils/Reducers/QuizReducer";
import QuizContext, { QuizDispatchContext } from "../utils/Context/QuizContext";

function TimeUp() {
  const state = useContext(QuizContext);
  const dispatch = useContext(QuizDispatchContext);

  const handleNextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  }

  return (
    <Fragment>
      {
        state.round_type === 'rapid_fire' &&
        <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
          <p className='text-center secondary-font text-2xl mb-8'>Time Up</p>

          <p className='text-center secondary-font text-3xl mb-8'>
            Next turn: Team {getNextTurn(false, state)}
          </p>

          <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Next
          </button>
        </div>
      }
      <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
        <p className='text-center secondary-font text-2xl mb-8'>Time Up</p>

        <p className='text-center secondary-font text-3xl mb-8'>
          Next turn: Team {getNextTurn(false, state)}
        </p>

        <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
          Next
        </button>
      </div>
    </Fragment>
  )
}

export default TimeUp