import { router } from '@inertiajs/react'
import { Fragment, useState } from 'react'
import Confetti from 'react-confetti'

function GameOver({ gameState }: { gameState: GameStateT }) {
  const standing = Object.entries(gameState.score).sort((a, b) => b[1] - a[1])
  const [showStandings, setShowStandings] = useState(false)

  const logOut = () => {
    router.post('/logout')
  }

  return (
    <Fragment>
      {
        <div className='fixed'>
          <Confetti
            run={showStandings}
            width={window.innerWidth}
            height={window.innerHeight}
          />
        </div>
      }

      <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>

        {
          !showStandings &&
          <Fragment>
            <h3 className='text-center secondary-font text-2xl mb-8'>Game Over</h3>

            <button onClick={() => setShowStandings(true)} className='secondary-font text-3xl mx-auto bg-yellow-600 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-yellow-500 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
              Show Final Result
            </button>
          </Fragment>
        }
        {
          showStandings &&
          <Fragment>
            <p className='text-center secondary-font text-4xl mb-8'>Congratulations!</p>


            <p className='text-left text-xl font-semibold mb-4'>Final Standings</p>

            <div className='flex justify-between'>
              <div className='flex gap-4 flex-col'>
                {
                  standing.map(([team]) => (
                    <p key={team} className='text-lg font-semibold'>{team}</p>
                  ))
                }
              </div>

              <div className='flex gap-4 flex-col'>
                {
                  standing.map(([team, score]) => (
                    <p key={team} className='text-lg font-semibold'>{score}</p>
                  ))
                }
              </div>
            </div>


            <button onClick={() => window.location.reload()} className='mb-4 secondary-font text-3xl mx-auto bg-yellow-600 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-yellow-500 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
              Play Again
            </button>

            <button onClick={logOut} className='!mb-8 secondary-font text-2xl mx-auto bg-indigo-850 px-10 py-4 flex items-center gap-3 rounded-xl bg-indigo-900 ring-1 ring-inset ring-indigo-800 focus:ring-2 focus:ring-inset '>
              Quit
            </button>
          </Fragment>
        }

        {/* <div className='flex justify-between'>
        <div className='flex gap-4 flex-col'>
          <p className='text-lg font-semibold'>Team A</p>
          <p className='text-lg font-semibold'>Team B</p>
          <p className='text-lg font-semibold'>Team C</p>
          <p className='text-lg font-semibold'>Team D</p>
        </div>

        <div className='flex gap-4 flex-col'>
          <p className='text-lg font-semibold'>{gameState.score.A}</p>
          <p className='text-lg font-semibold'>{gameState.score.B}</p>
          <p className='text-lg font-semibold'>{gameState.score.C}</p>
          <p className='text-lg font-semibold'>{gameState.score.D}</p>
        </div>
      </div> */}
      </div>
    </Fragment>

  )
}

export default GameOver