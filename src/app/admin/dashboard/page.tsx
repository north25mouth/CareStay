"use client";

import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, Users, MessageCircle, TrendingUp } from "lucide-react";
import { mockWorkers, mockCheckIns, mockConsultations } from "@/lib/mock-data";
import { calcRiskLevel } from "@/lib/risk";
import { WorkerRiskInfo } from "@/lib/types";

const MOOD_EMOJI: Record<number, string> = { 1: "😞", 2: "😟", 3: "😐", 4: "😊", 5: "😄" };

function RiskBadge({ level }: { level: "red" | "yellow" | "green" }) {
  if (level === "red") return <Badge className="bg-red-100 text-red-700 border-red-200 hover:bg-red-100">🔴 要注意</Badge>;
  if (level === "yellow") return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-100">🟡 注意</Badge>;
  return <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100">🟢 良好</Badge>;
}

export default function AdminDashboardPage() {
  const workerRiskList = useMemo<WorkerRiskInfo[]>(() => {
    return mockWorkers.map((worker) => {
      const recentCheckIns = mockCheckIns
        .filter((c) => c.workerId === worker.id)
        .sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis());

      const openConsultations = mockConsultations.filter(
        (c) => c.workerId === worker.id && c.status !== "resolved"
      ).length;

      const riskLevel = calcRiskLevel(recentCheckIns, openConsultations);
      const lastMoodScore = recentCheckIns[0]?.moodScore ?? null;

      return { worker, recentCheckIns, riskLevel, lastMoodScore, openConsultations };
    }).sort((a, b) => {
      const order = { red: 0, yellow: 1, green: 2 };
      return order[a.riskLevel] - order[b.riskLevel];
    });
  }, []);

  const redCount = workerRiskList.filter((w) => w.riskLevel === "red").length;
  const yellowCount = workerRiskList.filter((w) => w.riskLevel === "yellow").length;
  const openCount = mockConsultations.filter((c) => c.status !== "resolved").length;

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">ダッシュボード</h1>
        <p className="text-slate-500 text-sm mt-1">職員の状態を一覧で確認できます</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-slate-400" />
              <div>
                <p className="text-2xl font-bold text-slate-800">{mockWorkers.length}</p>
                <p className="text-xs text-slate-500">職員総数</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-100">
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              <div>
                <p className="text-2xl font-bold text-red-600">{redCount}</p>
                <p className="text-xs text-slate-500">要注意</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-yellow-100">
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-yellow-400" />
              <div>
                <p className="text-2xl font-bold text-yellow-600">{yellowCount}</p>
                <p className="text-xs text-slate-500">注意</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-blue-100">
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center gap-3">
              <MessageCircle className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-2xl font-bold text-blue-600">{openCount}</p>
                <p className="text-xs text-slate-500">未対応相談</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Worker table */}
      <Card>
        <CardHeader>
          <CardTitle>職員一覧 — リスク状態</CardTitle>
          <CardDescription>直近のチェックインと未対応相談をもとに算出しています</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>氏名</TableHead>
                <TableHead>リスク</TableHead>
                <TableHead className="hidden sm:table-cell">直近の気分</TableHead>
                <TableHead className="hidden sm:table-cell">未対応相談</TableHead>
                <TableHead className="hidden md:table-cell">チェックイン回数</TableHead>
                <TableHead className="hidden md:table-cell">使用言語</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workerRiskList.map(({ worker, riskLevel, lastMoodScore, openConsultations, recentCheckIns }) => (
                <TableRow key={worker.id} className={riskLevel === "red" ? "bg-red-50/50" : ""}>
                  <TableCell className="font-medium text-slate-800">{worker.name}</TableCell>
                  <TableCell>
                    <RiskBadge level={riskLevel} />
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {lastMoodScore ? (
                      <span className="text-xl" title={`スコア: ${lastMoodScore}`}>
                        {MOOD_EMOJI[lastMoodScore]}
                      </span>
                    ) : (
                      <span className="text-slate-300 text-sm">未回答</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {openConsultations > 0 ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-700 text-xs font-bold">
                        {openConsultations}
                      </span>
                    ) : (
                      <span className="text-slate-300 text-sm">0</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-slate-500 text-sm">
                    {recentCheckIns.length}回
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="outline" className="text-xs">{worker.language.toUpperCase()}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent consultations */}
      <Card>
        <CardHeader>
          <CardTitle>未対応の相談</CardTitle>
          <CardDescription>対応が必要な相談一覧</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockConsultations
              .filter((c) => c.status !== "resolved")
              .map((consultation) => {
                const worker = mockWorkers.find((w) => w.id === consultation.workerId);
                return (
                  <div key={consultation.id} className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 bg-white">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${consultation.status === "open" ? "bg-red-400" : "bg-yellow-400"}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-slate-700">{worker?.name}</span>
                        <Badge variant="outline" className="text-xs">{consultation.category}</Badge>
                        <Badge
                          variant="outline"
                          className={`text-xs ${consultation.status === "open" ? "border-red-200 text-red-600" : "border-yellow-200 text-yellow-600"}`}
                        >
                          {consultation.status === "open" ? "未対応" : "対応中"}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-500 mt-1 truncate">{consultation.message}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
