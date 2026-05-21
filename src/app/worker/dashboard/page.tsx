"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle } from "lucide-react";

const MOODS = [
  { score: 1, emoji: "😞", label: "とても辛い", labelEn: "Very bad" },
  { score: 2, emoji: "😟", label: "辛い", labelEn: "Bad" },
  { score: 3, emoji: "😐", label: "普通", labelEn: "Okay" },
  { score: 4, emoji: "😊", label: "良い", labelEn: "Good" },
  { score: 5, emoji: "😄", label: "とても良い", labelEn: "Great" },
];

export default function WorkerDashboardPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!selected) return;
    setLoading(true);
    // MVP: Firestore接続後に差し替え
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
        <CheckCircle className="w-20 h-20 text-green-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">送信しました！</h2>
        <p className="text-slate-500 mt-2">Thank you! Your check-in was recorded.</p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => { setSubmitted(false); setSelected(null); setComment(""); }}
        >
          もう一度送る
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-lg mx-auto space-y-5">
      <div className="pt-4">
        <h1 className="text-xl font-bold text-slate-800">こんにちは、Huong さん 👋</h1>
        <p className="text-slate-500 text-sm mt-1">今日の気分を教えてください / How are you feeling today?</p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">週次チェックイン</CardTitle>
          <CardDescription className="text-xs">Weekly Check-in — 1タップで完了します</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-5 gap-2">
            {MOODS.map((mood) => (
              <button
                key={mood.score}
                onClick={() => setSelected(mood.score)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all ${
                  selected === mood.score
                    ? "border-blue-500 bg-blue-50 shadow-sm"
                    : "border-transparent bg-slate-50 hover:border-slate-200"
                }`}
              >
                <span className="text-3xl">{mood.emoji}</span>
                <span className="text-[10px] text-slate-500 leading-tight text-center">{mood.label}</span>
              </button>
            ))}
          </div>

          {selected && (
            <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <p className="text-sm text-slate-600">
                一言メモ（任意）/ Note (optional)
              </p>
              <Textarea
                placeholder="今日のことを少し教えてください... / Tell us a little..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="resize-none text-base"
                rows={3}
              />
            </div>
          )}

          <Button
            className="w-full h-12 text-base"
            disabled={!selected || loading}
            onClick={handleSubmit}
          >
            {loading ? "送信中..." : "送信する / Submit"}
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-100">
        <CardContent className="pt-4 pb-4">
          <p className="text-sm text-blue-700 font-medium">困っていることがありますか？</p>
          <p className="text-xs text-blue-500 mt-1">Do you need support? Use the consultation tab below.</p>
        </CardContent>
      </Card>
    </div>
  );
}
