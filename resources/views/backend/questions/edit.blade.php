@extends('layouts.app')

@section('body')

<h1 class="mb-2 h4">Update Question</h1>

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

<form action="{{ route('admin.questions.update', $question->id) }}" method="POST" enctype="multipart/form-data">
  @csrf
  @method('PUT')
  <div class="mb-3">
    <label class="form-label">Question</label>
    <input name="question" type="text" class="form-control rounded" value="{{$question->question}}">
  </div>

  <div class="mb-3">
    <label class="form-label">Round</label>
    <select name="round_id" class="form-control" required value={{ $question->round_id }}>
      @foreach($rounds as $round)
      <option value="{{ $round->id }}">{{ $round->name }}</option>
      @endforeach
    </select>
  </div>

  <div class="grid grid-cols-2 gap-2">

    @foreach($question->options as $index => $option)
    <div class="mb-3">
      <label class="form-label">Option <span x-text="i"></span></label>
      <input required type="text" class="form-control rounded" name="options[{{$index}}]" value="{{$option}}">
      <div class="form-check">
        <input {{$index == $question->answer ? 'checked' : ''}} id="correct-{{$index}}" type="radio" class="form-check-input" name="answer" value={{$index}}>
        <label for="correct-{{$index}}" class="form-check-label">Correct</label>
      </div>
    </div>
    @endforeach
  </div>

  <button type="submit" class="btn btn-primary">Submit</button>
</form>
@endsection