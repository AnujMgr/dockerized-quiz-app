function Header({ round_name, score, turn }: { round_name: string, score: { A: number, B: number, C: number, D: number }, turn: string }) {
  return (
    <section className='container mx-auto pt-4'>
      <div className="grid grid-cols-3 text-white items-center pt-2">
        <h3 className='uppercase font-semibold text-2xl'>{round_name}</h3>
        <img src="/images/logo.png" alt="logo" className='w-auto h-24 mx-auto object-contain' />

        <div className='flex shadow-sm ml-auto'>
          <div className={`border border-indigo-500 border-r-0 rounded-l-md px-4 flex items-center py-1 ${turn == 'A' ? 'active-turn' : ''}`}>
            A: {score.A}
          </div>

          <div className={`border border-r-0 border-indigo-500 px-4 flex items-center py-1 ${turn == 'B' ? 'active-turn' : ''}`}>
            B: {score.B}
          </div>

          <div className={`border border-r-0 border-indigo-500 px-4 flex items-center py-1 ${turn == 'C' ? 'active-turn' : ''}`}>
            C: {score.C}
          </div>

          <div className={`border border-indigo-500 rounded-r-md px-4 flex items-center py-1 ${turn == 'D' ? 'active-turn' : ''}`}>
            D: {score.D}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Header