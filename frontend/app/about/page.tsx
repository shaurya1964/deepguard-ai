
import Link from "next/link";

import {
  ShieldCheck,
  Target,
  Database,
  BrainCircuit,
  Layers,
  Cpu,
  Code2,
  Film,
  ScanFace,
  ChartNoAxesCombined,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container section">

      {/* Page Heading */}

      <div className="text-center">

        <ShieldCheck
          size={60}
          className="accent mx-auto mb-5"
        />

        <span className="tag">
          FINAL YEAR ENGINEERING PROJECT
        </span>

        <h1 className="page-title mt-5">
          About <span className="accent">DeepGuard AI</span>
        </h1>

        <p className="subtitle">
          Artificial Intelligence Based Deepfake
          Video Detection System using Deep Learning
          and Computer Vision.
        </p>

      </div>

      {/* Project Overview */}

      <div className="panel mt-10">

        <ShieldCheck
          size={35}
          className="accent"
        />

        <h3>Project Overview</h3>

        <p>
          DeepGuard AI is a web-based deepfake video
          detection system designed to identify
          potentially manipulated facial content
          in digital videos.
        </p>

        <p className="mt-3">
          The system combines computer vision,
          deep learning and full-stack web
          development to provide an interactive
          video analysis platform.
        </p>

      </div>

      {/* Problem Statement */}

      <div className="panel mt-5">

        <AlertCircle
          size={35}
          className="accent"
        />

        <h3>Problem Statement</h3>

        <p>
          The rapid advancement of artificial
          intelligence has made it easier to
          generate realistic manipulated videos.
          These videos can contribute to
          misinformation, identity misuse and
          digital fraud.
        </p>

        <p className="mt-3">
          Traditional manual verification methods
          may be insufficient to identify complex
          facial manipulations. Therefore, this
          project investigates an automated
          deep learning based detection system.
        </p>

      </div>

      {/* Project Objectives */}

      <div className="panel mt-5">

        <Target
          size={35}
          className="accent"
        />

        <h3>Project Objectives</h3>

        <div className="space-y-3 mt-4">

          {[
            "Develop an AI-based deepfake video detection system.",
            "Extract and preprocess facial regions from video frames.",
            "Implement a lightweight EfficientNet-B0 model.",
            "Reduce computational complexity during video analysis.",
            "Develop a responsive and user-friendly web interface.",
            "Provide video-level and frame-level prediction scores.",
            "Evaluate model performance using standard classification metrics.",
          ].map((objective, index) => (

            <div
              key={objective}
              className="flex items-start gap-3"
            >

              <span className="accent font-bold">
                {index + 1}.
              </span>

              <p>{objective}</p>

            </div>

          ))}

        </div>

      </div>

      {/* Dataset Information */}

      <section className="section">

        <Database
          size={45}
          className="accent mx-auto mb-4"
        />

        <h2 className="section-title">
          Dataset Information
        </h2>

        <p className="subtitle text-center">
          FaceForensics++ C23 Dataset
        </p>

        <div className="grid-three mt-8">

          {[
            ["7,000", "Total Videos"],
            ["1,000", "Real Videos"],
            ["6,000", "Deepfake Videos"],
            ["112,000", "Extracted Frames"],
            ["16", "Frames per Video"],
            ["70:15:15", "Dataset Split Ratio"],
          ].map(([value, label]) => (

            <div
              key={label}
              className="panel text-center"
            >

              <h2 className="text-3xl font-bold accent">
                {value}
              </h2>

              <p className="mt-3">{label}</p>

            </div>

          ))}

        </div>

        {/* Dataset Distribution */}

        <div className="panel mt-6">

          <h3>Dataset Distribution</h3>

          <div className="mt-6">

            <div className="flex justify-between mb-2">

              <span>Training Dataset</span>

              <span className="accent">
                4,900 Videos (70%)
              </span>

            </div>

            <div className="bar-track">

              <div
                className="bar-fill"
                style={{ width: "70%" }}
              />

            </div>

          </div>

          <div className="mt-6">

            <div className="flex justify-between mb-2">

              <span>Validation Dataset</span>

              <span className="accent">
                1,050 Videos (15%)
              </span>

            </div>

            <div className="bar-track">

              <div
                className="bar-fill"
                style={{ width: "15%" }}
              />

            </div>

          </div>

          <div className="mt-6">

            <div className="flex justify-between mb-2">

              <span>Testing Dataset</span>

              <span className="accent">
                1,050 Videos (15%)
              </span>

            </div>

            <div className="bar-track">

              <div
                className="bar-fill"
                style={{ width: "15%" }}
              />

            </div>

          </div>

        </div>

        {/* Dataset Manipulation Methods */}

        <div className="panel mt-5">

          <h3>Manipulation Techniques in Dataset</h3>

          <div className="flex flex-wrap gap-3 mt-5">

            {[
              "DeepFakeDetection",
              "Deepfakes",
              "Face2Face",
              "FaceShifter",
              "FaceSwap",
              "NeuralTextures",
            ].map((method) => (

              <span
                key={method}
                className="tag"
              >
                {method}
              </span>

            ))}

          </div>

        </div>

      </section>

      {/* Proposed Methodology */}

      <section className="section">

        <h2 className="section-title">
          Proposed Methodology
        </h2>

        <div className="grid-three">

          <div className="panel">

            <Film size={38} className="accent" />

            <h3>1. Video Input</h3>

            <p>
              The user selects a supported video
              file through the web interface.
            </p>

          </div>

          <div className="panel">

            <Layers size={38} className="accent" />

            <h3>2. Frame Extraction</h3>

            <p>
              Up to 16 frames are sampled from
              the uploaded video using OpenCV.
            </p>

          </div>

          <div className="panel">

            <ScanFace size={38} className="accent" />

            <h3>3. Face Detection</h3>

            <p>
              Facial regions are identified and
              preprocessed for deep learning.
            </p>

          </div>

          <div className="panel">

            <Cpu size={38} className="accent" />

            <h3>4. Preprocessing</h3>

            <p>
              Images are resized to 224 × 224
              pixels and normalized.
            </p>

          </div>

          <div className="panel">

            <BrainCircuit
              size={38}
              className="accent"
            />

            <h3>5. Model Prediction</h3>

            <p>
              The EfficientNet-B0 model produces
              real and deepfake classification
              scores for processed frames.
            </p>

          </div>

          <div className="panel">

            <ChartNoAxesCombined
              size={38}
              className="accent"
            />

            <h3>6. Result Generation</h3>

            <p>
              Individual frame scores are
              aggregated to generate an
              experimental video-level result.
            </p>

          </div>

        </div>

      </section>

      {/* Research Focus */}

      <div className="panel mt-5">

        <BrainCircuit
          size={40}
          className="accent"
        />

        <h3>Research Focus</h3>

        <p>
          Computational Complexity and Efficiency
          in Deepfake Video Detection.
        </p>

        <p className="mt-3">
          The project investigates the trade-off
          between detection performance and
          computational requirements of CNN-based
          and Transformer-based architectures.
        </p>

        <p className="mt-3">
          EfficientNet-B0 is selected as the
          initial CNN baseline for further
          experimentation and comparison.
        </p>

      </div>

      {/* Technology Stack */}

      <section className="section">

        <Code2
          size={45}
          className="accent mx-auto mb-4"
        />

        <h2 className="section-title">
          Technology Stack
        </h2>

        <div className="grid-three">

          <div className="panel">

            <h3>Frontend</h3>

            <p>Next.js</p>
            <p>React</p>
            <p>TypeScript</p>
            <p>Tailwind CSS</p>
            <p>Lucide React</p>

          </div>

          <div className="panel">

            <h3>Backend</h3>

            <p>Python</p>
            <p>FastAPI</p>
            <p>Uvicorn</p>
            <p>REST API</p>

          </div>

          <div className="panel">

            <h3>Machine Learning</h3>

            <p>PyTorch</p>
            <p>Torchvision</p>
            <p>OpenCV</p>
            <p>EfficientNet-B0</p>
            <p>Jupyter Notebook</p>

          </div>

        </div>

      </section>

      {/* Hardware Environment */}

      <div className="panel mt-5">

        <Cpu
          size={35}
          className="accent"
        />

        <h3>Development Environment</h3>

        <p>GPU: NVIDIA GeForce RTX 3050 Laptop GPU</p>

        <p>Operating System: Windows</p>

        <p>Development Tools: VS Code and Jupyter Notebook</p>

        <p>GPU Acceleration: NVIDIA CUDA</p>

      </div>

      {/* Research Disclaimer */}

      <div className="status mt-8">

        <div className="flex items-center gap-3 mb-3">

          <AlertCircle size={24} />

          <strong>Research Disclaimer</strong>

        </div>

        <p>
          DeepGuard AI is an academic research
          prototype currently under development.
          Model predictions require further
          validation and should not be considered
          definitive proof that a video is real
          or manipulated.
        </p>

      </div>

      {/* Call To Action */}

      <section className="section text-center">

        <h2 className="section-title">
          Explore DeepGuard AI
        </h2>

        <Link
          href="/detect"
          className="btn"
        >
          Analyze Video
          <ArrowRight size={20} />
        </Link>

      </section>

    </div>
  );
}
