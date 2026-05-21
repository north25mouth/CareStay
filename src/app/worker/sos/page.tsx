"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle } from "lucide-react";

const CATEGORIES = [
  { id: "workplace", label: "職場の人間関係", labelEn: "Workplace relations", emoji: "👥" },
  { id: "tasks", label: "業務内容・仕事", labelEn: "Job duties", emoji: "📋" },
  { id: "language", label: "言語・コミュニケーション", labelEn: "Language / Communication", emoji: "💬" },
  { id: "living", label: "生活・住居", labelEn: "Daily life / Housing", emoji: "🏠" },
  { id: "visa", label: "ビザ・在留資格", labelEn: "Visa / Residency", emoji: "📄" },
  { id: "health", label: "体調・メンタル", labelEn: "Health / Mental", emoji: "❤️‍🩹" },
  { id: "other", label: "その他", labelEn: "Other", emoji: "💭" },
];

const RECIPIENTS = [
  { id: "admin", label: "施設の担当者", labelEn: "Facility staff", emoji: "🏥" },
  { id: "anonymous", label: "匿名で相談", labelEn: "Anonymous", emoji: "🔒" },
];

export default function WorkerSOSPage() {
  const [category, setCategory] = useState<string | null>(null);
  const [recipient, setRecipient] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!category || !recipient) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
        <CheckCircle className="w-20 h-20 text-green-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">相談を受け付けました</h2>
        <p className="text-slate-500 mt-2 text-sm">Your message has been received. Someone will follow up with you.</p>
        <Button variant="outline" className="mt-8" onClick={() => { setSubmitted(false); setCategory(null); setRecipient(null); setMessage(""); }}>
          もう一度相談する
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-lg mx-auto space-y-5">
      <div className="pt-4">
        <h1 className="text-xl font-bold text-slate-800">相談する 💬</h1>
        <p className="text-slate-500 text-sm mt-1">Consultation — 安心して相談してください</p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">何について相談しますか？</CardTitle>
          <CardDescription className="text-xs">What would you like to talk about?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all ${
                  category === cat.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <span className="text-xl">{cat.emoji}</span>
                <div>
                  <p className="text-xs font-medium text-slate-700">{cat.label}</p>
                  <p className="text-[10px] text-slate-400">{cat.labelEn}</p>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">誰に相談しますか？</CardTitle>
          <CardDescription className="text-xs">Who do you want to contact?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {RECIPIENTS.map((r) => (
              <button
                key={r.id}
                onClick={() => setRecipient(r.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  recipient === r.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <span className="text-3xl">{r.emoji}</span>
                <div className="text-center">
                  <p className="text-xs font-medium text-slate-700">{r.label}</p>
                  <p className="text-[10px] text-slate-400">{r.labelEn}</p>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">メッセージ（任意）</CardTitle>
          <CardDescription className="text-xs">Message (optional)</CardDescription>
        </CardHeader>
        <CardContent>
          <Label className="sr-only">メッセージ</Label>
          <Textarea
            placeholder="詳しく教えてください... / Tell us more..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="resize-none text-base"
            rows={4}
          />
        </CardContent>
      </Card>

      <Button
        className="w-full h-12 text-base"
        disabled={!category || !recipient || loading}
        onClick={handleSubmit}
      >
        {loading ? "送信中..." : "送信する / Submit"}
      </Button>
    </div>
  );
}
