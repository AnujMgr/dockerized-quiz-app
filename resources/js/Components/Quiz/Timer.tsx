// import Modal from '@components/Modal';
// import TimeUp from '@components/TimeUp';
// import { useState } from 'react';
// import { CountdownCircleTimer } from 'react-countdown-circle-timer';
// import { Fragment } from 'react/jsx-runtime';

// function Timer({ is_paused, turn, time, round_type, current_question, next_turn, handleNextQuestion }: { is_paused: boolean, time: number, round_type: string, current_question: number, next_turn: string, handleNextQuestion: () => void, turn: string }) {
//   const [show, setShow] = useState(false);
//   const [nextRapidRound, setNextRapidRound] = useState(false);
//   const [timeUp, setTimeUp] = useState(false);

//   return (
//     <Fragment>
//       <div className='rounded-full overflow-hidden bg-indigo-900'>
//         <CountdownCircleTimer
//           isPlaying={!is_paused}
//           key={key}
//           duration={time}
//           size={140}
//           strokeWidth={8}
//           colors={['#edab40', '#F7B801', '#A30000', '#A30000']}
//           colorsTime={[7, 5, 2, 0]}
//           onComplete={() => {
//             if (round_type == 'rapid_fire') {
//               setShow(true);
//               setNextRapidRound(true);
//             } else {
//               setShow(true);
//               setTimeUp(true);
//             }
//           }}
//         >
//           {({ remainingTime }) => {
//             const minutes = Math.floor(remainingTime / 60) < 10 ? `0${Math.floor(remainingTime / 60)}` : Math.floor(remainingTime / 60)
//             const seconds = remainingTime < 10 ? `0${remainingTime % 60}` : remainingTime % 60

//             return <div className='flex flex-col justify-center items-center' role="timer" aria-live="assertive">
//               <span className='text-sm text-gray-400 font-medium'>TEAM</span>
//               <p className='font-medium text-3xl my-1.5'>{turn}</p>
//               <span className='font-semibold'>
//                 {minutes}:{seconds}
//               </span>
//             </div>
//           }}
//         </CountdownCircleTimer>

//       </div>
//       <Modal show={show}>
//         <section className='container mx-auto max-w-3xl'>
//           <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
//             {
//               current_question !== 20 && <p className='text-center secondary-font text-lg mb-6'>
//                 Next Turn : {next_turn}
//               </p>
//             }

//             {
//               <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
//                 {
//                   current_question == 20 ? 'Show Result' : 'Next'
//                 }
//               </button>
//             }
//           </div>
//         </section>

//         {timeUp && <TimeUp handleNextQuestion={handleNextQuestion} />}
//       </Modal>
//     </Fragment>
//   )
// }

// export default Timer