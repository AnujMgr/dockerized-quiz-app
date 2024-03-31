function AnswerResult({ nextTurn, handleNext, gameState, totalQuestions }: { handleNext: () => void, gameState: GameStateT, totalQuestions: number, nextTurn: string }) {
  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>

      <p className='text-center secondary-font text-5xl mb-8'>
        Correct!
      </p>

      <p className='text-center secondary-font text-3xl mb-8'>
        Next: Team {nextTurn}
      </p>
      {
        gameState.current_question == totalQuestions ?
          <button onClick={() => handleNext()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Show Score
          </button>
          :
          <button onClick={() => handleNext()} className='secondary-font text-2xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset '>
            Start
          </button>
      }
    </div>
  )
}

export default AnswerResult