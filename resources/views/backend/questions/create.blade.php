@extends('layouts.app')

@section('styles')
<script>
  tinymce.init({
    selector: 'textarea',
    menubar: 'format',
    menu: {
      format: { title: 'Format', items: 'superscript subscript' },
    },
    plugins: 'anchor autolink charmap codesample emoticons image link lists searchreplace table visualblocks wordcount linkchecker',
    toolbar: false
  });
</script>
<style>
  .tox {
    height: 160px !important;
  }
</style>
@endsection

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
    <textarea name="question" class="question-input form-control rounded">{{ old('question') }}</textarea>
  </div>

  <div class="mb-3">
    <label class="form-label">Round</label>
    <select name="round_id" class="form-control" required>
      @foreach($rounds as $round)
      <option value="{{ $round->id }}">{{ $round->name }}</option>
      @endforeach
    </select>
  </div>

  <div class="mb-3">
    <label for="title" class="col-form-label">Image:</label>
    <input id="featuredImageInput" class="form-control" type="file" name="image" accept="image/*" />

    <div id="imagePreview" class="mt-2"></div>
    <button id="removePreview" type="button" class="btn btn-danger my-2" onclick="document.getElementById('featuredImageInput').value = ''">Remove Upload</button>

    <div x-data="{ noOfQuestions: 5 }">
      <div class="mb-3">
        <label class="form-label">Total Options</label>
        <select class="form-control" x-model="noOfQuestions" @change="noOfQuestions = parseInt($event.target.value)">
          <option selected disabled>No Of Questions</option>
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
@push('scripts')

<script>
  const featuredImageInput = document.querySelector('#featuredImageInput')
  const imagePreview = document.querySelector('#imagePreview')
  removePreview.style.display = "none";

  featuredImageInput.addEventListener('change', function() {
    const files = this.files;

    imagePreview.innerHTML = "";
    for (const file of files) {
      removePreview.style.display = "block";
      const reader = new FileReader();
      reader.addEventListener("load", function() {
        imagePreview.innerHTML += `<img src="${this.result}" alt="image" style="width: 100px; height: 100px; object-fit: cover">`;
      });
      reader.readAsDataURL(file);
    }
  });

  removePreview.addEventListener('click', function() {
    imagePreview.innerHTML = "";
    removePreview.style.display = "none";
    featuredImageInput.value = "";
  });

  imagePreview.innerHTML = "";
</script>
@endpush