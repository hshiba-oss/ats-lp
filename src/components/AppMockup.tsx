export default function AppMockup() {
  const candidates = [
    { name: "田中 太郎", channel: "リクナビ", stage: "一次面接", match: 87, reason: "実務経験5年+、リーダー経験あり" },
    { name: "佐藤 花子", channel: "エージェント", stage: "最終面接", match: 92, reason: "技術力◎、カルチャーフィット◎" },
    { name: "鈴木 一郎", channel: "リファラル", stage: "書類選考", match: 74, reason: "AI自動評価: スキルマッチ" },
    { name: "高橋 美咲", channel: "自社サイト", stage: "内定", match: 95, reason: "全面接官が高評価、即戦力" },
  ];

  const stageColor: Record<string, string> = {
    書類選考: "bg-blue-100 text-blue-700",
    一次面接: "bg-amber-100 text-amber-700",
    最終面接: "bg-green-100 text-green-700",
    内定: "bg-emerald-100 text-emerald-700",
  };

  const channelColor: Record<string, string> = {
    リクナビ: "bg-purple-100 text-purple-700",
    エージェント: "bg-pink-100 text-pink-700",
    リファラル: "bg-teal-100 text-teal-700",
    自社サイト: "bg-indigo-100 text-indigo-700",
  };

  return (
    <div className="rounded-xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10">
      {/* Browser chrome */}
      <div className="bg-gray-800 px-4 py-2.5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-400 text-center">
            app.opinio-ats.com/candidates
          </div>
        </div>
      </div>

      {/* App UI */}
      <div className="bg-white text-left">
        {/* Top nav */}
        <div className="bg-primary px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="text-white font-bold text-sm">
              Opinio <span className="text-accent">ATS</span>
            </span>
            <div className="hidden sm:flex gap-4 text-xs text-white/60">
              <span className="text-white/90 border-b border-accent pb-0.5">
                候補者
              </span>
              <span>求人</span>
              <span>評価</span>
              <span>分析</span>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex gap-6 text-xs">
          <div>
            <span className="text-gray-400">総候補者</span>
            <span className="ml-1.5 font-semibold text-primary">128</span>
          </div>
          <div>
            <span className="text-gray-400">判断記録率</span>
            <span className="ml-1.5 font-semibold text-accent">94%</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-gray-400">平均マッチ度</span>
            <span className="ml-1.5 font-semibold text-secondary">82%</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-left">
                <th className="px-4 py-2 font-medium">候補者名</th>
                <th className="px-4 py-2 font-medium">ステータス</th>
                <th className="px-4 py-2 font-medium hidden sm:table-cell">マッチ度</th>
                <th className="px-4 py-2 font-medium hidden sm:table-cell">判断理由</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((c, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-50 hover:bg-gray-50/50"
                >
                  <td className="px-4 py-2.5">
                    <div className="font-medium text-gray-700">{c.name}</div>
                    <span
                      className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium mt-0.5 ${channelColor[c.channel]}`}
                    >
                      {c.channel}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium ${stageColor[c.stage]}`}
                    >
                      {c.stage}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 hidden sm:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full"
                          style={{ width: `${c.match}%` }}
                        />
                      </div>
                      <span className="text-gray-500 font-medium">
                        {c.match}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-gray-400 hidden sm:table-cell max-w-[180px] truncate">
                    {c.reason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
