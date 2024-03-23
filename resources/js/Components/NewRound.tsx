import { Parser } from 'html-to-react';


function NewRound({ totalQuestions, roundName, roundDescription, handleStartRound }: { totalQuestions: number, roundName: string, roundDescription: string, handleStartRound: () => void }) {
  const description = Parser().parse(roundDescription);

  return (
    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
      <p className='text-center secondary-font text-2xl mb-8'>Round: {roundName}</p>

      <p className='text-left text-xl font-semibold mb-4'>Total No. of questions: {totalQuestions}</p>

      <div className='text-left text-lg mb-8'>{description}</div>

      <button onClick={() => handleStartRound()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
        Start Round
      </button>
    </div>
  )
}

export default NewRound