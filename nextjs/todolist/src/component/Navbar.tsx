import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          📝 Todo App
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
