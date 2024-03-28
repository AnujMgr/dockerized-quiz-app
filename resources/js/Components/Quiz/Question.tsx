function Question({ current_question, total_questions, question }: { current_question: number, total_questions: number, question: string }) {
  return (
    <div className='flex gap-y-8 flex-col'>
      <div className='flex'>
        <div className='border border-indigo-500 rounded-md px-4 py-1'>
          QUESTION {(current_question) + " / " + (total_questions)}
        </div>
      </div>
      <div className='text-3xl font-semibold flex gap-2'>
        {(current_question)}. {question}
      </div>
    </div>
  )
}

export default Question