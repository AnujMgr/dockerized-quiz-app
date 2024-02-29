import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { CountdownCircleTimer } from 'react-countdown-circle-timer'

import Guest from '@layouts/GuestLayout';
import Modal from '@components/Modal';


export default function Quiz() {
    // Constants
    const ROUND_TIME = 60;
    const ALPHABET = ['A', 'B', 'C', 'D', 'E', 'F']

    const [key, setKey] = useState(0); // Used to reset the countdown timer
    const [modal, setModal] = useState({
        open: false,
        answer: false,
        next_question: false,
        end_game: false,
        next_round: false,
        pass_turn: false,
        round_over: false,
    });
    const [gameState, setGameState] = useState({
        round: 1,
        round_name: 'Physics Round',
        current_question: 1,
        turn: 'A',
        passed_turn: 0,
        time: ROUND_TIME,
        score: {
            A: 0,
            B: 0,
            C: 0,
            D: 0,
        }
    })
    const questions = [
        {
            round: 1,
            round_name: 'Physics Round',
            questions: [
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nigeria?',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
                    answer: 'Abuja'
                }
            ]
        },
    ]

    const handleAnswer = (answer: string) => {
        if (gameState.turn === 'A') {
            setGameState({
                ...gameState, time: ROUND_TIME,
                score: { ...gameState.score, A: answer === getCurrentQuestion().answer ? gameState.score.A + 1 : gameState.score.A }
            })
        } else if (gameState.turn === 'B') {
            setGameState({
                ...gameState, time: ROUND_TIME,
                score: { ...gameState.score, B: answer === getCurrentQuestion().answer ? gameState.score.B + 1 : gameState.score.B }
            })
        } else if (gameState.turn === 'C') {
            setGameState({
                ...gameState, time: ROUND_TIME,
                score: { ...gameState.score, C: answer === getCurrentQuestion().answer ? gameState.score.C + 1 : gameState.score.C }
            })
        } else if (gameState.turn === 'D') {
            setGameState({
                ...gameState, time: ROUND_TIME,
                score: { ...gameState.score, D: answer === getCurrentQuestion().answer ? gameState.score.D + 1 : gameState.score.D }
            })
        }
        setModal({ ...modal, open: true, answer: true });
    }

    const handleNextTurn = () => {
        if (gameState.round == 1 || gameState.round == 3) {
            if (gameState.turn === 'A') {
                setGameState({ ...gameState, turn: 'B' })
            } else if (gameState.turn === 'B') {
                setGameState({ ...gameState, turn: 'C' })
            } else if (gameState.turn === 'C') {
                setGameState({ ...gameState, turn: 'D' })
            } else if (gameState.turn === 'D') {
                setGameState({ ...gameState, turn: 'A' })
            }
        } else {
            if (gameState.turn === 'A') {
                setGameState({ ...gameState, turn: 'C' })
            } else if (gameState.turn === 'C') {
                setGameState({ ...gameState, turn: 'A' })

            } else if (gameState.turn === 'B') {
                setGameState({ ...gameState, turn: 'D' })

            } else if (gameState.turn === 'D') {
                setGameState({ ...gameState, turn: 'B' })
            }
        }
        setKey(prevKey => prevKey + 1);
    }

    const handleNextQuestion = () => {
        if (gameState.current_question === 10) {
            setModal({ ...modal, open: true, round_over: true })
        } else {
            setModal({
                open: false,
                answer: false,
                next_question: false,
                end_game: false,
                next_round: false,
                pass_turn: false,
                round_over: false,
            })
            setKey(prevKey => prevKey + 1);
            setGameState({ ...gameState, current_question: gameState.current_question + 1, time: ROUND_TIME })
        }
    }

    const handleEndGame = () => {
        setGameState({ ...gameState, round: 1, time: ROUND_TIME })
    }

    const handleNextRound = () => {
        setModal({
            open: false,
            answer: false,
            next_question: false,
            end_game: false,
            next_round: false,
            pass_turn: false,
            round_over: false,
        })
        setGameState({ ...gameState, round: gameState.round + 1, time: ROUND_TIME })
    }

    const handlePassTurn = () => {
        if (gameState.round == 1 || gameState.round == 3) {
            if (gameState.turn === 'A') {
                setGameState({ ...gameState, turn: 'B', passed_turn: gameState.passed_turn + 1 })
            } else if (gameState.turn === 'B') {
                setGameState({ ...gameState, turn: 'C', passed_turn: gameState.passed_turn + 1 })
            } else if (gameState.turn === 'C') {
                setGameState({ ...gameState, turn: 'D', passed_turn: gameState.passed_turn + 1 })
            } else if (gameState.turn === 'D') {
                setGameState({ ...gameState, turn: 'A', passed_turn: gameState.passed_turn + 1 })
            }
        } else {
            if (gameState.turn === 'A') {
                setGameState({ ...gameState, turn: 'C', passed_turn: gameState.passed_turn + 1 })
            } else if (gameState.turn === 'C') {
                setGameState({ ...gameState, turn: 'A', passed_turn: gameState.passed_turn + 1 })

            } else if (gameState.turn === 'B') {
                setGameState({ ...gameState, turn: 'D', passed_turn: gameState.passed_turn + 1 })

            } else if (gameState.turn === 'D') {
                setGameState({ ...gameState, turn: 'B', passed_turn: gameState.passed_turn + 1 })
            }
        }
    }

    const handleBack = () => {
        setGameState({ ...gameState, current_question: gameState.current_question - 1, time: ROUND_TIME, passed_turn: 0 })
    }

    const getCurrentQuestion = () => {
        return questions[gameState.round - 1].questions[gameState.current_question - 1]
    }
    const getOptions = () => {
        return questions[gameState.round - 1].questions[gameState.current_question - 1].options
    }


    return (
        <>
            <Head title="Quiz" />

            <section className='container mx-auto pt-4'>
                <div className="flex justify-between text-white items-center pt-4">
                    <h3 className='uppercase font-semibold text-2xl'>{gameState.round_name}</h3>
                    <h2 className='text-4xl secondary-font'>Quiz</h2>

                    <div className='flex shadow-sm'>
                        <div className='border border-indigo-500 border-r-0 rounded-l-md px-4 flex items-center py-1'>
                            A
                        </div>

                        <div className='border border-r-0 border-indigo-500 px-4 flex items-center py-1'>
                            B
                        </div>

                        <div className='border border-r-0 border-indigo-500 px-4 flex items-center py-1'>
                            C
                        </div>

                        <div className='border border-indigo-500 rounded-r-md px-4 flex items-center py-1 active-turn'>
                            D
                        </div>
                    </div>
                </div>
            </section>

            <section className='container mx-auto mb-4'>
                <div className='shadow-lg text-white bg-[#041328] mt-6 p-4 rounded-lg'>
                    <div className="flex justify-between">
                        <div className='flex gap-y-8 flex-col'>
                            <div className='flex'>
                                <div className='border border-indigo-500 rounded-md px-4 py-1'>
                                    QUESTION {gameState.current_question + " / " + 10}
                                </div>
                            </div>
                            <h4 className='text-3xl font-semibold'>
                                {gameState.current_question}. {getCurrentQuestion().question}
                            </h4>
                        </div>

                        <div className='rounded-full overflow-hidden bg-indigo-900'>
                            <CountdownCircleTimer
                                isPlaying
                                key={key}
                                duration={gameState.time}
                                size={140}
                                strokeWidth={8}
                                colors={['#edab40', '#F7B801', '#A30000', '#A30000']}
                                colorsTime={[7, 5, 2, 0]}
                                onComplete={() => {
                                    setOpen(true)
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
                        </div>
                    </div>

                    <div className='grid grid-cols-4 gap-4 my-8'>
                        {
                            getOptions().map((option, index) => (
                                <button key={index} onClick={() => handleAnswer(option)} className='bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                                    <span className='border rounded-full h-8 w-8 flex items-center justify-center'>
                                        {ALPHABET[index]}
                                    </span>
                                    {option}
                                </button>
                            ))
                        }
                    </div>
                </div>
            </section>

            <section className='container mx-auto'>
                <button className='text-white bg-indigo-800 px-8 py-4 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                    Back
                </button>
            </section>

            <Modal show={modal.open}>
                <section className='container mx-auto max-w-3xl'>
                    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
                        <p className='text-center secondary-font text-2xl mb-8'>Time Up</p>

                        <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                            Next
                        </button>
                    </div>
                </section>
            </Modal>
        </>
    );
}

Quiz.layout = (page: React.ReactElement): React.ReactElement => <Guest children={page} /> 