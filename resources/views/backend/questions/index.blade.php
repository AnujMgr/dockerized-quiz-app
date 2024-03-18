@extends('layouts.app')

@section('body')
<h1 class="text-sm">dfdf</h1>

{{ $dataTable->table() }}

@endsection

@push('scripts')
{{ $dataTable->scripts(attributes: ['type' => 'module']) }}
@endpush