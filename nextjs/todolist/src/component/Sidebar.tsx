import Link from "next/link";
import { TASKS } from "../lib/task";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-gray-50 p-6">
      <h2 className="mb-4 text-lg font-semibold">Categories</h2>

      <ul className="space-y-2">
        {Object.keys(TASKS).map((slug) => (
          <li key={slug}>
            <Link
              href={`/${slug}`}
              className="block rounded-lg p-2 hover:bg-gray-200"
            >
              {slug}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
