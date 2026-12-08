
"use client";

import { useEffect, useState } from "react";

import {
  UploadCloud,
  FileVideo,
  LoaderCircle,
  ScanFace,
  AlertCircle,
  X,
  ShieldCheck,
  Film,
  Clock,
} from "lucide-react";

// Frame-Level Result Type

type FrameResult = {
  frame: number;
  face_detected: boolean;
  fake_score: number | null;
};

// Video Analysis Result Type

type AnalysisResult = {
  filename: string;
  status: string;
  result: string;
  fake_score: number | null;
  frames_analyzed: number;
  faces_detected: number;
  processing_time: number;
  frame_predictions: FrameResult[];
};

export default function DetectPage() {

  // State Variables

  const [file, setFile] = useState<File | null>(null);

  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [result, setResult] =
    useState<AnalysisResult | null>(null);

  // Clean Up Video Preview URL
  // This fixes the ESLint set-state-in-effect error.

  useEffect(() => {

    return () => {

      if (preview) {

        URL.revokeObjectURL(preview);

      }

    };

  }, [preview]);

  // Validate and Select Video

  function selectFile(selected: File) {

    if (loading) return;

    setError("");
    setResult(null);
    setPreview("");

    const allowedTypes =
      /\.(mp4|mov|avi|webm)$/i;

    // Validate File Format

    if (!allowedTypes.test(selected.name)) {

      setFile(null);

      setError(
        "Please select a supported video file."
      );

      return;
    }

    // Check Empty File

    if (selected.size === 0) {

      setFile(null);

      setError(
        "The selected video is empty."
      );

      return;
    }

    // Validate File Size

    if (selected.size > 100 * 1024 * 1024) {

      setFile(null);

      setError(
        "Video size must not exceed 100 MB."
      );

      return;
    }

    // Generate Video Preview

    const url = URL.createObjectURL(selected);

    setFile(selected);

    setPreview(url);
  }

  // Remove Selected Video

  function removeVideo() {

    if (loading) return;

    setFile(null);

    setPreview("");

    setResult(null);

    setError("");
  }

  // Send Video to FastAPI Backend

  async function analyzeVideo() {

    if (!file || loading) return;

    setLoading(true);

    setError("");

    setResult(null);

    const formData = new FormData();

    formData.append("file", file);

    try {

      const api =
        process.env.NEXT_PUBLIC_API_URL ||
        "http://127.0.0.1:8000";

      const response = await fetch(
        `${api}/api/detect`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      // Handle Backend Errors

      if (!response.ok) {

        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Video analysis failed."
        );

      }

      // Store Analysis Result

      setResult(data);

    } catch (err) {

      if (err instanceof TypeError) {

        setError(
          "Unable to connect to the backend. " +
          "Please make sure the FastAPI server is running."
        );

      } else {

        setError(
          err instanceof Error
            ? err.message
            : "Video analysis failed."
        );

      }

    } finally {

      setLoading(false);

    }
  }

  return (

    <div className="detect-container">

      {/* ========================= */}
      {/* Page Heading */}
      {/* ========================= */}

      <div className="text-center">

        <ScanFace
          size={55}
          className="accent mx-auto mb-5"
        />

        <h1 className="page-title">
          Video Detection
        </h1>

        <p className="subtitle">

          Upload a video to identify potentially
          manipulated content using artificial
          intelligence and computer vision.

        </p>

      </div>

      {/* ========================= */}
      {/* Video Upload Panel */}
      {/* ========================= */}

      <div className="panel mt-8">

        <h3>Upload Your Video</h3>

        <label

          className="upload-box block mt-5"

          onDragOver={(e) => {

            e.preventDefault();

          }}

          onDrop={(e) => {

            e.preventDefault();

            if (loading) return;

            const dropped =
              e.dataTransfer.files[0];

            if (dropped) {

              selectFile(dropped);

            }

          }}

        >

          <UploadCloud
            size={55}
            className="accent mx-auto mb-4"
          />

          <h3>

            Drag and drop your video

          </h3>

          <p>or click to browse files</p>

          <p className="text-sm mt-4">

            Supported formats: MP4, MOV, AVI, WEBM

          </p>

          <p className="text-xs mt-2">

            Maximum file size: 100 MB

          </p>

          <input

            type="file"

            accept=".mp4,.mov,.avi,.webm"

            className="hidden"

            disabled={loading}

            onClick={(e) => {

              e.currentTarget.value = "";

            }}

            onChange={(e) => {

              const selected =
                e.target.files?.[0];

              if (selected) {

                selectFile(selected);

              }

            }}

          />

        </label>

        {/* ========================= */}
        {/* Selected Video Information */}
        {/* ========================= */}

        {file && (

          <div className="mt-6">

            <div className="flex items-center justify-between gap-4 mb-4">

              <div className="flex items-center gap-3 min-w-0">

                <FileVideo

                  size={35}

                  className="accent shrink-0"

                />

                <div className="min-w-0">

                  <p className="break-all">

                    {file.name}

                  </p>

                  <p className="text-sm">

                    {(file.size / 1024 / 1024)
                      .toFixed(2)} MB

                  </p>

                </div>

              </div>

              <button

                type="button"

                onClick={removeVideo}

                disabled={loading}

                aria-label="Remove video"

              >

                <X size={24} />

              </button>

            </div>

            {/* ========================= */}
            {/* Video Preview */}
            {/* ========================= */}

            {preview && (

              <video

                key={preview}

                src={preview}

                controls

                className="video-preview"

              />

            )}

            <p className="text-xs mt-2">

              Video preview depends on browser
              codec support.

            </p>

          </div>

        )}

        {/* ========================= */}
        {/* Error Message */}
        {/* ========================= */}

        {error && (

          <div
            className="status error flex gap-3"
            role="alert"
          >

            <AlertCircle

              size={22}

              className="shrink-0"

            />

            {error}

          </div>

        )}

        {/* ========================= */}
        {/* Analyze Video Button */}
        {/* ========================= */}

        <button

          type="button"

          className="btn w-full mt-6"

          disabled={!file || loading}

          onClick={analyzeVideo}

        >

          {loading ? (

            <>

              <LoaderCircle

                className="animate-spin"

              />

              Analyzing Video...

            </>

          ) : (

            <>

              <ScanFace />

              Analyze Video

            </>

          )}

        </button>

        {/* ========================= */}
        {/* Processing Message */}
        {/* ========================= */}

        {loading && (

          <div
            className="status text-center"
            role="status"
          >

            <p>

              Processing video frames.
              Please keep this page open.

            </p>

          </div>

        )}

      </div>

      {/* ========================= */}
      {/* Analysis Result Dashboard */}
      {/* ========================= */}

      {result && (

        <section className="mt-10">

          <h2 className="section-title">

            Analysis Results

          </h2>

          {/* Video Classification Result */}

          <div className="panel result-center">

            <ShieldCheck

              size={50}

              className="accent mx-auto mb-4"

            />

            <h3>

              {result.result}

            </h3>

            {result.fake_score !== null ? (

              <>

                <div className="result-value accent">

                  {(result.fake_score * 100)
                    .toFixed(2)}%

                </div>

                <p>

                  Deepfake Model Score

                </p>

                {/* Model Score Progress Bar */}

                <div className="bar-track mt-5">

                  <div

                    className="bar-fill"

                    style={{

                      width:
                        `${result.fake_score * 100}%`,

                    }}

                  />

                </div>

                <p className="text-sm mt-4">

                  Experimental prediction,
                  not proof of manipulation.

                </p>

              </>

            ) : (

              <div className="status">

                Video processing completed.

                ML prediction is unavailable
                until a trained model is connected.

              </div>

            )}

          </div>

          {/* ========================= */}
          {/* Processing Statistics */}
          {/* ========================= */}

          <div className="grid-three mt-5">

            {/* Frames Processed */}

            <div className="panel result-center">

              <Film

                className="accent mx-auto mb-3"

                size={30}

              />

              <div className="text-3xl font-bold accent">

                {result.frames_analyzed}

              </div>

              <p>

                Frames Processed

              </p>

            </div>

            {/* Frames With Faces */}

            <div className="panel result-center">

              <ScanFace

                className="accent mx-auto mb-3"

                size={30}

              />

              <div className="text-3xl font-bold accent">

                {result.faces_detected}

              </div>

              <p>

                Frames With Faces

              </p>

            </div>

            {/* Processing Time */}

            <div className="panel result-center">

              <Clock

                className="accent mx-auto mb-3"

                size={30}

              />

              <div className="text-3xl font-bold accent">

                {result.processing_time}s

              </div>

              <p>

                Processing Time

              </p>

            </div>

          </div>

          {/* ========================= */}
          {/* Video Information */}
          {/* ========================= */}

          <div className="panel mt-5">

            <h3>

              Video Information

            </h3>

            <div className="mt-4 space-y-3">

              <p>

                Filename: {result.filename}

              </p>

              <p>

                Analysis Status: {result.status}

              </p>

              <p>

                Model: EfficientNet-B0

              </p>

              <p>

                Classification: Real / Deepfake

              </p>

            </div>

          </div>

          {/* ========================= */}
          {/* Frame-Level Analysis */}
          {/* ========================= */}

          <div className="panel mt-5">

            <h3>

              Frame-Level Analysis

            </h3>

            <p className="text-sm mt-2 mb-5">

              Individual analysis results for
              the extracted video frames.

            </p>

            {result.frame_predictions.map((frame) => (

              <div

                key={frame.frame}

                className="py-3 border-b border-slate-700"

              >

                <div className="flex justify-between mb-2 gap-3">

                  <span>

                    Frame {frame.frame}

                    {" · "}

                    {frame.face_detected
                      ? "Face detected"
                      : "No face detected"}

                  </span>

                  <span className="accent shrink-0">

                    {frame.fake_score !== null

                      ? `${(frame.fake_score * 100)
                          .toFixed(1)}%`

                      : "Processed"}

                  </span>

                </div>

                {frame.fake_score !== null && (

                  <div className="bar-track">

                    <div

                      className="bar-fill"

                      style={{

                        width:
                          `${frame.fake_score * 100}%`,

                      }}

                    />

                  </div>

                )}

              </div>

            ))}

          </div>

          {/* ========================= */}
          {/* Analyze Another Video */}
          {/* ========================= */}

          <button

            type="button"

            className="btn w-full mt-6"

            onClick={removeVideo}

          >

            <UploadCloud size={22} />

            Analyze Another Video

          </button>

        </section>

      )}

      {/* ========================= */}
      {/* Information Panel */}
      {/* ========================= */}

      <div className="panel mt-8">

        <h3>

          How Video Detection Works

        </h3>

        <div className="space-y-3 mt-4">

          <p>

            1. Upload a supported video file.

          </p>

          <p>

            2. The backend extracts up to 16 frames.

          </p>

          <p>

            3. Facial regions are processed using OpenCV.

          </p>

          <p>

            4. The trained EfficientNet model analyzes
            the frames.

          </p>

          <p>

            5. The system displays experimental
            video-level and frame-level results.

          </p>

        </div>

      </div>

      {/* ========================= */}
      {/* Research Disclaimer */}
      {/* ========================= */}

      <div className="status mt-6">

        <div className="flex items-start gap-3">

          <AlertCircle

            size={24}

            className="shrink-0"

          />

          <div>

            <strong>

              Research Disclaimer

            </strong>

            <p className="text-sm mt-2">

              DeepGuard AI is an academic research
              prototype. Detection results require
              further validation and should not be
              considered definitive proof that a
              video is real or manipulated.

            </p>

          </div>

        </div>

      </div>

    </div>

  );
}
