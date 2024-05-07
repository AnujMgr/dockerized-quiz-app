import Confetti from 'react-confetti'
import { Head } from '@inertiajs/react';
import { Fragment, useEffect, useReducer, useState } from 'react';
import { FullScreen, useFullScreenHandle } from "react-full-screen";

import Modal from '@components/Modal';
import Guest from '@layouts/GuestLayout';
import { POINT } from '../types/constants';
import Footer from '@components/Quiz/Footer';
import Header from '@components/Quiz/Header';
import RoundOver from '@components/RoundOver';
import Options from '@components/Quiz/Options';
import Question from '@components/Quiz/Question';
import { initialGameState, ROUND_TIME } from '../utils/state';
import AnswerResult from '@components/AnswerResult';
import quizReducer from '../utils/Reducers/QuizReducer';
import QuizContext, { QuizDispatchContext } from '../utils/Context/QuizContext';
import GameOver from '@components/GameOver';
import TimeUp from '@components/TimeUp';
import Timer from '@components/Quiz/Timer';
// import { initialGameState } from '../utils/Actions/Actions';

export default function Quiz({ data }: { data: QuestionT[] }) {
    const [state, dispatch] = useReducer(quizReducer, initialGameState);
    const handle = useFullScreenHandle();
    const [started, setStarted] = useState(false); // Used to determine if the game has started or not
    const [showStandings, setShowStandings] = useState(false)

    useEffect(() => {
        if (data.length === 0) alert('No questions found');
        if (data[0].questions.length === 0) alert('No questions found');

        dispatch({
            type: 'START_GAME',
            payload: {
                questionData: data,
                question: data[0].questions[0].question,
                answer: data[0].questions[0].answer,
                round_name: data[0].round_name,
                round_type: data[0].type,
                total_question: data[0].total_questions,
                options: data[0].questions[0].options,
            }
        });
        setStarted(true);
        document.body.requestFullscreen();
    }, [data]);
    
    return (
        <QuizContext.Provider value={{ ...state }}>
            <QuizDispatchContext.Provider value={dispatch}>
                <FullScreen handle={handle}>
                    <Head title="Quiz" />

                    {started &&
                        <Fragment>
                            <Header />

                            <section className='container mx-auto mb-4'>
                                <div className='shadow-lg text-white bg-[#041328] mt-6 p-4 rounded-lg'>
                                    <div className="flex justify-between">
                                        <Question />

                                        <div className='min-w-[16rem] flex items-center justify-center self-start'>
                                            <Timer />
                                        </div>
                                    </div>

                                    <Options />
                                </div>
                            </section>

                            <section className='container mx-auto flex justify-between pb-4'>
                                <Footer />
                            </section>
                        </Fragment>
                    }

                    {
                        <div className='fixed top-0 bottom-0 left-0 right-0 w-full h-full z-[9999] overflow-hidden pointer-events-none'>
                            <Confetti
                                run={showStandings}
                                width={window.innerWidth}
                                height={window.innerHeight}
                            />
                        </div>
                    }

                    <Modal show={state.modal.is_open}>
                        <section className='container mx-auto max-w-3xl'>
                            {state.modal.type == 'correct' && <AnswerResult />}

                            {state.modal.type == 'roundOver' && <RoundOver />}

                            {state.modal.type == 'gameOver' && <GameOver setShowStandings={setShowStandings} showStandings={showStandings} />}

                            {state.modal.type == 'timeUp' && <TimeUp />}
                        </section>
                    </Modal>
                    {/* <Modal show={modal.open}>
                    <section className='container mx-auto max-w-3xl'>
                        {modal.answer && <AnswerResult totalQuestions={getTotalQuestions()} gameState={gameState} handleNext={handleNext} />}
                        {modal.time_up && <TimeUp handleNextQuestion={handleNext} />}
                        {modal.round_over && <RoundOver gameState={gameState} handleNextRound={handleNextRound} />}
                        {modal.is_new_round && <NewRound totalQuestions={getTotalQuestions()} roundName={getRoundName()} roundDescription={getRoundDescription()} handleStartRound={handleStartRound} />}
                        {modal.show_answer && <ShowAnswer gameState={gameState} answer={getAnswer()} handleNext={handleNext} />}
                        {modal.end_game && <GameOver gameState={gameState} />}

                        {modal.next_rapid_round &&
                            <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
                                {
                                    gameState.current_question !== 20 && <p className='text-center secondary-font text-lg mb-6'>
                                        Next Turn : {getNextTurn()}
                                    </p>
                                }
                                {
                                    <button onClick={() => handleNext()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                                        Next
                                    </button>
                                }
                            </div>
                        }
                    </section>
                </Modal> */}
                </FullScreen>
            </QuizDispatchContext.Provider>
        </QuizContext.Provider>
    );
}

Quiz.layout = (page: React.ReactElement): React.ReactElement => <Guest children={page} /> 