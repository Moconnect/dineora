export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm">© {new Date().getFullYear()} Lumina Reserve. All rights reserved.</p>
        <p className="text-xs text-gray-500 mt-2">Crafted by Modev for seamless dining experiences.</p>
      </div>
    </footer>
  );
}