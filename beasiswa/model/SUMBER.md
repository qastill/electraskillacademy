Model dari Google MediaPipe (Apache-2.0), dipakai untuk memotong kepala dari foto di perangkat peserta:

- `face_landmarker.task`: titik wajah
- `selfie_segmenter.tflite`: pemisah orang dari latar

Pustakanya `@mediapipe/tasks-vision` 1.5.0, dimuat dari jsDelivr. Foto tidak dikirim ke server.
