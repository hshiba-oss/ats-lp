export default function Footer() {
  return (
    <footer className="bg-primary text-white/70 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-lg font-bold text-white tracking-tight">
              Opinio <span className="text-accent-light">ATS</span>
            </p>
            <p className="text-sm mt-1">採用判断を、再現可能にする。</p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a href="https://opinio.co.jp" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              運営会社
            </a>
            <a href="/privacy" className="hover:text-white transition">
              プライバシーポリシー
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} Opinio Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
