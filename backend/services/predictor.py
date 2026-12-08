
# ==========================================
# DeepGuard AI
# EfficientNet-B0 ML Prediction Service
# ==========================================

from pathlib import Path
from functools import lru_cache

import torch
import torch.nn as nn

from PIL import Image
from torchvision import models, transforms


# ==========================================
# Project Configuration
# ==========================================

PROJECT_DIR = Path(__file__).resolve().parents[2]

MODEL_DIR = PROJECT_DIR / "models"

MODEL_PATH = MODEL_DIR / "deepfake_model.pth"

IMAGE_SIZE = 224

BATCH_SIZE = 4

NUM_CLASSES = 2


# ==========================================
# GPU / CPU Configuration
# ==========================================

DEVICE = torch.device(
    "cuda" if torch.cuda.is_available()
    else "cpu"
)


# ==========================================
# Class Labels
# ==========================================

CLASS_NAMES = {
    0: "Real",
    1: "Deepfake"
}


# ==========================================
# Image Transformation
# ==========================================

image_transform = transforms.Compose([

    transforms.Resize(
        (IMAGE_SIZE, IMAGE_SIZE)
    ),

    transforms.ToTensor(),

    transforms.Normalize(

        mean=[0.485, 0.456, 0.406],

        std=[0.229, 0.224, 0.225]

    )

])


# ==========================================
# Build EfficientNet-B0 Model
# ==========================================

def build_model(pretrained=False):

    if pretrained:

        weights = (
            models.EfficientNet_B0_Weights.DEFAULT
        )

    else:

        weights = None

    model = models.efficientnet_b0(
        weights=weights
    )

    # Get input features of classifier

    in_features = (
        model.classifier[1].in_features
    )

    # Replace original classification layer

    model.classifier[1] = nn.Linear(
        in_features,
        NUM_CLASSES
    )

    return model


# ==========================================
# Check Model Availability
# ==========================================

def model_available():

    return MODEL_PATH.is_file()


# ==========================================
# Load Trained Model
# ==========================================

@lru_cache(maxsize=1)
def load_model():

    if not model_available():

        raise FileNotFoundError(
            f"Trained model not found: {MODEL_PATH}"
        )

    # Initialize model architecture

    model = build_model(
        pretrained=False
    )

    # Load trained weights

    state_dict = torch.load(

        MODEL_PATH,

        map_location="cpu",

        weights_only=True

    )

    model.load_state_dict(state_dict)

    # Move model to GPU or CPU

    model.to(DEVICE)

    # Enable evaluation mode

    model.eval()

    return model


# ==========================================
# Preprocess Frames
# ==========================================

def preprocess_frames(processed_frames):

    images = []

    for item in processed_frames:

        image = Image.fromarray(
            item["image"]
        ).convert("RGB")

        tensor = image_transform(
            image
        )

        images.append(tensor)

    return images


# ==========================================
# Predict Individual Video Frames
# ==========================================

def predict_frames(processed_frames):

    # Do not generate predictions without
    # trained model weights

    if not model_available():

        return None

    if not processed_frames:

        raise ValueError(
            "No processed frames available."
        )

    # Load trained model

    model = load_model()

    # Transform video frames

    images = preprocess_frames(
        processed_frames
    )

    fake_scores = []

    # Disable gradient computation

    with torch.inference_mode():

        # Process images in small batches

        for start in range(
            0,
            len(images),
            BATCH_SIZE
        ):

            batch = torch.stack(

                images[
                    start:start + BATCH_SIZE
                ]

            ).to(DEVICE)

            # Model forward pass

            outputs = model(batch)

            # Convert logits into class scores

            probabilities = torch.softmax(
                outputs,
                dim=1
            )

            # Deepfake class = 1

            batch_fake_scores = (
                probabilities[:, 1]
                .cpu()
                .tolist()
            )

            fake_scores.extend(
                batch_fake_scores
            )

    return fake_scores


# ==========================================
# Model Information
# ==========================================

def get_model_info():

    return {

        "model": "EfficientNet-B0",

        "device": str(DEVICE),

        "image_size": IMAGE_SIZE,

        "batch_size": BATCH_SIZE,

        "num_classes": NUM_CLASSES,

        "classes": CLASS_NAMES,

        "model_available": model_available(),

        "model_path": str(MODEL_PATH)

    }
