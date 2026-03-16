import Navbar from "../components/Navbar";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <Navbar/>
      <div className="not-found-content">
        <h1><span>404</span> – Page Not Found</h1>
        <p>Oops! The page you’re looking for doesn’t exist.</p>
        <Link href="/">Go Home</Link>
      </div>
    </main>
  )
}