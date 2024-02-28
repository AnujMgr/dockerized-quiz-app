import Guest from '@layouts/GuestLayout';
import { Link, Head } from '@inertiajs/react';
import { CountdownCircleTimer } from 'react-countdown-circle-timer'

export default function Welcome() {
    const children = ({ remainingTime }: { remainingTime: number }) => {
        const minutes = Math.floor(remainingTime / 60) < 10 ? `0${Math.floor(remainingTime / 60)}` : Math.floor(remainingTime / 60)
        const seconds = remainingTime < 10 ? `0${remainingTime % 60}` : remainingTime % 60

        return <div className='flex flex-col justify-center items-center' role="timer" aria-live="assertive">
            <span className='text-sm text-gray-400 font-medium'>TEAM</span>
            <p className='font-medium text-3xl my-1.5'>A</p>
            <span className='font-semibold'>
                {minutes}:{seconds}
            </span>
        </div>
    }
    return (
        <>
            <Head title="Welcome" />

            <section className='container mx-auto'>
                <div className="flex justify-between text-white items-center mt-4">
                    <h3 className='uppercase font-semibold text-2xl'>Physics Round</h3>
                    <h2 className='text-2xl'>LOGO</h2>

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

            <section className='container mx-auto'>
                <div className='shadow-lg text-white bg-[#041328] mt-6 p-4 rounded-lg'>

                    <div className="flex justify-between">

                        <div className='flex gap-y-8 flex-col'>

                            <div className='flex'>
                                <div className='border border-indigo-500 rounded-md px-4 py-1'>
                                    QUESTION 1/10
                                </div>
                            </div>
                            <h4 className='text-3xl font-semibold'>
                                2. Welcome to the Physics Round Quiz
                            </h4>
                        </div>

                        <div className='rounded-full overflow-hidden bg-indigo-900'>
                            <CountdownCircleTimer
                                isPlaying
                                duration={60}
                                size={140}
                                strokeWidth={8}
                                colors={['#edab40', '#F7B801', '#A30000', '#A30000']}
                                colorsTime={[7, 5, 2, 0]}
                                children={children}
                            />
                        </div>
                    </div>

                    <div className='grid grid-cols-4 gap-4 my-8'>
                        <button className='bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                            <span className='border rounded-full h-8 w-8 flex items-center justify-center'>A</span>4
                            Right Angled
                        </button>

                        <button className='bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                            <span className='border rounded-full h-8 w-8 flex items-center justify-center'>A</span>4
                            Right Angled
                        </button>

                        <button className='bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                            <span className='border rounded-full h-8 w-8 flex items-center justify-center'>A</span>4
                            Right Angled
                        </button>

                        <button className='bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                            <span className='border rounded-full h-8 w-8 flex items-center justify-center'>A</span>4
                            Right Angled
                        </button>
                        <button className='bg-indigo-950 p-8 flex items-center gap-3 font-semibold rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                            <span className='border rounded-full h-8 w-8 flex items-center justify-center'>A</span>4
                            Right Angled
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}

Welcome.layout = (page: React.ReactElement): React.ReactElement => <Guest children={page} /> 