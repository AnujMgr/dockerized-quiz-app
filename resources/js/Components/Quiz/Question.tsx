function Question({ image, current_question, total_questions, question }: { image: string, current_question: number, total_questions: number, question: string }) {
  return (
    <div className='flex gap-y-8 flex-col flex-1'>
      <div className='flex'>
        <div className='border border-indigo-500 rounded-md px-4 py-1'>
          QUESTION {(current_question) + " / " + (total_questions)}
        </div>
      </div>
      <div>
        {
          image && <img src={image} alt='question' className='h-full mx-auto max-h-[20rem]' />
        }

      </div>
      <div className='text-3xl font-semibold flex gap-2'>
        {(current_question)}. {question}
      </div>
    </div>
  )
}

export default Question