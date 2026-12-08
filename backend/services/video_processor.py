
# ==========================================
# DeepGuard AI
# Video Processing and Face Detection
# ==========================================

import cv2
import numpy as np

from pathlib import Path


# ==========================================
# Configuration
# ==========================================

NUM_FRAMES = 16

IMAGE_SIZE = (224, 224)

FACE_MARGIN = 0.15

CASCADE_PATH = (
    cv2.data.haarcascades
    + "haarcascade_frontalface_default.xml"
)


# ==========================================
# Extract Frames from Video
# ==========================================

def extract_frames(video_path, num_frames=NUM_FRAMES):

    video_path = Path(video_path)

    if not video_path.is_file():

        raise ValueError("Video file not found.")

    if num_frames <= 0:

        raise ValueError(
            "Number of frames must be positive."
        )

    cap = cv2.VideoCapture(str(video_path))

    if not cap.isOpened():

        cap.release()

        raise ValueError(
            "Unable to open the video file."
        )

    extracted_frames = []

    try:

        total_frames = int(
            cap.get(cv2.CAP_PROP_FRAME_COUNT)
        )

        if total_frames <= 0:

            raise ValueError(
                "Unable to determine video frame count."
            )

        # Select uniformly spaced frame positions

        frame_indices = np.linspace(
            0,
            total_frames - 1,
            min(num_frames, total_frames),
            dtype=int
        )

        for frame_index in frame_indices:

            cap.set(
                cv2.CAP_PROP_POS_FRAMES,
                int(frame_index)
            )

            success, frame = cap.read()

            if success and frame is not None:

                extracted_frames.append(
                    (int(frame_index), frame)
                )

    finally:

        cap.release()

    if not extracted_frames:

        raise ValueError(
            "No readable frames found in the video."
        )

    return extracted_frames


# ==========================================
# Face Detection and Preprocessing
# ==========================================

def process_faces(frames):

    face_detector = cv2.CascadeClassifier(
        CASCADE_PATH
    )

    if face_detector.empty():

        raise RuntimeError(
            "Unable to load the face detector."
        )

    processed_frames = []

    for frame_index, frame in frames:

        # Convert original frame to grayscale

        gray = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2GRAY
        )

        # Detect faces

        faces = face_detector.detectMultiScale(
            gray,
            scaleFactor=1.1,
            minNeighbors=5
        )

        face_detected = False

        # Full-frame fallback

        cropped_face = frame

        # Select largest detected face

        if len(faces) > 0:

            x, y, w, h = max(
                faces,
                key=lambda face: face[2] * face[3]
            )

            # Add 15% margin around the face

            margin = int(
                FACE_MARGIN * max(w, h)
            )

            x1 = max(0, x - margin)

            y1 = max(0, y - margin)

            x2 = min(
                frame.shape[1],
                x + w + margin
            )

            y2 = min(
                frame.shape[0],
                y + h + margin
            )

            candidate = frame[
                y1:y2,
                x1:x2
            ]

            if candidate.size > 0:

                cropped_face = candidate

                face_detected = True

        # Resize image to 224 x 224

        resized_face = cv2.resize(
            cropped_face,
            IMAGE_SIZE
        )

        # Convert BGR image to RGB

        rgb_face = cv2.cvtColor(
            resized_face,
            cv2.COLOR_BGR2RGB
        )

        # Store processed frame information

        processed_frames.append({

            "frame": frame_index + 1,

            "image": rgb_face,

            "face_detected": face_detected

        })

    return processed_frames


# ==========================================
# Complete Video Processing Pipeline
# ==========================================

def process_video(video_path):

    # Extract video frames

    frames = extract_frames(
        video_path,
        num_frames=NUM_FRAMES
    )

    # Detect faces and preprocess frames

    processed = process_faces(frames)

    return processed
