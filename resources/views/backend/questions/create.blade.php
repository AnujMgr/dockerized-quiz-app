@extends('layouts.app')

@section('body')

<h1 class="mb-2 h4">Add Question</h1>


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

<form action="{{ route('admin.questions.store') }}" method="POST" enctype="multipart/form-data">
  @csrf
  <div class="mb-3">
    <label class="form-label">Question</label>
    <input name="question" type="text" class="form-control rounded">
  </div>

  <div class="mb-3">
    <label class="form-label">Round</label>
    <select name="round_id" class="form-control" required>
        @foreach($rounds as $round)
      <option value="{{ $round->id }}">{{ $round->name }}</option>
      @endforeach
    </select>
  </div>

  <div x-data="{ noOfQuestions: 5 }">
    <div class="mb-3">
      <label class="form-label">Round</label>
      <select class="form-control" x-model="noOfQuestions">
        <option selected disabled>No Of Questions</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
    </div>

    <div class="grid grid-cols-2 gap-2">
      <template x-for="(i, index) in noOfQuestions" :key="index">
        <div class="mb-3">
          <label class="form-label">Option <span x-text="i"></span></label>
          <input required type="text" class="form-control rounded" :name="'options[' + index + ']'">
          <div class="form-check">
            <input :checked="index == 0" :id="'correct-' + index" type="radio" class="form-check-input" name="answer" :value="index">
            <label :for="'correct-' + index" class="form-check-label">Correct</label>
          </div>
        </div>
      </template>
    </div>
  </div>

  <button type="submit" class="btn btn-primary">Submit</button>
</form>
@endsection