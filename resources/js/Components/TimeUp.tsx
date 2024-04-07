import { useContext } from "react"
import { QuizDispatchContext } from "../utils/Context/QuizContext";

function TimeUp() {
  const dispatch = useContext(QuizDispatchContext);

  const handleNextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  }

  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
      <p className='text-center secondary-font text-2xl mb-8'>Time Up</p>

      <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
        Next
      </button>
    </div>
  )
}

export default TimeUp