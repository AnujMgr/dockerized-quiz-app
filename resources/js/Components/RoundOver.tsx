import { useContext } from "react";
import QuizContext, { QuizDispatchContext } from "../utils/Context/QuizContext";

function RoundOver() {
  const state = useContext(QuizContext);
  const dispatch = useContext(QuizDispatchContext);

  const handleNewRound = () => {
    dispatch({ type: 'NEW_ROUND' })
  }

  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
      <p className='text-center secondary-font text-2xl mb-8'>Round Over</p>

      <p className='text-left text-xl font-semibold mb-4'>Current Standings</p>

      <div className='flex justify-between'>
        <div className='flex gap-4 flex-col'>
          <p className='text-lg font-semibold'>Team A</p>
          <p className='text-lg font-semibold'>Team B</p>
          <p className='text-lg font-semibold'>Team C</p>
          <p className='text-lg font-semibold'>Team D</p>
        </div>

        <div className='flex gap-4 flex-col'>
          <p className='text-lg font-semibold'>{state.score.A}</p>
          <p className='text-lg font-semibold'>{state.score.B}</p>
          <p className='text-lg font-semibold'>{state.score.C}</p>
          <p className='text-lg font-semibold'>{state.score.D}</p>
        </div>
      </div>

      <button onClick={() => handleNewRound()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
        Next Round
      </button>
    </div>
  )
}

export default RoundOver