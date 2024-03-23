@extends('layouts.app')

@section('body')
<h1 class="text-2xl font-bold mb-4">Rounds</h1>

{{ $dataTable->table() }}

@endsection

@push('scripts')
{{ $dataTable->scripts(attributes: ['type' => 'module']) }}

<script>
  function deletePost(id) {
    if(!confirm('Are you sure you want to delete this round?')) return;

    let route = '{!! route('admin.rounds.destroy', ['round' => '%id%']) !!}';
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