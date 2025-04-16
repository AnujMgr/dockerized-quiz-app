import React, { useContext } from 'react'
import QuizContext from '../utils/Context/QuizContext';

function Standing() {
  const state = useContext(QuizContext);

  return (
    <div className='flex flex-col py-4 '>
      <h3 className='text-white my-4 font-bold'>Standing</h3>

      <div className={`flex items-center justify-between text-white px-3 py-2 rounded ${state.turn == 'A' ? 'bg-orange-700' : ''}`}>
        <div className='flex items-center'>
          <p>Team A</p>
        </div>
        <p>{state.score.A}</p>
      </div>

      <div className={`flex items-center justify-between text-white px-3 py-2 rounded ${state.turn == 'B' ? 'bg-orange-700' : ''}`}>
        <div className='flex items-center'>
          <p>Team B</p>
        </div>
        <p>{state.score.B}</p>
      </div>

      <div className={`flex items-center justify-between text-white px-3 py-2 rounded ${state.turn == 'C' ? 'bg-orange-700' : ''}`}>
        <div className='flex items-center'>
          <p>Team C</p>
        </div>
        <p>{state.score.C}</p>
      </div>

      <div className={`flex items-center justify-between text-white px-3 py-2 rounded ${state.turn == 'D' ? 'bg-orange-700' : ''}`}>
        <div className='flex items-center'>
          <p>Team D</p>
        </div>
        <p>{state.score.D}</p>
      </div>
    </div>
  )
}

export default Standing