
import Link from "next/link";

import {
  ShieldCheck,
  BrainCircuit,
  ScanFace,
  ChartNoAxesCombined,
  ArrowRight,
  UploadCloud,
  Film,
  Cpu,
  Database,
  Layers,
} from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}

      <section className="hero">

        <span className="tag">
          AI-POWERED VIDEO FORENSICS
        </span>

        <h1>
          Detect Deepfakes.
          <br />
          <span className="accent">
            Verify Reality.
          </span>
        </h1>

        <p>
          DeepGuard AI is an artificial intelligence
          based video detection system designed to
          identify potentially manipulated videos
          using deep learning and computer vision.
        </p>

        <div className="flex justify-center flex-wrap gap-4 mt-8">

          <Link href="/detect" className="btn">
            <ScanFace size={20} />
            Analyze Video
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/about"
            className="btn btn-secondary"
          >
            Learn More
          </Link>

        </div>

      </section>

      {/* Dataset Statistics */}

      <section className="container section">

        <div className="grid-three">

          <div className="panel text-center">
            <Database
              size={35}
              className="accent mx-auto mb-4"
            />

            <h2 className="text-4xl font-bold accent">
              7,000
            </h2>

            <p className="mt-2">
              Dataset Videos
            </p>
          </div>

          <div className="panel text-center">
            <Layers
              size={35}
              className="accent mx-auto mb-4"
            />

            <h2 className="text-4xl font-bold accent">
              112,000
            </h2>

            <p className="mt-2">
              Extracted Frames
            </p>
          </div>

          <div className="panel text-center">
            <Cpu
              size={35}
              className="accent mx-auto mb-4"
            />

            <h2 className="text-4xl font-bold accent">
              16
            </h2>

            <p className="mt-2">
              Target Frames per Video
            </p>
          </div>

        </div>

      </section>

      {/* Key Features */}

      <section className="container section">

        <h2 className="section-title">
          Key Features
        </h2>

        <p className="subtitle text-center mb-8">
          Our system combines artificial intelligence
          and computer vision for video analysis.
        </p>

        <div className="grid-three">

          <div className="panel">

            <BrainCircuit
              size={40}
              className="accent"
            />

            <h3>AI-Based Detection</h3>

            <p>
              Uses an EfficientNet-B0 deep learning
              architecture to identify potentially
              manipulated facial content.
            </p>

          </div>

          <div className="panel">

            <ScanFace
              size={40}
              className="accent"
            />

            <h3>Facial Analysis</h3>

            <p>
              Extracts video frames and identifies
              facial regions using computer vision
              techniques.
            </p>

          </div>

          <div className="panel">

            <ChartNoAxesCombined
              size={40}
              className="accent"
            />

            <h3>Detailed Results</h3>

            <p>
              Presents video-level model scores,
              frame-level predictions and video
              processing information.
            </p>

          </div>

        </div>

      </section>

      {/* How It Works */}

      <section className="container section">

        <h2 className="section-title">
          How It Works
        </h2>

        <div className="grid-three">

          <div className="panel">

            <UploadCloud
              size={40}
              className="accent"
            />

            <h3>01. Upload Video</h3>

            <p>
              Select and upload a video from your
              device using the detection interface.
            </p>

          </div>

          <div className="panel">

            <Film
              size={40}
              className="accent"
            />

            <h3>02. Analyze Frames</h3>

            <p>
              The backend extracts video frames
              and processes them using the
              deep learning pipeline.
            </p>

          </div>

          <div className="panel">

            <ShieldCheck
              size={40}
              className="accent"
            />

            <h3>03. View Results</h3>

            <p>
              Review experimental detection results
              and individual frame analysis.
            </p>

          </div>

        </div>

      </section>

      {/* Technology Stack */}

      <section className="container section">

        <h2 className="section-title">
          Technology Stack
        </h2>

        <div className="flex flex-wrap justify-center gap-4">

          {[
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Python",
            "FastAPI",
            "PyTorch",
            "OpenCV",
            "EfficientNet-B0",
          ].map((technology) => (

            <span
              className="tag"
              key={technology}
            >
              {technology}
            </span>

          ))}

        </div>

      </section>

      {/* Call To Action */}

      <section className="container section text-center">

        <div className="panel">

          <ShieldCheck
            size={50}
            className="accent mx-auto mb-5"
          />

          <h2 className="text-3xl font-bold">
            Ready to Analyze a Video?
          </h2>

          <p className="subtitle">
            Explore our AI-powered video detection
            system and examine potentially
            manipulated video content.
          </p>

          <Link
            href="/detect"
            className="btn mt-5"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>

          <p className="text-xs mt-5">
            Academic research prototype.
            Model predictions require further
            validation.
          </p>

        </div>

      </section>

    </>
  );
}
