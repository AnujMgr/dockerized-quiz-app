<?php

use App\Models\Upload;
use Illuminate\Support\Facades\Storage;

if (!function_exists('set_upload')) {
  function set_upload(array $types, array $data, $entity)
  {
    foreach ($types as $type) {
      $docType = explode('.', $type);
      if (count($docType) > 1) {
        $type = $docType[1];
      }
      if (array_key_exists($type, $data)) {
        if ($data[$type]) {
          if (array_key_exists('id', $data[$type])) {
            $upload = $data[$type];
            if (count($docType) > 1) {
              try {
                $currentUploadId = ($entity->{$docType[0]}[$type] && array_key_exists('id', $entity->{$docType[0]}[$type])) ? $entity->{$docType[0]}[$type]['id'] : 0;
              } catch (\Throwable $th) {
                $currentUploadId = 0;
              }
            } else {
              $currentUploadId = ($entity->{$type} && array_key_exists('id', $entity->{$type})) ? $entity->{$type}['id'] : 0;
            }

            // Set full path for upload
            if (!filter_var($data[$type]['path'], FILTER_VALIDATE_URL)) {
              $data[$type]['path'] = asset(Storage::url($upload['path']));
            }

            if ($upload['id'] !== $currentUploadId) {
              // Update type of upload
              $dbUpload = Upload::find($upload['id']);

              if ($dbUpload) {
                if ($dbUpload->type) {
                  // Assign same file to different entities
                  $newUpload = Upload::create([
                    'path' => $dbUpload->path,
                    'type' => $type,
                    'uploadable_id' => $entity->id,
                    'uploadable_type' => 'App\\Models\\' . class_basename($entity)
                  ]);
                  $data[$type]['id'] = $newUpload->id;
                } else {
                  $existingUploads = Upload::where('type', $type)
                    ->where('uploadable_id', $entity->id)
                    ->where('uploadable_type', 'App\\Models\\' . class_basename($entity))
                    ->pluck('id');

                  Upload::destroy($existingUploads);

                  $dbUpload->update([
                    'type' => $type,
                    'uploadable_id' => $entity->id,
                    'uploadable_type' => 'App\\Models\\' . class_basename($entity)
                  ]);
                }
              }
            }
          }

          // Set null if any other data type
          if (!array_key_exists('path', $data[$type])) {
            $data[$type] = null;
          }
        }
      }
    }

    return $data;
  }
}