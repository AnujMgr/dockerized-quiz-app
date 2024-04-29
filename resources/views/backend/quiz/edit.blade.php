@extends('layouts.app')

@section('styles')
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

<h1 class="mb-2 h4">Update Quiz</h1>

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

<form action="{{ route('admin.quizzes.store') }}" method="POST" enctype="multipart/form-data">
  @csrf

  <div class="mb-3">
    <label class="form-label">Name</label>
    <input name="name" placeholder="Eg. Quiz for Students" type="text" class="form-control rounded" value={{ $quiz->name }}>
  </div>

  <div class="mb-3">
    <label class="form-label">Description</label>
    <textarea name="description" class="description-input form-control rounded">{{ $quiz->description }}</textarea>
  </div>

  <div class="mb-3">
    <label class="form-label">Status</label>
    <select name="status" class="form-control" required>
      <option value="active">Active</option>
      <option value="inactive">In active</option>
    </select>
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