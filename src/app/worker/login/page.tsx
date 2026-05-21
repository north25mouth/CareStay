"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function WorkerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // MVP: モックログイン（Firebase Auth接続後に差し替え）
    await new Promise((r) => setTimeout(r, 600));
    router.push("/worker/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <div className="text-5xl mb-3">👷</div>
          <h1 className="text-2xl font-bold text-slate-800">おかえりなさい</h1>
          <p className="text-slate-500 text-sm mt-1">Welcome back</p>
        </div>

        <Card className="shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">ログイン / Login</CardTitle>
            <CardDescription className="text-xs">メールアドレスとパスワードを入力してください</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm">メール / Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="worker@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 text-base"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-sm">パスワード / Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 text-base"
                />
              </div>
              <Button type="submit" className="w-full h-12 text-base mt-2" disabled={loading}>
                {loading ? "ログイン中..." : "ログイン / Login"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400">
          MVP Demo — パスワードを忘れた場合は管理者にお問い合わせください
        </p>
      </div>
    </div>
  );
}
