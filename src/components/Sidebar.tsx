import { Home, BookOpen, BarChart3, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <nav className="h-screen w-64 bg-zinc-950 border-r border-zinc-800 p-4">
      <h1 className="text-xl font-bold mb-8">Dashboard</h1>

      <ul className="space-y-4">
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 cursor-pointer">
          <Home size={20} />
          Home
        </li>

        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 cursor-pointer">
          <BookOpen size={20} />
          Courses
        </li>

        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 cursor-pointer">
          <BarChart3 size={20} />
          Analytics
        </li>

        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 cursor-pointer">
          <Settings size={20} />
          Settings
        </li>
      </ul>
    </nav>
  );
}