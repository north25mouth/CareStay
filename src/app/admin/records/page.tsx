"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, FileText, CalendarDays } from "lucide-react";
import { mockWorkers, mockSupportRecords } from "@/lib/mock-data";

interface FormState {
  workerId: string;
  type: "interview" | "daily_support" | "";
  date: string;
  content: string;
  nextAction: string;
}

const TYPE_LABEL: Record<string, string> = {
  interview: "面談",
  daily_support: "日常支援",
};

export default function AdminRecordsPage() {
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedRecords, setSavedRecords] = useState(mockSupportRecords);
  const [form, setForm] = useState<FormState>({
    workerId: "",
    type: "",
    date: new Date().toISOString().split("T")[0],
    content: "",
    nextAction: "",
  });

  const handleSave = async () => {
    if (!form.workerId || !form.type || !form.content) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    const newRecord = {
      id: `sr${Date.now()}`,
      workerId: form.workerId,
      adminId: "a1",
      facilityId: "f1",
      type: form.type as "interview" | "daily_support",
      content: form.content,
      nextAction: form.nextAction,
      date: form.date,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      createdAt: { toMillis: () => Date.now() } as any,
    };
    setSavedRecords((prev) => [newRecord, ...prev]);
    setForm({ workerId: "", type: "", date: new Date().toISOString().split("T")[0], content: "", nextAction: "" });
    setSaving(false);
    setShowForm(false);
  };

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">支援記録</h1>
          <p className="text-slate-500 text-sm mt-1">面談・日常支援の記録を管理します</p>
        </div>
        <Button onClick={() => setShowForm((v) => !v)} className="gap-2">
          <Plus className="w-4 h-4" />
          新規記録
        </Button>
      </div>

      {showForm && (
        <Card className="border-blue-100">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="w-4 h-4" />
              支援記録の入力
            </CardTitle>
            <CardDescription className="text-xs">面談・支援内容を記録します</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="worker">対象職員</Label>
                <Select value={form.workerId} onValueChange={(v) => { if (v) setForm((f) => ({ ...f, workerId: v })); }}>
                  <SelectTrigger id="worker">
                    <SelectValue placeholder="職員を選択..." />
                  </SelectTrigger>
                  <SelectContent>
                    {mockWorkers.map((w) => (
                      <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="type">記録種別</Label>
                <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v as "interview" | "daily_support" }))}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="種別を選択..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="interview">面談</SelectItem>
                    <SelectItem value="daily_support">日常支援</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="date">実施日</Label>
              <Input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="content">支援内容・記録</Label>
              <Textarea
                id="content"
                placeholder="面談・支援の内容を詳しく記録してください..."
                value={form.content}
                onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                rows={4}
                className="resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="nextAction">次回のアクション</Label>
              <Input
                id="nextAction"
                placeholder="次回の対応・フォローアップ内容..."
                value={form.nextAction}
                onChange={(e) => setForm((f) => ({ ...f, nextAction: e.target.value }))}
              />
            </div>

            <div className="flex gap-3 pt-1">
              <Button onClick={handleSave} disabled={!form.workerId || !form.type || !form.content || saving} className="flex-1">
                {saving ? "保存中..." : "保存する"}
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>キャンセル</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Records list */}
      <div className="space-y-3">
        {savedRecords
          .sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis())
          .map((record) => {
            const worker = mockWorkers.find((w) => w.id === record.workerId);
            return (
              <Card key={record.id} className="hover:border-slate-300 transition-colors">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-sm font-semibold text-slate-800">{worker?.name ?? "不明"}</span>
                        <Badge variant="outline" className="text-xs">
                          {TYPE_LABEL[record.type] ?? record.type}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-slate-400">
                          <CalendarDays className="w-3 h-3" />
                          {record.date}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{record.content}</p>
                      {record.nextAction && (
                        <p className="text-xs text-blue-600 mt-2 flex items-center gap-1">
                          <span className="font-medium">次回アクション:</span>
                          {record.nextAction}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
      </div>
    </div>
  );
}
