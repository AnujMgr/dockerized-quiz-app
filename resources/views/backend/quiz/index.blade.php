@extends('layouts.app')

@section('body')
<h1 class="h4 font-bold mb-4">Quiz</h1>

{{ $dataTable->table() }}

@endsection

@push('scripts')
{{ $dataTable->scripts(attributes: ['type' => 'module']) }}
<script>
  function deleteQuiz(id) {
    if(!confirm('Are you sure you want to delete this quiz?')) return;

    let route = '{!! route('admin.quizzes.destroy', ['quiz' => '%id%']) !!}';
    $.ajax({
      type: 'DELETE', // Use POST method
      url: route.replace('%id%', id),
      data: {
        _token: '{{ csrf_token() }}',
      },
      success: function (data) {
        if (data.status === "SUCCESS") {
          window.location.reload();
        }
      },
      error: function (data) {
        window.location.reload();
      }
  });
}
</script>
@endpush