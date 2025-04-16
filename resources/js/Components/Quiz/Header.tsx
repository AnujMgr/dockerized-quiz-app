import { useContext } from "react";
import QuizContext from "resources/js/utils/Context/QuizContext";

function Header() {
  const state = useContext(QuizContext);

  return (
    <section className='container mx-auto'>
      <div className="flex justify-between text-white items-center pt-2">

        <h3 className='uppercase font-semibold text-2xl'>{state.round_name}</h3>

        <img src="/images/logo.png" alt="logo" className='w-auto h-24 mx-auto object-contain' />

        <div className='flex'>
          <div className='border border-indigo-500 rounded-md px-4 py-1'>
            QUESTION {(state.current_question_index + 1) + " / " + (state.total_question)}
          </div>
        </div>

        {/* <div className='flex shadow-sm '>
          <div className={`border border-indigo-500 border-r-0 rounded-l-md px-4 flex items-center py-1 ${state.turn == 'A' ? 'active-turn' : ''}`}>
            A: {state.score.A}
          </div>

          <div className={`border border-r-0 border-indigo-500 px-4 flex items-center py-1 ${state.turn == 'B' ? 'active-turn' : ''}`}>
            B: {state.score.B}
          </div>

          <div className={`border border-r-0 border-indigo-500 px-4 flex items-center py-1 ${state.turn == 'C' ? 'active-turn' : ''}`}>
            C: {state.score.C}
          </div>

          <div className={`border border-indigo-500 rounded-r-md px-4 flex items-center py-1 ${state.turn == 'D' ? 'active-turn' : ''}`}>
            D: {state.score.D}
          </div>
        </div> */}
      </div>
    </section>
  )
}

export default Header