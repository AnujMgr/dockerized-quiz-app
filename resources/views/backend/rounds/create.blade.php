@extends('layouts.app')

@section('styles')
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<link href="https://cdnjs.cloudflare.com/ajax/libs/select2/4.0.13/css/select2.min.css" rel="stylesheet" />
<script src="https://cdnjs.cloudflare.com/ajax/libs/select2/4.0.13/js/select2.min.js" defer></script>

<script>
  tinymce.init({
    selector: 'textarea',
    menubar: false,
    plugins: 'anchor autolink charmap codesample emoticons image link lists searchreplace table visualblocks wordcount linkchecker',
    toolbar: ' blocks | bold italic | numlist bullist indent outdent | removeformat',
  });
</script>
@endsection

@section('body')

<h1 class="mb-2 h4">Create Round</h1>

@if(count($errors))
<div class="form-group">
  <div class="alert alert-danger">
    <ul>
      @foreach($errors->all() as $error)
      <li>{{$error}}</li>
      @endforeach
    </ul>
  </div>
</div>
@endif

<form class="row" action="{{ route('admin.rounds.store') }}" method="POST" enctype="multipart/form-data">
  @csrf
  <div class="mb-3">
    <label class="form-label">Name</label>
    <input placeholder="Round Name" name="name" type="text" class="form-control rounded" {{ old('name') }}>
  </div>

  <div class="mb-3">
    <label class="form-label">Quiz</label>
    <select name="quizes" class="form-control select2">
      @foreach($quizes as $quiz)
      <option value="{{ $quiz->id }}">{{ $quiz->name }}</option>
      @endforeach
    </select>
  </div>

  <div class="mb-3">
    <label class="form-label">Type</label>
    <select name="type" class="form-control">
      <option value="rapid_fire">Rapid Fire</option>
      <option value="multiple_choice" selected>Multiple Choice</option>
    </select>
  </div>

  <div class="mb-3">
    <label class="form-label">Description</label>
    <textarea name="description" class="form-control rounded">{{ old('description') }}</textarea>
  </div>

  <div class="mb-3">
  </div>
  <div class="flex w-full justify-end">
    <button type="submit" class="btn btn-primary">Submit</button>
  </div>
</form>
@endsection

@push('scripts')
<script>
  $(document).ready(function() {
    console.log('ready');
    $(".select2").select2({
      placeholder: "Select a quiz options",
      allowClear: true
    });
  });
</script>
@endpush