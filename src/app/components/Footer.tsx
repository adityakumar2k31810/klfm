export function Footer() {
  return (
    <footer className="mt-16 border-t bg-gradient-to-r from-gray-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col items-center gap-3">

        {/* Logo + Name */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.jpeg"
            className="w-7 h-7 rounded-full shadow-sm"
          />
          <span className="font-medium text-gray-800 tracking-wide">
            Khaana Library
          </span>
        </div>

        {/* Subtle Tagline */}
        <p className="text-sm text-gray-500 text-center">
          Streamlining fee management with clarity and control
        </p>

        {/* Divider Line */}
        <div className="w-24 h-[2px] bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500 rounded-full" />

        {/* Copyright */}
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Khaana Library. All rights reserved.
        </p>
      </div>
    </footer>
  );
}