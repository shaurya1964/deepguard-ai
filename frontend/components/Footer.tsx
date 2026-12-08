
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="flex justify-center items-center gap-2 mb-3">
        <ShieldCheck size={24} className="accent" />

        <span className="text-xl font-bold accent">
          DeepGuard AI
        </span>
      </div>

      <p>
        AI-Based Deepfake Video Detection System
      </p>

      <p className="mt-2 text-sm">
        Final Year Computer Engineering Project
      </p>

      <p className="mt-4 text-xs">
        Powered by Next.js, FastAPI, PyTorch and OpenCV
      </p>

      <p className="mt-4 text-xs">
        © 2026 DeepGuard AI. All rights reserved.
      </p>

    </footer>
  );
}
