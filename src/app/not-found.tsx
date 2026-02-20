export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-gray-500 mb-8">
          お探しのページが見つかりませんでした。
        </p>
        <a
          href="/"
          className="inline-flex items-center px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-light transition"
        >
          トップに戻る
        </a>
      </div>
    </div>
  );
}
