import { useLocation } from "react-router-dom";
export default function NotFound() {
  const location = useLocation();
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-6xl font-black text-gray-200">404</h1>
      <p className="text-xl font-semibold mt-4">Page not found</p>
      <p className="mt-2 text-gray-400 font-mono">{location.pathname}</p>
    </div>
  );
}