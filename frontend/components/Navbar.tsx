
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-inner">

        <Link href="/" className="logo">
          <ShieldCheck size={30} />
          DeepGuard AI
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>

          <Link href="/detect">
            Detect
          </Link>

          <Link href="/about">
            About
          </Link>
        </div>

      </div>
    </nav>
  );
}
