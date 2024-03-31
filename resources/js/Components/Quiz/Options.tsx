import { useContext } from "react";
import QuizContext from "resources/js/utils/Context/QuizContext";

function Options() {
  // { options, wrongAnswers, handleAnswer }: { options: string[], wrongAnswers: number[], handleAnswer: (option: string) => void }
  const ALPHABET = ['A', 'B', 'C', 'D', 'E', 'F']
  const state = useContext(QuizContext);

  const handleAnswer = (answer: number) => {

  }

  return (
    <div className='grid grid-cols-4 gap-4 my-8'>
      {
        state.options?.map((option, index) => (
          <button disabled={state.wrong_answers.includes(index)}
            key={index} onClick={() => handleAnswer(index)} className={`bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 disabled:bg-red-900 disabled:ring-red-800 disabled:cursor-not-allowed`}>
            <span className='border rounded-full h-8 w-8 flex items-center justify-center'>
              {ALPHABET[index]}
            </span>
            {option}
          </button>
        ))
      }
      {/* ${modal.answer ? 'focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600' : ''} */}
    </div>
  )
}

export default Options