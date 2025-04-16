import { useContext } from 'react';
import { Fragment } from 'react/jsx-runtime';
import { CountdownCircleTimer } from 'react-countdown-circle-timer';
import QuizContext, { QuizDispatchContext } from 'resources/js/utils/Context/QuizContext';

function Timer() {
  const state = useContext(QuizContext);
  const dispatch = useContext(QuizDispatchContext);
  // const [show, setShow] = useState(false);
  // const [nextRapidRound, setNextRapidRound] = useState(false);
  // const [timeUp, setTimeUp] = useState(false);

  return (
    <Fragment>
      <div className='overflow-hidden bg-indigo-900 rounded-full'>
        <CountdownCircleTimer
          isPlaying={!state.modal.is_open}
          key={state.resetKey}
          duration={state.time}
          size={140}
          strokeWidth={8}
          strokeLinecap='round'
          colors={['#edab40', '#F7B801', '#A30000', '#A30000']}
          colorsTime={[7, 5, 2, 0]}
          onComplete={() => {
            if (state.round_type == 'rapid_fire') {
              dispatch({ type: 'TIME_UP' });
            } else {
              if (state.passed_turn === 3) {
                dispatch({ type: 'TIME_UP' });
              } else {
                dispatch({ type: 'PASS_TURN' });
              }
            }
          }}
        >
          {({ remainingTime }) => {
            const minutes = Math.floor(remainingTime / 60) < 10 ? `0${Math.floor(remainingTime / 60)}` : Math.floor(remainingTime / 60)
            const seconds = remainingTime < 10 ? `0${remainingTime % 60}` : remainingTime % 60

            return <div className='flex flex-col items-center justify-center text-white' role="timer" aria-live="assertive">
              <span className='text-sm font-medium text-gray-400'>TEAM</span>
              <p className='font-medium text-3xl my-1.5'>{state.turn}</p>
              <span className='font-semibold'>
                {minutes}:{seconds}
              </span>
            </div>
          }}
        </CountdownCircleTimer>

      </div>
      {/* <Modal show={show}>
        <section className='container max-w-3xl mx-auto'>
          <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
            {
              current_question !== 20 && <p className='mb-6 text-lg text-center secondary-font'>
                Next Turn : {next_turn}
              </p>
            }

            {
              <button onClick={() => handleNextQuestion()} className='flex items-center gap-3 py-4 mx-auto text-3xl secondary-font bg-indigo-950 px-14 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                {
                  current_question == 20 ? 'Show Result' : 'Next'
                }
              </button>
            }
          </div>
        </section>

        {timeUp && <TimeUp handleNextQuestion={handleNextQuestion} />}
      </Modal> */}
    </Fragment>
  )
}

export default Timer