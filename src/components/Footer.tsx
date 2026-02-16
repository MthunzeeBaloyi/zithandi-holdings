export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center text-sm text-neutral-500">
        <p className="mb-2 font-medium text-neutral-400">
          ZiThandi Holdings Pty Ltd
        </p>

        <p className="mb-4">
          A diversified holding company operating across technology,
          property, logistics, financial services and agriculture.
        </p>

        <p>
          © {new Date().getFullYear()} ZiThandi Holdings Pty Ltd.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}