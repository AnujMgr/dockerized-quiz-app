import Modal from "@components/Modal";
import AnswerResult from "@components/AnswerResult";
import { Fragment, useContext, useReducer } from "react";
import QuizContext from "resources/js/utils/Context/QuizContext";
import quizReducer from "resources/js/utils/Reducers/QuizReducer";

function Options() {
  // { options, wrongAnswers, handleAnswer }: { options: string[], wrongAnswers: number[], handleAnswer: (option: string) => void }
  const ALPHABET = ['A', 'B', 'C', 'D', 'E', 'F']
  const state = useContext(QuizContext);
  const dispatch = state.dispatch;

  const handleAnswer = (answer: string) => {
    if (state.answer === answer) {
      dispatch({ type: 'CORRECT_ANSWER', payload: answer });
      console.log(state.modal.is_open, state.modal.type == 'correct');
    } else {
      dispatch({ type: 'WRONG_ANSWER', payload: state.options.indexOf(answer) });
    }
  }

  return (
    <Fragment>
      <div className='grid grid-cols-4 gap-4 my-8'>
        {
          state.options?.map((option, index) => (
            <button disabled={state.wrong_answers.includes(index)}
              key={index} onClick={() => handleAnswer(option)} className={`bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 disabled:bg-red-900 disabled:ring-red-800 disabled:cursor-not-allowed`}>
              <span className='border rounded-full h-8 w-8 flex items-center justify-center'>
                {ALPHABET[index]}
              </span>
              {option}
            </button>
          ))
        }
        {/* ${modal.answer ? 'focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600' : ''} */}
      </div>

      <Modal show={state.modal.is_open && state.modal.type == 'correct'}>
        <section className='container mx-auto max-w-3xl'>
          <AnswerResult totalQuestions={state.total_question} gameState={state} />
        </section>
      </Modal>
    </Fragment>
  )
}

export default Options