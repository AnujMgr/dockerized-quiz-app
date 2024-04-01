import { useContext } from "react";
import { Parser } from 'html-to-react';
import QuizContext from "resources/js/utils/Context/QuizContext";

function Question() {
  // { image, current_question, total_questions, question }: { image: string, current_question: number, total_questions: number, question: string }
  const state = useContext(QuizContext);

  return (
    <div className='flex gap-y-8 flex-col flex-1'>
      <div className='flex'>
        <div className='border border-indigo-500 rounded-md px-4 py-1'>
          QUESTION {(state.current_question_index) + " / " + (state.total_question)}
        </div>
      </div>
      <div>
        {
          state.question_image && <img src={state.question_image} alt='question' className='h-full mx-auto max-h-[20rem]' />
        }
      </div>
      <div className='text-3xl font-semibold flex gap-2'>
        {(state.current_question_index)}. {Parser().parse(state.question)}
      </div>
    </div>
  )
}

export default Question