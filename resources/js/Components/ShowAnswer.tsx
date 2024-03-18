function ShowAnswer({ handleNextQuestion, handleNextRound, gameState, answer }: { handleNextQuestion: () => void, handleNextRound: () => void, gameState: GameStateT, answer: string }) {
  console.log('AnswerResult', gameState)
  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
      <p className='text-center secondary-font text-lg mb-6'>
        The correct answer is
      </p>
      <p className='text-center secondary-font text-3xl mb-8'>
        {
          answer
        }
      </p>

      {
        gameState.current_question == 10 ?
          <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Next Round
          </button>
          :
          <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
            Next
          </button>
      }
    </div>
  )
}

export default ShowAnswer