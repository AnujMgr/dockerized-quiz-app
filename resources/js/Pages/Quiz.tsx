import { Parser } from 'html-to-react';
import { Head } from '@inertiajs/react';
import { Fragment, useEffect, useReducer, useState } from 'react';
import { CountdownCircleTimer } from 'react-countdown-circle-timer'
import { FullScreen, useFullScreenHandle } from "react-full-screen";

import Modal from '@components/Modal';
import TimeUp from '@components/TimeUp';
import Guest from '@layouts/GuestLayout';
import GameOver from '@components/GameOver';
import NewRound from '@components/NewRound';
import RoundOver from '@components/RoundOver';
import ShowAnswer from '@components/ShowAnswer';
import AnswerResult from '@components/AnswerResult';
import Header from '@components/Quiz/Header';
import Question from '@components/Quiz/Question';
import Options from '@components/Quiz/Options';
import Footer from '@components/Quiz/Footer';
import QuizContext, { QuizDispatchContext } from '../utils/Context/QuizContext';
import quizReducer from '../utils/Reducers/QuizReducer';
import { initialGameState } from '../utils/state';
import { POINT } from '../types/constants';
// import { initialGameState } from '../utils/Actions/Actions';

export default function Quiz({ data }: { data: QuestionT[] }) {
    const [state, dispatch] = useReducer(quizReducer, initialGameState);
    const handle = useFullScreenHandle();
    const [started, setStarted] = useState(false); // Used to determine if the game has started or not

    // const [gameState, setGameState] = useState({
    //     round: 1,
    //     current_question: 1,
    //     turn: 'A',
    //     prev_turn: '',
    //     passed_turn: 0,
    //     time: ROUND_TIME,
    //     wrong_answers: [] as number[],
    //     score: {
    //         A: 0,
    //         B: 0,
    //         C: 0,
    //         D: 0,
    //     },
    //     history: {
    //         is_correct: false,
    //         turn: '',
    //         point: 0,
    //         wrong_answer_index: 0,
    //         passed_turn: 0,
    //     }
    // })
    // const questions = data;
    // const ROUND_TIME = 60;
    // const POINT = 10;

    // const DEFAULT_MODAL_STATE = {
    //     open: false,
    //     answer: false,
    //     time_up: false,
    //     is_new_round: false,
    //     next_question: false,
    //     end_game: false,
    //     next_round: false,
    //     pass_turn: false,
    //     round_over: false,
    //     show_answer: false,
    //     next_rapid_round: false,
    // }

    // const [rapidCount, setRapidCount] = useState(1);
    // const [key, setKey] = useState(0); // Used to reset the countdown timer
    // const [canGoBack, setCanGoBack] = useState(false); // Used to determine if the user can go back or not
    // const [modal, setModal] = useState({
    //     ...DEFAULT_MODAL_STATE,
    //     open: true,
    //     is_new_round: true,
    // });
    // const handle = useFullScreenHandle();

    // const [gameState, setGameState] = useState({
    //     round: 1,
    //     current_question: 1,
    //     turn: 'A',
    //     prev_turn: '',
    //     passed_turn: 0,
    //     time: ROUND_TIME,
    //     wrong_answers: [] as number[],
    //     score: {
    //         A: 0,
    //         B: 0,
    //         C: 0,
    //         D: 0,
    //     },
    //     history: {
    //         is_correct: false,
    //         turn: '',
    //         point: 0,
    //         wrong_answer_index: 0,
    //         passed_turn: 0,
    //     }
    // })

    // const handleAnswer = (answer: string) => {
    //     setCanGoBack(true); // Can restore back to previous point

    //     // update the counter for rapid_firer
    //     if (getRoundType() == 'rapid_fire') {
    //         setRapidCount(rapidCount + 1);
    //     }

    //     // if answer is
    //     if (answer == getCurrentQuestion().answer) {
    //         handleCorrectAnswer(); // Handle the correct answer
    //         updateNextQuestion();

    //         if (getRoundType() !== 'rapid_fire') {
    //             setModal({ ...modal, open: true, answer: true }); // Show the correct answer modal
    //             return;
    //         }
    //     } else {
    //         if (getRoundType() == 'rapid_fire') {
    //             updateNextQuestion();
    //         } else {
    //             handleWrongAnswer(answer);
    //         }
    //     }

    //     if (checkGameOver()) {
    //         setModal({ ...DEFAULT_MODAL_STATE, open: true, end_game: true });
    //         return;
    //     }

    //     if (checkRoundOver()) {
    //         setModal({ ...DEFAULT_MODAL_STATE, open: true, round_over: true })
    //         return;
    //     }

    //     checkNextRapidRoundTurn();
    // }

    // const handleNext = () => {
    //     if (checkRoundOver()) {
    //         setModal({ ...DEFAULT_MODAL_STATE, open: true, round_over: true })
    //         return;
    //     }

    //     setModal(DEFAULT_MODAL_STATE)
    //     setKey(prevKey => prevKey + 1); // Reset the countdown timer
    //     setGameState(prevState => ({
    //         ...prevState,
    //         prev_turn: '',
    //         turn: getNextTurn(true),
    //         wrong_answers: [],
    //         passed_turn: 0,
    //         // current_question: getRoundType() == 'rapid_fire' ? prevState.current_question : prevState.current_question + 1,
    //         time: getRoundType() == 'rapid_fire' ? 120 : ROUND_TIME
    //     }));
    // }

    // const checkRoundOver = () => {
    //     if (gameState.current_question == getCurrentRoundTotalQuestions()) {
    //         return true;
    //     }
    //     return false;
    // }

    // const checkGameOver = () => {
    //     if (gameState.current_question == getCurrentRoundTotalQuestions() && questions.length == gameState.round) {
    //         return true
    //     }
    //     return false
    // }

    // // To check if the current team rapid round is over
    // const checkNextRapidRoundTurn = () => {
    //     if (rapidCount % 5 == 0) {
    //         setModal({ ...DEFAULT_MODAL_STATE, open: true, next_rapid_round: true });
    //     }
    // }

    // const handleCorrectAnswer = () => {
    //     if (getRoundType() == 'rapid_fire') {
    //         setGameState(prevState => ({
    //             ...prevState,
    //             score: {
    //                 ...prevState.score,
    //                 [prevState.turn]: prevState.score[prevState.turn as keyof typeof prevState.score] + 5
    //             }
    //         }));
    //     } else {
    //         setGameState(prevState => ({
    //             ...prevState,
    //             time: ROUND_TIME,
    //             wrong_answers: [],
    //             history: {
    //                 is_correct: true,
    //                 turn: prevState.turn,
    //                 point: (getRoundType() == 'rapid_fire' || prevState.passed_turn) ? 5 : POINT,
    //                 wrong_answer_index: 0,
    //                 passed_turn: 0
    //             },
    //             score: {
    //                 ...prevState.score,
    //                 [prevState.turn]: prevState.score[prevState.turn as keyof typeof prevState.score] + ((getRoundType() == 'rapid_fire' || prevState.passed_turn) ? 5 : POINT)
    //             }
    //         }))
    //     }
    // }

    // const updateNextQuestion = () => {
    //     setGameState(prevState => ({
    //         ...prevState,
    //         current_question: prevState.current_question + 1
    //     }))
    // }

    // const handleWrongAnswer = (answer: string) => {
    //     const answers = questions[gameState.round - 1].questions[gameState.current_question - 1].options;
    //     const index = answers.indexOf(answer);
    //     const wrongAnswers = [...gameState.wrong_answers, index];

    //     const history = {
    //         is_correct: false,
    //         turn: gameState.turn,
    //         point: 0,
    //         wrong_answer_index: index,
    //         passed_turn: gameState.passed_turn
    //     }

    //     setGameState(prevState => {
    //         const newState = {
    //             ...prevState,
    //             time: 30,
    //             wrong_answers: wrongAnswers,
    //             history: history
    //         };

    //         if (newState.passed_turn == 0) {
    //             const currentTurn = newState.turn;
    //             setKey(prevKey => prevKey + 1);
    //             return {
    //                 ...newState,
    //                 time: 30, // passed turn time
    //                 turn: getNextTurn(),
    //                 prev_turn: currentTurn,
    //                 passed_turn: newState.passed_turn + 1
    //             }
    //         } else if (newState.passed_turn == 3) {
    //             setModal({
    //                 ...DEFAULT_MODAL_STATE,
    //                 open: true,
    //                 show_answer: true
    //             })
    //             return { ...newState, passed_turn: 0 }
    //         }
    //         else {
    //             setKey(prevKey => prevKey + 1);
    //             return {
    //                 ...newState,
    //                 time: 30, // passed turn time
    //                 turn: getNextTurn(),
    //                 passed_turn: newState.passed_turn + 1
    //             }
    //         }
    //     });
    // }

    // const handleEndGame = () => {
    //     setGameState({ ...gameState, round: 1, time: ROUND_TIME })
    // }

    // const handleNextRound = () => {
    //     setModal(DEFAULT_MODAL_STATE)

    //     if (questions.length == gameState.round) {
    //         setModal({ ...DEFAULT_MODAL_STATE, open: true, end_game: true });
    //         return;
    //     }
    //     if (gameState.round % 2 !== 0) {
    //         setGameState(prevState => ({ ...prevState, current_question: 1, turn: 'A', round: gameState.round + 1, time: getRoundType() == 'rapid_fire' ? 120 : ROUND_TIME }))
    //     } else {
    //         setGameState(prevState => ({ ...prevState, current_question: 1, turn: 'D', round: gameState.round + 1, time: getRoundType() == 'rapid_fire' ? 120 : ROUND_TIME }))
    //     }
    //     setModal({ ...DEFAULT_MODAL_STATE, open: true, is_new_round: true });
    // }

    // const getNextTurn = (isNewQuestion?: boolean) => {
    //     const turn = (isNewQuestion && gameState.prev_turn) ? gameState.prev_turn : gameState.turn;
    //     if (gameState.round == 1 || gameState.round == 3 || getRoundType() == 'rapid_fire') {
    //         if (turn === 'A') {
    //             return 'B'
    //         } else if (turn === 'B') {
    //             return 'C'
    //         } else if (turn === 'C') {
    //             return 'D'
    //         } else {
    //             return 'A'
    //         }
    //     } else {
    //         if (turn === 'D') {
    //             return 'C'
    //         } else if (turn === 'C') {
    //             return 'B'

    //         } else if (turn === 'B') {
    //             return 'A'
    //         } else {
    //             return 'D'
    //         }
    //     }
    // }

    // const handlePassTurn = () => {
    //     if (gameState.passed_turn == 0) {
    //         const currentTurn = gameState.turn;
    //         setGameState(prevState => ({
    //             ...prevState,
    //             time: 30, // passed turn time
    //             turn: getNextTurn(),
    //             prev_turn: currentTurn,
    //             passed_turn: gameState.passed_turn + 1
    //         }))
    //         setKey(prevKey => prevKey + 1);
    //     } else if (gameState.passed_turn == 3) {
    //         setGameState(prevState => ({ ...prevState, passed_turn: 0 }))
    //         setModal({
    //             ...DEFAULT_MODAL_STATE,
    //             open: true,
    //             show_answer: true
    //         })
    //     }
    //     else {
    //         setGameState({
    //             ...gameState,
    //             time: 30, // passed turn time
    //             turn: getNextTurn(),
    //             passed_turn: gameState.passed_turn + 1
    //         })
    //         setKey(prevKey => prevKey + 1);
    //     }
    // }

    // const handleBack = () => {
    //     setGameState(prevState => ({
    //         ...prevState,
    //         turn: prevState.history.turn,
    //         time: getRoundType() == 'rapid_fire' ? 30 : ROUND_TIME,
    //         score: {
    //             ...prevState.score,
    //             [prevState.history.turn]: gameState.history.is_correct ? prevState.score[gameState.history.turn as keyof typeof gameState.score] - gameState.history.point : prevState.score[gameState.history.turn as keyof typeof gameState.score]
    //         },
    //         passed_turn: 0,
    //         current_question: prevState.history.is_correct ? prevState.current_question - 1 : prevState.current_question,
    //         wrong_answers: prevState.wrong_answers.filter((answer) => answer !== prevState.history.wrong_answer_index)
    //     }));

    //     setCanGoBack(false);
    // }

    // const handlePass = () => {
    //     return setGameState({ ...gameState })
    // }

    // const getQuestion = () => {
    //     const question = getCurrentQuestion();
    //     return Parser().parse(getCurrentQuestion()?.question)
    // }

    // const getAnswer = () => {
    //     return getCurrentQuestion()?.answer
    // }

    // const getQuestionImage = () => {
    //     return getCurrentQuestion()?.image
    // }

    // const getTotalQuestions = () => {
    //     return questions[gameState.round - 1].questions.length
    // }

    // const getCurrentRoundTotalQuestions = () => {
    //     return questions[gameState.round - 1].total_questions
    // }

    // const getCurrentQuestion = () => {
    //     return questions[gameState.round - 1]?.questions[gameState.current_question - 1]
    // }
    // const getOptions = () => {
    //     return questions[gameState.round - 1].questions[gameState.current_question - 1]?.options
    // }

    // const handleStartRound = () => {
    //     if (questions[gameState.round - 1].questions.length == 0 && questions.length == gameState.round) {
    //         setModal({ ...DEFAULT_MODAL_STATE, open: true, end_game: true });
    //         return;
    //     }

    //     setModal({ ...DEFAULT_MODAL_STATE, open: false, is_new_round: false });
    //     if (getRoundType() == 'rapid_fire') {
    //         setGameState(prevState => ({ ...prevState, time: 120 }))
    //     } else {
    //         setKey(prevKey => prevKey + 1);
    //     }
    // }

    // const getRoundType = () => {
    //     return questions[gameState.round - 1].type
    // }

    // const getRoundName = () => {
    //     return questions[gameState.round - 1].round_name
    // }
    // const getRoundDescription = () => {
    //     return questions[gameState.round - 1].round_description
    // }

    useEffect(() => {
        if (data.length === 0) alert('No questions found');
        if (data[0].questions.length === 0) alert('No questions found');

        dispatch({
            type: 'START_GAME',
            payload: {
                questionData: data,
                question: data[0].questions[0].question,
                answer: data[0].questions[0].answer,
                round: 1,
                round_name: data[0].round_name,
                round_type: data[0].type,
                total_question: data[0].total_questions,
                options: data[0].questions[0].options,
                time: POINT
            }
        });
        setStarted(true);
        document.body.requestFullscreen();
    }, [data]);

    return (
        <QuizContext.Provider value={{ ...state, dispatch }}>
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
                                        {/* <div className='rounded-full overflow-hidden bg-indigo-900'>
                                            <CountdownCircleTimer
                                                isPlaying={!modal.open}
                                                key={key}
                                                duration={gameState.time}
                                                size={140}
                                                strokeWidth={8}
                                                colors={['#edab40', '#F7B801', '#A30000', '#A30000']}
                                                colorsTime={[7, 5, 2, 0]}
                                                onComplete={() => {
                                                    if (getRoundType() == 'rapid_fire') {
                                                        setModal({ ...modal, open: true, next_rapid_round: true });
                                                    } else {
                                                        setModal({ ...modal, open: true, time_up: true });
                                                    }
                                                }}
                                            >
                                                {({ remainingTime }) => {
                                                    const minutes = Math.floor(remainingTime / 60) < 10 ? `0${Math.floor(remainingTime / 60)}` : Math.floor(remainingTime / 60)
                                                    const seconds = remainingTime < 10 ? `0${remainingTime % 60}` : remainingTime % 60

                                                    return <div className='flex flex-col justify-center items-center' role="timer" aria-live="assertive">
                                                        <span className='text-sm text-gray-400 font-medium'>TEAM</span>
                                                        <p className='font-medium text-3xl my-1.5'>{gameState.turn}</p>
                                                        <span className='font-semibold'>
                                                            {minutes}:{seconds}
                                                        </span>
                                                    </div>
                                                }}
                                            </CountdownCircleTimer>
                                        </div> */}
                                    </div>
                                </div>

                                <Options />
                            </div>
                        </section>

                        <section className='container mx-auto flex justify-between'>
                            <Footer />
                        </section>
                    </Fragment>
                }
                <Modal show={state.modal.is_open}>
                    <section className='container mx-auto max-w-3xl'>
                        {state.modal.type == 'correct' && <AnswerResult />}

                        {state.modal.type == 'roundOver' && <RoundOver />}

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
        </QuizContext.Provider>
    );
}

Quiz.layout = (page: React.ReactElement): React.ReactElement => <Guest children={page} /> 