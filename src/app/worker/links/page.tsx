import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const LINKS = [
  {
    category: "日本語学習 / Japanese",
    items: [
      { title: "NHK World 語学講座", description: "NHK Japanese Language Lessons", url: "https://www3.nhk.or.jp/nhkworld/en/learnjapanese/", emoji: "📺" },
      { title: "みんなの日本語", description: "Minna no Nihongo Resources", url: "https://www.ask-books.com/mnn/", emoji: "📚" },
      { title: "ひらがな・カタカナ練習", description: "Hiragana & Katakana Practice", url: "https://www.nhk.or.jp/lesson/", emoji: "✍️" },
    ],
  },
  {
    category: "介護専門用語 / Care Terminology",
    items: [
      { title: "介護用語集（日英対応）", description: "Care terminology in Japanese and English", url: "https://kaigo.homes.co.jp/manual/", emoji: "🏥" },
      { title: "EPA介護福祉士候補者サポート", description: "EPA Care Worker Support Information", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/gaikokujin/page10.html", emoji: "🌐" },
    ],
  },
  {
    category: "生活サポート / Daily Life",
    items: [
      { title: "在留外国人支援ポータル", description: "Support Portal for Foreign Residents", url: "https://www.moj.go.jp/isa/", emoji: "🗾" },
      { title: "ひまわり（法的サポート）", description: "Himawari Legal Support Line", url: "https://www.houterasu.or.jp/", emoji: "⚖️" },
      { title: "よりそいホットライン", description: "Yorisohi Hotline — Mental health support", url: "https://comarigoto.jp/", emoji: "📞" },
    ],
  },
  {
    category: "メンタルヘルス / Mental Health",
    items: [
      { title: "こころの健康相談統一ダイヤル", description: "Mental Health Consultation Hotline", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/", emoji: "💚" },
      { title: "外国人生活相談センター", description: "Foreign Residents' Life Consultation", url: "https://www.clair.or.jp/j/multiculture/", emoji: "🌍" },
    ],
  },
];

export default function WorkerLinksPage() {
  return (
    <div className="p-4 max-w-lg mx-auto space-y-5">
      <div className="pt-4">
        <h1 className="text-xl font-bold text-slate-800">学習・サポートリンク 📚</h1>
        <p className="text-slate-500 text-sm mt-1">Learning & Support Resources</p>
      </div>

      {LINKS.map((section) => (
        <Card key={section.category}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-slate-600">{section.category}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            {section.items.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-colors group"
              >
                <span className="text-2xl">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 group-hover:text-blue-700 truncate">{item.title}</p>
                  <p className="text-xs text-slate-400 truncate">{item.description}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-blue-400 flex-shrink-0" />
              </a>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
