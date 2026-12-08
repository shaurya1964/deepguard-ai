
# ==========================================
# DeepGuard AI
# FastAPI Backend Application
# ==========================================

import time
import logging

from pathlib import Path
from tempfile import TemporaryDirectory

from fastapi import (
    FastAPI,
    File,
    UploadFile,
    HTTPException
)

from fastapi.middleware.cors import CORSMiddleware

from services.video_processor import (
    extract_frames,
    process_faces
)

from services.predictor import (
    predict_frames,
    model_available,
    get_model_info,
    DEVICE
)


# ==========================================
# Logging Configuration
# ==========================================

logging.basicConfig(level=logging.INFO)

logger = logging.getLogger("deepguard")


# ==========================================
# FastAPI Application
# ==========================================

app = FastAPI(

    title="DeepGuard AI API",

    description=(
        "AI-Based Deepfake Video Detection "
        "using EfficientNet-B0 and OpenCV"
    ),

    version="1.0.0"

)


# ==========================================
# CORS Configuration
# ==========================================

app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:3000",

        "http://127.0.0.1:3000"

    ],

    allow_methods=["GET", "POST"],

    allow_headers=["*"]

)


# ==========================================
# Application Configuration
# ==========================================

MAX_FILE_SIZE = 100 * 1024 * 1024

NUM_FRAMES = 16

DETECTION_THRESHOLD = 0.5

ALLOWED_EXTENSIONS = {

    ".mp4",

    ".mov",

    ".avi",

    ".webm"

}


# ==========================================
# Home Endpoint
# ==========================================

@app.get("/")
def home():

    return {

        "message": "DeepGuard AI backend is running",

        "version": "1.0.0",

        "device": str(DEVICE),

        "status": "online"

    }


# ==========================================
# Health Check Endpoint
# ==========================================

@app.get("/api/health")
def health_check():

    return {

        "status": "online",

        "device": str(DEVICE),

        "model": "EfficientNet-B0",

        "model_available": model_available()

    }


# ==========================================
# Model Information Endpoint
# ==========================================

@app.get("/api/model-info")
def model_information():

    return get_model_info()


# ==========================================
# Video Detection Endpoint
# ==========================================

@app.post("/api/detect")
def detect_video(

    file: UploadFile = File(...)

):

    start_time = time.perf_counter()

    filename = Path(

        file.filename or "unknown"

    ).name

    extension = Path(filename).suffix.lower()

    try:

        # ==================================
        # Validate File Extension
        # ==================================

        if extension not in ALLOWED_EXTENSIONS:

            raise HTTPException(

                status_code=400,

                detail=(
                    "Unsupported video format. "
                    "Allowed formats: MP4, MOV, "
                    "AVI and WEBM."
                )

            )


        # ==================================
        # Create Temporary Video Directory
        # ==================================

        with TemporaryDirectory() as temp_dir:

            video_path = (

                Path(temp_dir)
                / f"uploaded_video{extension}"

            )

            file_size = 0


            # ==============================
            # Save Uploaded Video
            # ==============================

            with open(video_path, "wb") as output:

                while True:

                    chunk = file.file.read(
                        1024 * 1024
                    )

                    if not chunk:

                        break

                    file_size += len(chunk)

                    if file_size > MAX_FILE_SIZE:

                        raise HTTPException(

                            status_code=413,

                            detail=(
                                "Video file size "
                                "exceeds 100 MB."
                            )

                        )

                    output.write(chunk)


            # ==============================
            # Check Empty Video
            # ==============================

            if file_size == 0:

                raise HTTPException(

                    status_code=400,

                    detail="The uploaded video is empty."

                )


            # ==============================
            # Extract Video Frames
            # ==============================

            try:

                frames = extract_frames(

                    video_path,

                    num_frames=NUM_FRAMES

                )

            except ValueError as error:

                raise HTTPException(

                    status_code=400,

                    detail=str(error)

                ) from error


            # ==============================
            # Detect and Preprocess Faces
            # ==============================

            processed_frames = process_faces(
                frames
            )

            total_frames = len(processed_frames)

            face_frames = [

                item

                for item in processed_frames

                if item["face_detected"]

            ]

            faces_detected = len(face_frames)


            # ==============================
            # Initialize Prediction Results
            # ==============================

            frame_scores = {}

            fake_score = None


            # ==============================
            # Check Trained Model
            # ==============================

            if not model_available():

                result = (
                    "Video Processing Completed"
                )

                status = "model_not_ready"


            # ==============================
            # Check Face Availability
            # ==============================

            elif faces_detected == 0:

                raise HTTPException(

                    status_code=422,

                    detail=(
                        "No faces were detected. "
                        "Please upload a video "
                        "containing visible human faces."
                    )

                )


            # ==============================
            # Perform ML Prediction
            # ==============================

            else:

                scores = predict_frames(
                    face_frames
                )

                if scores is None:

                    result = (
                        "Video Processing Completed"
                    )

                    status = "model_not_ready"

                else:

                    if (
                        not scores
                        or len(scores) != faces_detected
                    ):

                        raise RuntimeError(
                            "Invalid model output."
                        )

                    # Average frame-level scores

                    fake_score = (
                        sum(scores) / len(scores)
                    )

                    # Map scores to frame numbers

                    frame_scores = {

                        item["frame"]: score

                        for item, score in zip(
                            face_frames,
                            scores
                        )

                    }

                    # Classify video

                    if fake_score >= DETECTION_THRESHOLD:

                        result = "Potential Deepfake"

                    else:

                        result = "Likely Real"

                    status = (
                        "experimental_prediction"
                    )


            # ==============================
            # Generate Frame-Level Results
            # ==============================

            frame_predictions = []

            for item in processed_frames:

                score = frame_scores.get(
                    item["frame"]
                )

                frame_predictions.append({

                    "frame": item["frame"],

                    "face_detected": (
                        item["face_detected"]
                    ),

                    "fake_score": (

                        round(score, 4)

                        if score is not None

                        else None

                    )

                })


            # ==============================
            # Calculate Processing Time
            # ==============================

            processing_time = round(

                time.perf_counter() - start_time,

                2

            )


            # ==============================
            # Generate Final API Response
            # ==============================

            response = {

                "filename": filename,

                "status": status,

                "result": result,

                "fake_score": (

                    round(fake_score, 4)

                    if fake_score is not None

                    else None

                ),

                "frames_analyzed": total_frames,

                "faces_detected": faces_detected,

                "processing_time": processing_time,

                "frame_predictions": (
                    frame_predictions
                )

            }

            return response


    # ======================================
    # HTTP Error Handling
    # ======================================

    except HTTPException:

        raise


    # ======================================
    # Unexpected Error Handling
    # ======================================

    except Exception as error:

        logger.exception(
            "Video analysis failed."
        )

        raise HTTPException(

            status_code=500,

            detail=(
                "Video analysis failed. "
                "Check the backend terminal "
                "for error details."
            )

        ) from error


    # ======================================
    # Close Uploaded File
    # ======================================

    finally:

        file.file.close()
