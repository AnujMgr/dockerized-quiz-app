@extends('layouts.app')

@section('body')
<h1 class="h4 font-bold mb-4">Questions</h1>

{{ $dataTable->table() }}

@endsection

@push('scripts')
{{ $dataTable->scripts(attributes: ['type' => 'module']) }}
<script>
  function deletePost(id) {
    if(!confirm('Are you sure you want to delete this question?')) return;

    let route = '{!! route('admin.questions.destroy', ['question' => '%id%']) !!}';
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