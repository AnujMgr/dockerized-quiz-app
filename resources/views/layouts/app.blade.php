<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="shortcut icon" href="{{asset('favicon.png')}}" type="image/x-icon">
  <meta http-equiv="refresh" content="{{ config('session.lifetime') * 60 }}">
  <link rel="icon" type="image/png" href="/favicon.ico" />
  
  <!-- CSRF Token -->
  <meta name="csrf-token" content="{{ csrf_token() }}">

  <title> {{ config('app.name', 'Quiz') }} </title>

  <!-- Scripts -->
  <!-- Styles -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
  <script src="//unpkg.com/alpinejs" defer></script>
  <script src="https://cdn.tiny.cloud/1/aturl21l8ic8vazo9yvfq7szcoemgb2ovshdr64yjuudqxdf/tinymce/7/tinymce.min.js" referrerpolicy="origin"></script>

  @vite(['resources/css/app.css', 'resources/js/app.js'])

  @yield('styles')

</head>

<body class="bg-gray-50">
  <button data-drawer-target="logo-sidebar" data-drawer-toggle="logo-sidebar" aria-controls="logo-sidebar" type="button" class="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
    <span class="sr-only">Open sidebar</span>
    <svg class="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path clip-rule="evenodd" fill-rule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"></path>
    </svg>
  </button>

  <aside id="logo-sidebar" class="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
    <div class="h-full px-3 py-4 overflow-y-auto bg-gray-800">
      <div class="flex flex-col justify-between h-full">
        <div>
          <a href="{{ route('admin.dashboard') }}" class="flex items-center ps-2.5 mb-4">
            <img src="{{asset('/images/logo.png')}}" class="h-6 me-3 sm:h-8" alt="Gurugram Logo" />
            <span class="self-center text-xl font-semibold whitespace-nowrap text-white">Gurugram</span>
          </a>
          <ul class="space-y-2 font-medium">
            <li>
              <a href="{{ route('admin.dashboard') }}" class="flex items-center p-2 rounded-lg text-white hover:bg-gray-700 {{ request()->route()->getName() == 'admin.dashboard' ? ' bg-gray-700' : 'hover:bg-gray-700' }} group">
                <svg class="w-5 h-5 transition duration-75 text-gray-400 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 21">
                  <path d="M16.975 11H10V4.025a1 1 0 0 0-1.066-.998 8.5 8.5 0 1 0 9.039 9.039.999.999 0 0 0-1-1.066h.002Z" />
                  <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0 0 11 1.02V10h8.975a1 1 0 0 0 1-.935c.013-.188.028-.374.028-.565A8.51 8.51 0 0 0 12.5 0Z" />
                </svg>
                <span class="ms-3">Dashboard</span>
              </a>
            </li>
            <li>
              <a href="{{ route('admin.quizzes') }}" class="flex items-center p-2 rounded-lg text-white hover:bg-gray-700 {{ request()->route()->getName() == 'admin.quizzes' ? ' bg-gray-700' : 'hover:bg-gray-700' }} group">
                <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke="currentColor" d="M12 3.375C12 2.615 12.616 2 13.375 2h3.75c.76 0 1.375.616 1.375 1.375V9H17V3.5h-3.5v3.625c0 .76-.616 1.375-1.375 1.375H8.5v3.625c0 .76-.616 1.375-1.375 1.375H3.5V17H9v1.5H3.375C2.615 18.5 2 17.884 2 17.125v-3.75C2 12.615 2.616 12 3.375 12H7V8.375C7 7.615 7.616 7 8.375 7H12V3.375ZM16.375 10c-.76 0-1.375.616-1.375 1.375V15h-3.625c-.76 0-1.375.616-1.375 1.375v3.75c0 .76.616 1.375 1.375 1.375h6.875a3.25 3.25 0 0 0 3.25-3.25v-6.875c0-.76-.616-1.375-1.375-1.375h-3.75Zm.125 5.125V11.5H20v6.75A1.75 1.75 0 0 1 18.25 20H11.5v-3.5h3.625c.76 0 1.375-.616 1.375-1.375Z" />
                </svg>

                <span class="flex-1 ms-3 whitespace-nowrap">Quiz</span>
              </a>
            </li>
            <li>
              <a href="{{ route('admin.rounds') }}" class="flex items-center p-2 rounded-lg text-white hover:bg-gray-700 {{ request()->route()->getName() == 'admin.rounds' ? ' bg-gray-700' : 'hover:bg-gray-700' }} group">
                <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke="currentColor" d="M12 3.375C12 2.615 12.616 2 13.375 2h3.75c.76 0 1.375.616 1.375 1.375V9H17V3.5h-3.5v3.625c0 .76-.616 1.375-1.375 1.375H8.5v3.625c0 .76-.616 1.375-1.375 1.375H3.5V17H9v1.5H3.375C2.615 18.5 2 17.884 2 17.125v-3.75C2 12.615 2.616 12 3.375 12H7V8.375C7 7.615 7.616 7 8.375 7H12V3.375ZM16.375 10c-.76 0-1.375.616-1.375 1.375V15h-3.625c-.76 0-1.375.616-1.375 1.375v3.75c0 .76.616 1.375 1.375 1.375h6.875a3.25 3.25 0 0 0 3.25-3.25v-6.875c0-.76-.616-1.375-1.375-1.375h-3.75Zm.125 5.125V11.5H20v6.75A1.75 1.75 0 0 1 18.25 20H11.5v-3.5h3.625c.76 0 1.375-.616 1.375-1.375Z" />
                </svg>

                <span class="flex-1 ms-3 whitespace-nowrap">Rounds</span>
              </a>
            </li>
            <li>
              <a href="{{ route('admin.questions') }}" class="flex items-center p-2 rounded-lg text-white hover:bg-gray-700 {{ request()->route()->getName() == 'admin.questions' ? 'bg-gray-700' : 'hover:bg-gray-700' }} group">
                <svg class="w-5 h-5 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.529 9.988a2.502 2.502 0 1 1 5 .191A2.441 2.441 0 0 1 12 12.582V14m-.01 3.008H12M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>

                <span class="flex-1 ms-3 whitespace-nowrap">Questions</span>
              </a>
            </li>
          </ul>
        </div>

        <ul class="space-y-2 font-medium mt-2">
          <a href="{{ route('logout') }}" onclick="event.preventDefault(); document.getElementById('logoutForm').submit();" class="flex items-center p-2 text-white rounded-lg hover:bg-gray-700 group">
            <svg class="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 group-hover:text-gray-100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 16">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 8h11m0 0L8 4m4 4-4 4m4-11h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3" />
            </svg>
            <span class="flex-1 ms-3 whitespace-nowrap">Log out</span>
          </a>
        </ul>
      </div>
      
      <form id="logoutForm" method="POST" action="{{ route('logout') }}">
        @csrf
      </form>
    </div>
  </aside>

  <div class="p-4 sm:ml-64">
    @yield('body')
  </div>

  @if(session('success'))
  <div class="toast align-items-center text-white bg-success border-0 position-fixed" role="alert" aria-live="assertive" aria-atomic="true" style="top: 15px; right: 15px; z-index: 9999">
    <div class="d-flex">
      <div class="toast-body">
        {{ session('success') }}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
  </div>
  @endif


  @yield('scripts')
  @stack('scripts')

  <script type="module">
    var toastElList = [].slice.call(document.querySelectorAll('.toast'))
    var option = {
        animation: true,
        autohide: true, 
        delay: 5000
    }
  var toastList = toastElList?.map(function (toastEl) {
      return new window.bootstrap.Toast(toastEl, option)
  })
  toastList.forEach(function (toast) {
      toast.show();
  });
  
  </script>
</body>

</html>