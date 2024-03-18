import Confetti from 'react-confetti'
import { Head } from '@inertiajs/react';
import { Fragment, useEffect, useState } from 'react';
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

export default function Quiz() {
    // Constants
    const ROUND_TIME = 60;
    const POINT = 10;
    const ALPHABET = ['A', 'B', 'C', 'D', 'E', 'F']
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    })

    const DEFAULT_MODAL_STATE = {
        open: false,
        answer: false,
        time_up: false,
        is_new_round: false,
        next_question: false,
        end_game: false,
        next_round: false,
        pass_turn: false,
        round_over: false,
        show_answer: false,
        next_rapid_round: false,
    }

    const [rapidCount, setRapidCount] = useState(1);
    const [started, setStarted] = useState(false); // Used to determine if the game has started or not
    const [isCorrect, setIsCorrect] = useState(false); // Used to determine if the answer is correct or not
    const [key, setKey] = useState(0); // Used to reset the countdown timer

    const [modal, setModal] = useState({
        ...DEFAULT_MODAL_STATE,
        open: true,
        is_new_round: true,
    });
    const [gameState, setGameState] = useState({
        round: 1,
        current_question: 1,
        turn: 'A',
        prev_turn: '',
        passed_turn: 0,
        time: ROUND_TIME,
        wrong_answers: [] as number[],
        score: {
            A: 0,
            B: 0,
            C: 0,
            D: 0,
        },
        history: []
    })

    const questions = [
        {
            round: 1,
            type: 'multiple_choice',
            round_name: 'Geography Round',
            round_description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            questions: [
                {
                    question: 'What is the caiptal of Nigeria',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Kaduna'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nepal?',
                    options: ['Kathmandu', 'Biratnagar', 'Pokhara', 'Lalitpur', 'Bharatpur'],
                    answer: 'Kathmandu'
                },
                {
                    question: 'What is the capital of India?',
                    options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai', 'Bangalore'],
                    answer: 'New Delhi'
                },
                {
                    question: 'What is the capital of Pakistan?',
                    options: ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Rawalpindi'],
                    answer: 'Islamabad'
                },
                {
                    question: 'What is the capital of China?',
                    options: ['Shanghai', 'Beijing', 'Chongqing', 'Tianjin', 'Guangzhou'],
                    answer: 'Beijing'
                },
                {
                    question: 'What is the capital of Japan?',
                    options: ['Tokyo', 'Yokohama', 'Osaka', 'Nagoya', 'Sapporo'],
                    answer: 'Tokyo'
                },
                {
                    question: 'What is the capital of South Korea?',
                    options: ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon'],
                    answer: 'Seoul'
                },
                {
                    question: 'What is the capital of Thailand?',
                    options: ['Bangkok', 'Nonthaburi', 'Nakhon Ratchasima', 'Chiang Mai', 'Hat Yai'],
                    answer: 'Bangkok'
                }
            ]
        },
        {
            round: 2,
            type: 'multiple_choice',
            round_name: 'Physics Round',
            round_description: 'In physics, the term "force" refers to a push or pull on an object. It is a vector quantity, which means it has both magnitude and direction. The unit of force in the International System of Units (SI) is the newton (N).',
            questions: [
                {
                    question: 'If gravity on Earth suddenly became 10 times stronger, what would happen to your weight?',
                    options: ['It would increase', 'It would decrease', 'It would remain the same', 'It would fluctuate', 'It would be zero'],
                    answer: 'It would increase'
                },
                {
                    question: 'What is the unit of measurement for force?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Newton'
                },
                {
                    question: 'What is the unit of measurement for energy?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Joule'
                },
                {
                    question: 'What is the unit of measurement for power?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Watt'
                },
                {
                    question: 'What is the unit of measurement for electric charge?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Coulomb'
                },
                {
                    question: 'What is the unit of measurement for electric current?',
                    options: ['Ampere', 'Joule', 'Watt', 'Coulomb', 'Volt'],
                    answer: 'Ampere'
                },
                {
                    question: 'What is the unit of measurement for voltage?',
                    options: ['Volt', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Volt'
                },
                {
                    question: 'What is the unit of measurement for resistance?',
                    options: ['Ohm', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Ohm'
                }
            ]
        },
        {
            round: 3,
            round_name: 'Geography Round',
            type: 'multiple_choice',
            round_description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            questions: [
                {
                    question: 'What is the caiptal of Nigeria',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Kaduna'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nepal?',
                    options: ['Kathmandu', 'Biratnagar', 'Pokhara', 'Lalitpur', 'Bharatpur'],
                    answer: 'Kathmandu'
                },
                {
                    question: 'What is the capital of India?',
                    options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai', 'Bangalore'],
                    answer: 'New Delhi'
                },
                {
                    question: 'What is the capital of Pakistan?',
                    options: ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Rawalpindi'],
                    answer: 'Islamabad'
                },
                {
                    question: 'What is the capital of China?',
                    options: ['Shanghai', 'Beijing', 'Chongqing', 'Tianjin', 'Guangzhou'],
                    answer: 'Beijing'
                },
                {
                    question: 'What is the capital of Japan?',
                    options: ['Tokyo', 'Yokohama', 'Osaka', 'Nagoya', 'Sapporo'],
                    answer: 'Tokyo'
                },
                {
                    question: 'What is the capital of South Korea?',
                    options: ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon'],
                    answer: 'Seoul'
                },
                {
                    question: 'What is the capital of Thailand?',
                    options: ['Bangkok', 'Nonthaburi', 'Nakhon Ratchasima', 'Chiang Mai', 'Hat Yai'],
                    answer: 'Bangkok'
                }
            ]
        },
        {
            round: 4,
            type: 'multiple_choice',
            round_name: 'Physics Round',
            round_description: 'In physics, the term "force" refers to a push or pull on an object. It is a vector quantity, which means it has both magnitude and direction. The unit of force in the International System of Units (SI) is the newton (N).',
            questions: [
                {
                    question: 'If gravity on Earth suddenly became 10 times stronger, what would happen to your weight?',
                    options: ['It would increase', 'It would decrease', 'It would remain the same', 'It would fluctuate', 'It would be zero'],
                    answer: 'It would increase'
                },
                {
                    question: 'What is the unit of measurement for force?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Newton'
                },
                {
                    question: 'What is the unit of measurement for energy?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Joule'
                },
                {
                    question: 'What is the unit of measurement for power?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Watt'
                },
                {
                    question: 'What is the unit of measurement for electric charge?',
                    options: ['Newton', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Coulomb'
                },
                {
                    question: 'What is the unit of measurement for electric current?',
                    options: ['Ampere', 'Joule', 'Watt', 'Coulomb', 'Volt'],
                    answer: 'Ampere'
                },
                {
                    question: 'What is the unit of measurement for voltage?',
                    options: ['Volt', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Volt'
                },
                {
                    question: 'What is the unit of measurement for resistance?',
                    options: ['Ohm', 'Joule', 'Watt', 'Coulomb', 'Ampere'],
                    answer: 'Ohm'
                }
            ]
        },
        {
            round: 5,
            type: 'rapid_fire',
            round_name: 'Rapid Fire Round',
            round_description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            questions: [
                {
                    question: 'What is the caiptal of Nigeria',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Kaduna'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nepal?',
                    options: ['Kathmandu', 'Biratnagar', 'Pokhara', 'Lalitpur', 'Bharatpur'],
                    answer: 'Kathmandu'
                },
                {
                    question: 'What is the capital of India?',
                    options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai', 'Bangalore'],
                    answer: 'New Delhi'
                },
                {
                    question: 'What is the capital of Pakistan?',
                    options: ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Rawalpindi'],
                    answer: 'Islamabad'
                },
                {
                    question: 'What is the capital of China?',
                    options: ['Shanghai', 'Beijing', 'Chongqing', 'Tianjin', 'Guangzhou'],
                    answer: 'Beijing'
                },

                {
                    question: 'What is the capital of Japan?',
                    options: ['Tokyo', 'Yokohama', 'Osaka', 'Nagoya', 'Sapporo'],
                    answer: 'Tokyo'
                },
                {
                    question: 'What is the capital of South Korea?',
                    options: ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon'],
                    answer: 'Seoul'
                },
                {
                    question: 'What is the capital of Thailand?',
                    options: ['Bangkok', 'Nonthaburi', 'Nakhon Ratchasima', 'Chiang Mai', 'Hat Yai'],
                    answer: 'Bangkok'
                },
                {
                    question: 'What is the capital of Vietnam?',
                    options: ['Ho Chi Minh City', 'Hanoi', 'Haiphong', 'Da Nang', 'Biên Hòa'],
                    answer: 'Hanoi'
                },
                {
                    question: 'What is the capital of Indonesia?',
                    options: ['Jakarta', 'Surabaya', 'Medan', 'Bandung', 'Bekasi'],
                    answer: 'Jakarta'
                },

                {
                    question: 'What is the caiptal of Nigeria',
                    options: ['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Kaduna'],
                    answer: 'Abuja'
                },
                {
                    question: 'What is the capital of Nepal?',
                    options: ['Kathmandu', 'Biratnagar', 'Pokhara', 'Lalitpur', 'Bharatpur'],
                    answer: 'Kathmandu'
                },
                {
                    question: 'What is the capital of India?',
                    options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai', 'Bangalore'],
                    answer: 'New Delhi'
                },
                {
                    question: 'What is the capital of Pakistan?',
                    options: ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Rawalpindi'],
                    answer: 'Islamabad'
                },
                {
                    question: 'What is the capital of China?',
                    options: ['Shanghai', 'Beijing', 'Chongqing', 'Tianjin', 'Guangzhou'],
                    answer: 'Beijing'
                },

                {
                    question: 'What is the capital of Japan?',
                    options: ['Tokyo', 'Yokohama', 'Osaka', 'Nagoya', 'Sapporo'],
                    answer: 'Tokyo'
                },
                {
                    question: 'What is the capital of South Korea?',
                    options: ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon'],
                    answer: 'Seoul'
                },
                {
                    question: 'What is the capital of Thailand?',
                    options: ['Bangkok', 'Nonthaburi', 'Nakhon Ratchasima', 'Chiang Mai', 'Hat Yai'],
                    answer: 'Bangkok'
                },
                {
                    question: 'What is the capital of Vietnam?',
                    options: ['Ho Chi Minh City', 'Hanoi', 'Haiphong', 'Da Nang', 'Biên Hòa'],
                    answer: 'Hanoi'
                },
                {
                    question: 'What is the capital of Indonesia?',
                    options: ['Jakarta', 'Surabaya', 'Medan', 'Bandung', 'Bekasi'],
                    answer: 'Jakarta'
                }
            ]
        }
    ]

    const handleAnswer = (answer: string) => {
        if (gameState.round == 5) {
            setRapidCount(rapidCount + 1);
            if (gameState.current_question !== 20) {
                if (answer == getCurrentQuestion().answer) {
                    handleCorrectAnswer(); // Handle the correct answer
                    setGameState(prevState => ({ ...prevState, current_question: prevState.current_question + 1 }))
                } else {
                    handleWrongAnswer(answer);
                }
            }

            if (gameState.round == 5 && (gameState.current_question == 5 || gameState.current_question == 10 || gameState.current_question == 15 || gameState.current_question == 20)) {
                setModal({ ...DEFAULT_MODAL_STATE, open: true, next_rapid_round: true });
            }
            return;
        }

        if (answer == getCurrentQuestion().answer) {
            handleCorrectAnswer(); // Handle the correct answer
            setModal({ ...modal, open: true, answer: true }); // Show the correct answer modal
        } else {
            handleWrongAnswer(answer);
        }
    }

    const handle = useFullScreenHandle();

    const handleNextQuestion = () => {
        if (gameState.current_question == 8 && gameState.round !== 5) {
            setModal({ ...DEFAULT_MODAL_STATE, open: true, round_over: true })
            return;
        }
        if (gameState.round == 5 && gameState.current_question == 20) {
            setModal({ ...DEFAULT_MODAL_STATE, open: true, end_game: true });
            return;
        }
        else {
            setRapidCount(1);
            setModal(DEFAULT_MODAL_STATE)
            setKey(prevKey => prevKey + 1); // Reset the countdown timer
            // handleNextTurn(); 
            setGameState(prevState => ({
                ...prevState,
                prev_turn: '',
                turn: getNextTurn(true),
                wrong_answers: [],
                passed_turn: 0,
                current_question: prevState.round == 5 ? prevState.current_question : prevState.current_question + 1,
                time: prevState.round == 5 ? 30 : ROUND_TIME
            }));
            setIsCorrect(false); // Reset the isCorrect state
        }
    }

    const handleCorrectAnswer = () => {
        setGameState(prevState => ({
            ...prevState,
            time: prevState.round == 5 ? 30 : ROUND_TIME,
            wrong_answers: [],
            score: {
                ...prevState.score,
                [prevState.turn]: prevState.score[prevState.turn as keyof typeof prevState.score] + (gameState.round == 5 ? 5 : POINT)
            }
        }))
        setIsCorrect(true);
    }

    const handleWrongAnswer = (answer: string) => {
        const answers = questions[gameState.round - 1].questions[gameState.current_question - 1].options;
        const index = answers.indexOf(answer);

        if (gameState.round == 5) {
            if (gameState.current_question !== 20) {
                setGameState(prevState => ({ ...prevState, current_question: prevState.current_question + 1 }))
            }
            return;
        }
        setGameState(prevState => ({
            ...prevState,
            prev_turn: gameState.passed_turn > 0 ? gameState.turn : gameState.prev_turn,
        }))
        gameState.wrong_answers.push(index);
        handlePassTurn();
    }

    const handleEndGame = () => {
        setGameState({ ...gameState, round: 1, time: ROUND_TIME })
    }

    const handleNextRound = () => {
        setModal(DEFAULT_MODAL_STATE)

        if (gameState.round === 1 || gameState.round == 3) {
            setGameState(prevState => ({ ...prevState, current_question: 1, turn: 'A', round: gameState.round + 1, time: prevState.round == 5 ? 30 : ROUND_TIME }))
        } else {
            setGameState(prevState => ({ ...prevState, current_question: 1, turn: 'D', round: gameState.round + 1, time: prevState.round == 5 ? 30 : ROUND_TIME }))
        }
        setModal({ ...DEFAULT_MODAL_STATE, open: true, is_new_round: true });
    }

    const getNextTurn = (isNewQuestion?: boolean) => {
        const turn = (isNewQuestion && gameState.prev_turn) ? gameState.prev_turn : gameState.turn;
        if (gameState.round == 1 || gameState.round == 3 || gameState.round == 5) {
            if (turn === 'A') {
                return 'B'
            } else if (turn === 'B') {
                return 'C'
            } else if (turn === 'C') {
                return 'D'
            } else {
                return 'A'
            }
        } else {
            if (turn === 'D') {
                return 'C'
            } else if (turn === 'C') {
                return 'B'

            } else if (turn === 'B') {
                return 'A'
            } else {
                return 'D'
            }
        }
    }

    const handlePassTurn = () => {
        if (gameState.passed_turn == 0) {
            const currentTurn = gameState.turn;
            setGameState({
                ...gameState,
                time: 30, // passed turn time
                turn: getNextTurn(),
                prev_turn: currentTurn,
                passed_turn: gameState.passed_turn + 1
            })
            setKey(prevKey => prevKey + 1);
        } else if (gameState.passed_turn == 3) {
            setGameState(prevState => ({ ...prevState, passed_turn: 0 }))
            setModal({
                ...DEFAULT_MODAL_STATE,
                open: true,
                show_answer: true
            })
        }
        else {
            setGameState({
                ...gameState,
                time: 30, // passed turn time
                turn: getNextTurn(),
                passed_turn: gameState.passed_turn + 1
            })
            setKey(prevKey => prevKey + 1);
        }
    }

    const handleBack = () => {
        setGameState(prevState => ({
            ...gameState,
            turn: prevState.prev_turn,
            current_question: prevState.current_question - 1,
        }))
    }

    const handlePass = () => {
        return setGameState({ ...gameState })
    }

    const getCurrentQuestion = () => {
        console.log(gameState.current_question);
        return questions[gameState.round - 1].questions[gameState.current_question - 1]
    }
    const getOptions = () => {
        return questions[gameState.round - 1].questions[gameState.current_question - 1].options
    }

    const handleStartRound = () => {
        setModal({ ...DEFAULT_MODAL_STATE, open: false, is_new_round: false });
        setKey(prevKey => prevKey + 1);
    }

    const getRoundName = () => {
        return questions[gameState.round - 1].round_name
    }
    const getRoundDescription = () => {
        return questions[gameState.round - 1].round_description
    }

    useEffect(() => {
        setStarted(true);
    }, []);

    useEffect(() => {
        console.log('requesting fullscreen');
        document.body.requestFullscreen();
    }, []);


    return (
        <FullScreen handle={handle}>
            <Head title="Quiz" />
            {
                <Confetti
                    run={modal.open && modal.end_game}
                    width={windowSize.width}
                    height={windowSize.height}
                />
            }

            {started &&
                <Fragment>
                    <section className='container mx-auto pt-4'>
                        <div className="flex justify-between text-white items-center pt-4">
                            <h3 className='uppercase font-semibold text-2xl'>{getRoundName()}</h3>
                            <h2 className='text-4xl secondary-font'>Quiz</h2>

                            <div className='flex shadow-sm'>
                                <div className={`border border-indigo-500 border-r-0 rounded-l-md px-4 flex items-center py-1 ${gameState.turn == 'A' ? 'active-turn' : ''}`}>
                                    A: {gameState.score.A}
                                </div>

                                <div className={`border border-r-0 border-indigo-500 px-4 flex items-center py-1 ${gameState.turn == 'B' ? 'active-turn' : ''}`}>
                                    B: {gameState.score.B}
                                </div>

                                <div className={`border border-r-0 border-indigo-500 px-4 flex items-center py-1 ${gameState.turn == 'C' ? 'active-turn' : ''}`}>
                                    C: {gameState.score.C}
                                </div>

                                <div className={`border border-indigo-500 rounded-r-md px-4 flex items-center py-1 ${gameState.turn == 'D' ? 'active-turn' : ''}`}>
                                    D: {gameState.score.D}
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
                                            QUESTION {(gameState.round == 5 ? rapidCount : gameState.current_question) + " / " + (gameState.round == 5 ? '5' : 8)}
                                        </div>
                                    </div>
                                    <h4 className='text-3xl font-semibold'>
                                        {(gameState.round == 5 ? rapidCount : gameState.current_question)}. {getCurrentQuestion().question}
                                    </h4>
                                </div>

                                <div className='min-w-[16rem] flex items-center justify-center'>
                                    <div className='rounded-full overflow-hidden bg-indigo-900'>
                                        <CountdownCircleTimer
                                            isPlaying={!modal.open}
                                            key={key}
                                            duration={gameState.time}
                                            size={140}
                                            strokeWidth={8}
                                            colors={['#edab40', '#F7B801', '#A30000', '#A30000']}
                                            colorsTime={[7, 5, 2, 0]}
                                            onComplete={() => {
                                                if (gameState.round == 5) {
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
                                    </div>
                                </div>
                            </div>

                            <div className='grid grid-cols-4 gap-4 my-8'>
                                {
                                    getOptions().map((option, index) => (
                                        <button disabled={gameState.wrong_answers.includes(index)}
                                            key={index} onClick={() => handleAnswer(option)} className={`bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 disabled:bg-red-900 disabled:ring-red-800 disabled:cursor-not-allowed ${modal.answer ? 'focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600' : ''}`}>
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

                    <section className='container mx-auto flex justify-between'>
                        <button disabled={gameState.current_question == 1} onClick={handleBack} className='text-white bg-indigo-800 px-8 py-4 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600 disabled:bg-gray-600 disabled:ring-gray-700 disabled:cursor-not-allowed'>
                            Back
                        </button>

                        <button onClick={() => handlePassTurn()} className='text-white bg-yellow-800 px-8 py-4 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-yellow-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                            Pass
                        </button>
                    </section>
                </Fragment>
            }

            <Modal show={modal.open}>
                <section className='container mx-auto max-w-3xl'>
                    {
                        modal.answer ? <AnswerResult gameState={gameState} isCorrect={isCorrect} handleNextRound={handleNextRound} handleNextQuestion={handleNextQuestion} /> :
                            modal.time_up ? <TimeUp handleNextQuestion={handleNextQuestion} /> :
                                modal.round_over ? <RoundOver gameState={gameState} handleNextRound={handleNextRound} /> :
                                    modal.is_new_round ? <NewRound roundName={getRoundName()} roundDescription={getRoundDescription()} gameState={gameState} handleStartRound={handleStartRound} /> :
                                        modal.show_answer ? <ShowAnswer gameState={gameState} answer={questions[gameState.round - 1].questions[gameState.current_question - 1].answer} handleNextRound={handleNextRound} handleNextQuestion={handleNextQuestion} /> :
                                            modal.end_game ? <GameOver gameState={gameState} /> :
                                                modal.next_rapid_round ?
                                                    <div className='shadow-lg text-white bg-[#041328] px-8 py-12 rounded-lg'>
                                                        {
                                                            gameState.current_question !== 20 && <p className='text-center secondary-font text-lg mb-6'>
                                                                Next Turn : {getNextTurn()}
                                                            </p>
                                                        }

                                                        {
                                                            <button onClick={() => handleNextQuestion()} className='secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-4 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                                                                {
                                                                    gameState.current_question == 20 ? 'Show Result' : 'Next'
                                                                }
                                                            </button>
                                                        }
                                                    </div> :
                                                    ''
                    }
                </section>
            </Modal>
        </FullScreen>
    );
}

Quiz.layout = (page: React.ReactElement): React.ReactElement => <Guest children={page} /> 