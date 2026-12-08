# DeepGuard AI

## An Intelligent Deepfake Video Detection System Using Deep Learning

DeepGuard AI is a full-stack artificial intelligence application
designed to analyze digital videos and identify potential deepfake
manipulation using deep learning techniques.

## Project Objectives

- Detect potential deepfake manipulation in digital videos.
- Extract and analyze facial features from video frames.
- Develop a user-friendly video detection interface.
- Evaluate detection accuracy and computational efficiency.
- Compare CNN and Transformer architectures in future experiments.
- Integrate Explainable AI for model interpretation.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide React

### Backend
- Python
- FastAPI
- Uvicorn
- OpenCV

### Machine Learning
- PyTorch
- Torchvision
- EfficientNet-B0
- Transfer Learning
- NumPy
- Pandas
- Scikit-learn
- Matplotlib
- Seaborn

### Development Environment
- Visual Studio Code
- Jupyter Notebook
- NVIDIA GeForce RTX 3050 Laptop GPU
- CUDA

## Dataset

The project uses the FaceForensics++ C23 dataset.

Dataset preparation:
- Original dataset collection: 7,000 videos
- Extracted frames: 112,000
- Frames per video: 16
- Corrected experimental dataset: 6,000 videos
- Corrected training split: 4,320 videos
- Corrected validation split: 840 videos
- Corrected testing split: 840 videos

The experimental splits were corrected using official
FaceForensics++ source-video split information to reduce
source-video leakage.

## System Workflow

1. User uploads a video.
2. OpenCV extracts sampled video frames.
3. Faces are detected and preprocessed.
4. EfficientNet-B0 generates frame-level prediction scores.
5. Valid frame scores are aggregated using arithmetic mean.
6. The frontend displays the experimental detection result.

## Preliminary Pilot Model Results

| Metric | Result |
|---|---:|
| Architecture | EfficientNet-B0 |
| Training images | 800 |
| Validation images | 400 |
| Training epochs | 3 |
| Best epoch | 1 |
| Frame-level validation accuracy | 53.00% |
| Precision | 52.22% |
| Recall | 70.50% |
| F1-score | 60.00% |
| Total parameters | 4,010,110 |
| Trainable parameters | 2,562 |
| Exported model size | 15.57 MiB |

## Project Structure

Deepfake_Video_Detection/
- backend/     : FastAPI backend
- frontend/    : Next.js web application
- ml/          : Machine learning configuration
- models/      : Model metadata and local model files
- notebooks/   : Machine learning experiments
- results/     : Training and evaluation reports
- docs/        : Project documentation
- uploads/     : Local video uploads

## Running the Project Locally

### Backend

From the backend directory:

    python -m pip install -r requirements.txt
    python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000

Backend URL: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### Frontend

From the frontend directory:

    npm install
    npm run dev

Create a .env.local file containing:

    NEXT_PUBLIC_API_URL=http://127.0.0.1:8000

Frontend URL: http://localhost:3000

## Model and Dataset Availability

Raw datasets, processed datasets, trained model weights,
training checkpoints and machine-specific manifests are
excluded from Git version control.

The exported model must be placed at:

    models/deepfake_model.pth

## Future Development

- Advanced EfficientNet fine-tuning
- Vision Transformer implementation
- Computational complexity comparison
- Video-level evaluation
- Grad-CAM visualization
- Supabase authentication and database integration
- Cloud deployment

## Disclaimer

DeepGuard AI is currently an experimental academic project.

The preliminary pilot model has limited classification
accuracy. Independent test evaluation and threshold calibration
have not yet been completed.

The application must not be used as definitive evidence
of video authenticity or manipulation.
