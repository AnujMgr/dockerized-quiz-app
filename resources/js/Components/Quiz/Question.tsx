import { useContext } from "react";
import { Parser } from 'html-to-react';
import QuizContext from "resources/js/utils/Context/QuizContext";

function Question() {
  const state = useContext(QuizContext);

  return (
    <div className='flex gap-y-8 flex-col flex-1 bg-[#282d49] px-4 py-8 text-white mb-4 rounded'>

      {
        state.question_image && <div>
          <img src={state.question_image} alt='question' className='h-full mx-auto max-h-[20rem]' />
        </div>
      }

      <div className='text-3xl font-medium flex gap-2'>
        {(state.current_question_index + 1)}. {Parser().parse(state.question)}
      </div>
    </div>
  )
}

export default Question