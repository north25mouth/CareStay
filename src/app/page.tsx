import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">CareStay</h1>
          <p className="mt-2 text-slate-500 text-sm">外国人介護職員の定着支援プラットフォーム</p>
        </div>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">どちらのアカウントですか？</CardTitle>
            <CardDescription>役割を選択してください</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/worker/login" className="block">
              <Button className="w-full h-14 text-base" size="lg">
                👷 介護職員（Worker）
              </Button>
            </Link>
            <Link href="/admin/dashboard" className="block">
              <Button variant="outline" className="w-full h-14 text-base" size="lg">
                🏥 施設管理者（Admin）
              </Button>
            </Link>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400">MVP Demo — Firebase接続設定後に本番運用可能</p>
      </div>
    </div>
  );
}
