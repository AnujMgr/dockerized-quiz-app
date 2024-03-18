import { useState } from 'react'

function GameOver({ gameState }: { gameState: GameStateT }) {
  const standing = Object.entries(gameState.score).sort((a, b) => b[1] - a[1])
  
  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
     

      <p className='text-center secondary-font text-2xl mb-8'>Congratulations!</p>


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
  )
}

export default GameOver