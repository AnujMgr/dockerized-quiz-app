import { useContext } from "react";
import QuizContext, { QuizDispatchContext } from "resources/js/utils/Context/QuizContext";

function Options() {
  // { options, wrongAnswers, handleAnswer }: { options: string[], wrongAnswers: number[], handleAnswer: (option: string) => void }
  const ALPHABET = ['A', 'B', 'C', 'D', 'E', 'F']
  const state = useContext(QuizContext);
  const dispatch = useContext(QuizDispatchContext);

  const handleAnswer = (answer: string) => {
    if (state.answer === answer) {
      dispatch({ type: 'CORRECT_ANSWER', payload: answer });
    } else {
      dispatch({ type: 'WRONG_ANSWER', payload: state.options.indexOf(answer) });
    }
  }

  return (
    <div className="p-4 bg-[#282d49] rounded">
      <div className='grid grid-cols-3 gap-4 py-4'>
        {
          state.options?.map((option, index) => (
            <button disabled={state.wrong_answers.includes(index)}
              key={index} onClick={() => handleAnswer(option)} className={`bg-[#081235] hover:bg-indigo-950 text-white p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-950 disabled:bg-red-900 disabled:ring-red-800 disabled:cursor-not-allowed`}>
              <span className='border rounded-full h-8 w-8 flex items-center justify-center'>
                {ALPHABET[index]}
              </span>
              {option}
            </button>
          ))
        }
        {/* ${modal.answer ? 'focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600' : ''} */}
      </div>
    </div>
  )
}

export default Options