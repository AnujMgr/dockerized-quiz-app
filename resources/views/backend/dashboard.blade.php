@extends('layouts.app')

@section('body')
<div>
  <div class="mb-4 text-gray-900 text-2xl">Welcome, to the admin dashboard</div>

  <div class="grid grid-cols-2 gap-4">
    <div class="p-6 bg-white border-b border-gray-200 shadow-sm">
      <div class="flex items center">
        <div class="flex-shrink-0 h-12 w-12">
          <svg class="h-12 w-12 text-gray-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 4.75a7.25 7.25 0 1 1-7.201 6.406C4.867 10.568 4.44 10 3.849 10c-.515 0-.968.358-1.03.87A9.25 9.25 0 1 0 6.25 4.754V4.25a1 1 0 0 0-2.001 0v2.698A9.322 9.322 0 0 0 4.216 7h.034v.25a1 1 0 0 0 1 1h3a1 1 0 0 0 0-2h-.666A7.219 7.219 0 0 1 12 4.75Z" fill="currentColor" />
          </svg>
        </div>

        <div class="ml-4">
          <div class="text-lg font-semibold text-gray-900">Rounds</div>
          <div class="text-sm text-gray-500">Manage rounds</div>
        </div>
      </div>

      <div class="mt-6">
        <a href="{{ route('admin.rounds') }}" class="text-sm text-blue-500 hover:text-blue-700">View</a>
        <span class="mx-2 text-gray-500">| Total Rounds: {{ $totalRounds }}</span>
      </div>
    </div>

    <div class="p-6 bg-white border-b border-gray-200 shadow-sm">
      <div class="flex items center">
        <div class="flex-shrink-0 h-12 w-12">
          <svg class="h-12 w-12 text-gray-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2c5.523 0 10 4.478 10 10s-4.477 10-10 10S2 17.522 2 12 6.477 2 12 2Zm0 13.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm0-8.75A2.75 2.75 0 0 0 9.25 9.5a.75.75 0 0 0 1.493.102l.007-.102a1.25 1.25 0 1 1 2.5 0c0 .539-.135.805-.645 1.332l-.135.138c-.878.878-1.22 1.447-1.22 2.53a.75.75 0 0 0 1.5 0c0-.539.135-.805.645-1.332l.135-.138c.878-.878 1.22-1.447 1.22-2.53A2.75 2.75 0 0 0 12 6.75Z" fill="currentColor" />
          </svg>
        </div>
        <div class="ml-4">
          <div class="text-lg font-semibold text-gray-900">Questions</div>
          <div class="text-sm text-gray-500">Manage questions</div>
        </div>
      </div>

      <div class="mt-6">
        <a href="{{ route('admin.questions') }}" class="text-sm text-blue-500 hover:text-blue-700">View</a>

        <span class="mx-2 text-gray-500">| Total Questions: {{ $totalQuestions}}</span>
      </div>
    </div>
  </div>
</div>
@endsection