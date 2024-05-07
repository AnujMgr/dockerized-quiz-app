import { Head, Link, router } from '@inertiajs/react'
import Guest from '@layouts/GuestLayout'
import { useEffect, useLayoutEffect } from 'react';

function Home(props: any) {
  const logOut = () => {
    router.post('/logout')
  }
  if (props?.errors) {
  }
  console.log(props)

  return (
    <>
      <Head title="Welcome" />

      <div className='flex justify-between text-white items-center min-h-screen'>
        <section className='container mx-auto max-w-3xl'>
          <div className='shadow-lg text-white bg-[#041328] my-6 py-8 rounded-lg'>
            <h2 className='text-center text-5xl secondary-font mb-8 py-8'>Quiz</h2>

            <Link href={route('quiz')}>
              <button className='!mb-8 secondary-font text-3xl mx-auto bg-indigo-950 px-14 py-8 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-600 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
                Start
              </button>
            </Link>


            <button onClick={logOut} className='!mb-8 secondary-font text-2xl mx-auto bg-indigo-850 px-10 py-6 flex items-center gap-3 rounded-xl ring-1 ring-inset ring-indigo-800 focus:ring-2 focus:ring-inset focus:ring-yellow-500 focus:bg-yellow-600'>
              Quit
            </button>
          </div>
        </section>
      </div>
    </>
  )
}

Home.layout = (page: React.ReactElement): React.ReactElement => <Guest children={page} />
export default Home
