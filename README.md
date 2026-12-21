# Symmetry prototype

A phone web app that measures facial symmetry from a guided selfie. Everything runs in the browser with
[MediaPipe Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)
(tasks-vision 1.3.0, self-hosted in `wasm/` and `vision_bundle.mjs`). Photos never leave the phone.

- `index.html`, `app.js`: the app (capture guide, scoring, history).
- `face_landmarker.b64.txt`: the face model, base64-encoded.
- `tools_make_pairs.py`: derives the 220 left/right landmark pairs from MediaPipe's `canonical_face_model.obj`.

Scoring mirrors each right-side landmark across a fitted midline and measures its distance to the matching
left-side landmark, normalised by eye width. The 0-100 scale is not calibrated yet.
