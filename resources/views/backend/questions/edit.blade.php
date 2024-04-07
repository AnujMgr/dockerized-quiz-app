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
    {{-- <input name="question" type="text" class="form-control rounded" value="{{$question->question}}"> --}}
    <textarea name="question" class="question-input form-control rounded">{{ $question->question }}</textarea>
  </div>

  <div class="mb-3">
    <label class="form-label">Round</label>
    <select name="round_id" class="form-control" required value={{ $question->round_id }}>
      @foreach($rounds as $round)
      <option value="{{ $round->id }}" {{ $round->id == $question->round_id ? 'selected' : '' }} >{{ $round->name }}</option>
      @endforeach
    </select>
  </div>

  <div class="mb-3">
    <label for="title" class="col-form-label">Image:</label>
    <input id="featuredImageInput" class="form-control" type="file" name="image" accept="image/*" />

    <div id="imagePreview" class="mt-2"></div>
    <button id="removePreview" type="button" class="btn btn-danger my-2" onclick="document.getElementById('featuredImageInput').value = ''">Remove Upload</button>
  </div>

  <div class="grid grid-cols-2 gap-2">
    @foreach($question->options as $index => $option)
    <div class="mb-3">
      <label class="form-label">Option <span x-text="i"></span></label>
      <input required type="text" class="form-control rounded" name="options[{{$index}}]" value="{{$option}}">
      <div class="form-check">
        <input {{$index==$question->answer ? 'checked' : ''}} id="correct-{{$index}}" type="radio" class="form-check-input" name="answer" value={{$index}}>
        <label for="correct-{{$index}}" class="form-check-label">Correct</label>
      </div>
    </div>
    @endforeach
  </div>

  <button type="submit" class="btn btn-primary">Submit</button>
</form>
@endsection

@push('scripts')

<script>
  const image = @json($question->image);
  const featuredImageInput = document.querySelector('#featuredImageInput')
  removePreview.style.display = "none";
  if(image) {
    removePreview.style.display = "block";
  }

  imagePreview.innerHTML = image ? `<img src="{{ asset('storage/'.$question->image) }}" alt="image" style="width: 100px; height: 100px; object-fit: cover">` : "";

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

</script>
@endpush