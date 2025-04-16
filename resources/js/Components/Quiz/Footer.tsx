import React, { Fragment, useContext } from 'react'
import QuizContext, { QuizDispatchContext } from 'resources/js/utils/Context/QuizContext'

function Footer() {
  // { round_type, handlePassTurn, handleBack, canGoBack }: { round_type: string, handlePassTurn: () => void, handleBack: () => void, canGoBack: boolean }
  const state = useContext(QuizContext);
  const dispatch = useContext(QuizDispatchContext);

  const handleBack = () => { }

  const handlePassTurn = () => {
    console.log('passing turn', state.passed_turn);
    dispatch({ type: 'PASS_TURN' });
  }

  return (
    <Fragment>
      <button disabled={!state.can_go_back} onClick={handleBack} className='text-white bg-indigo-800 px-8 py-4 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600 disabled:bg-gray-600 disabled:ring-gray-700 disabled:cursor-not-allowed'>
        Back
      </button>

      {
        state.round_type !== 'rapid_fire' &&
        <button onClick={() => handlePassTurn()} className='text-white bg-yellow-800 px-8 py-4 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-yellow-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
          Pass
        </button>
      }
    </Fragment>
  )
}

export default Footer