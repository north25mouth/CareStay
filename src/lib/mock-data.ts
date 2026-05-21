import { Timestamp } from "firebase/firestore";
import { User, CheckIn, Consultation, SupportRecord } from "./types";

const now = Timestamp.now();
const daysAgo = (n: number) => Timestamp.fromMillis(Date.now() - n * 86400000);

// ─────────────────────────────────────────────
// 職員3人（リスクレベルが異なるテストシナリオ）
// ─────────────────────────────────────────────

export const mockWorkers: User[] = [
  // 🔴 要注意: 入職3ヶ月、夜勤疲弊・孤立気味
  {
    id: "w1",
    role: "worker",
    name: "Nguyen Thi Huong",
    facilityId: "f1",
    language: "vi",
    createdAt: daysAgo(90),
  },
  // 🟡 注意: 入職6ヶ月、言語面で不安あり・経過観察中
  {
    id: "w2",
    role: "worker",
    name: "Carlos Reyes",
    facilityId: "f1",
    language: "tl",
    createdAt: daysAgo(180),
  },
  // 🟢 良好: 入職1年、適応良好・積極的
  {
    id: "w3",
    role: "worker",
    name: "Amara Diallo",
    facilityId: "f1",
    language: "fr",
    createdAt: daysAgo(365),
  },
];

// ─────────────────────────────────────────────
// チェックイン履歴
// ─────────────────────────────────────────────

export const mockCheckIns: CheckIn[] = [
  // Nguyen Thi Huong — 直近3回すべて低スコア → 🔴
  { id: "c1",  workerId: "w1", facilityId: "f1", moodScore: 1, comment: "夜勤明けで体がきつい。眠れない。", createdAt: daysAgo(2) },
  { id: "c2",  workerId: "w1", facilityId: "f1", moodScore: 2, comment: "先輩に注意された。何が悪いかわからない。", createdAt: daysAgo(9) },
  { id: "c3",  workerId: "w1", facilityId: "f1", moodScore: 2, comment: "", createdAt: daysAgo(16) },
  { id: "c4",  workerId: "w1", facilityId: "f1", moodScore: 3, comment: "少しだけ慣れてきた", createdAt: daysAgo(30) },
  { id: "c5",  workerId: "w1", facilityId: "f1", moodScore: 4, comment: "利用者さんに「ありがとう」と言ってもらえた", createdAt: daysAgo(44) },

  // Carlos Reyes — 平均3点前後・波がある → 🟡
  { id: "c6",  workerId: "w2", facilityId: "f1", moodScore: 3, comment: "日本語の記録がまだ難しい", createdAt: daysAgo(3) },
  { id: "c7",  workerId: "w2", facilityId: "f1", moodScore: 4, comment: "チームワークが良かった", createdAt: daysAgo(10) },
  { id: "c8",  workerId: "w2", facilityId: "f1", moodScore: 2, comment: "家族と連絡が取れなかった。少し気持ちが落ちた。", createdAt: daysAgo(17) },
  { id: "c9",  workerId: "w2", facilityId: "f1", moodScore: 4, comment: "", createdAt: daysAgo(31) },
  { id: "c10", workerId: "w2", facilityId: "f1", moodScore: 3, comment: "普通の週でした", createdAt: daysAgo(45) },

  // Amara Diallo — 常に高スコア → 🟢
  { id: "c11", workerId: "w3", facilityId: "f1", moodScore: 5, comment: "今週も充実していた！", createdAt: daysAgo(1) },
  { id: "c12", workerId: "w3", facilityId: "f1", moodScore: 4, comment: "後輩の指導を任された。嬉しい。", createdAt: daysAgo(8) },
  { id: "c13", workerId: "w3", facilityId: "f1", moodScore: 5, comment: "", createdAt: daysAgo(15) },
  { id: "c14", workerId: "w3", facilityId: "f1", moodScore: 4, comment: "夜勤が多かったけど乗り越えた", createdAt: daysAgo(29) },
  { id: "c15", workerId: "w3", facilityId: "f1", moodScore: 5, comment: "日本語検定N2、合格した！！", createdAt: daysAgo(43) },
];

// ─────────────────────────────────────────────
// 相談履歴
// ─────────────────────────────────────────────

export const mockConsultations: Consultation[] = [
  // Nguyen Thi Huong — 未対応2件
  {
    id: "con1",
    workerId: "w1",
    facilityId: "f1",
    category: "職場の人間関係",
    message: "先輩スタッフから強い口調で注意される。何度もあり、怖くて職場に行くのが辛い。",
    status: "open",
    createdAt: daysAgo(3),
  },
  {
    id: "con2",
    workerId: "w1",
    facilityId: "f1",
    category: "体調・メンタル",
    message: "夜勤が週3回以上続いている。眠れない日が多く、食欲もない。",
    status: "in_progress",
    createdAt: daysAgo(11),
  },
  // Carlos Reyes — 対応中1件
  {
    id: "con3",
    workerId: "w2",
    facilityId: "f1",
    category: "言語・コミュニケーション",
    message: "ケア記録の書き方が分からない。間違えると怒られるのが心配で書くのが遅くなっている。",
    status: "in_progress",
    createdAt: daysAgo(8),
  },
  // Amara Diallo — 解決済み1件（参照用）
  {
    id: "con4",
    workerId: "w3",
    facilityId: "f1",
    category: "ビザ・在留資格",
    message: "特定技能への変更申請の書類が多くて困っていた。",
    status: "resolved",
    createdAt: daysAgo(60),
  },
];

// ─────────────────────────────────────────────
// 支援記録
// ─────────────────────────────────────────────

export const mockSupportRecords: SupportRecord[] = [
  {
    id: "sr1",
    workerId: "w1",
    adminId: "a1",
    facilityId: "f1",
    type: "interview",
    content:
      "Huong さんと個別面談（30分）。夜勤集中と先輩スタッフとの関係性について話を聞いた。本人は「辞めたいとは思っていないが、シフトを減らしてほしい」と話す。泣いていた場面もあり。",
    nextAction: "シフト長に夜勤上限を週2回に変更依頼。来週再度1on1実施。",
    date: "2026-05-14",
    createdAt: daysAgo(7),
  },
  {
    id: "sr2",
    workerId: "w1",
    adminId: "a1",
    facilityId: "f1",
    type: "daily_support",
    content:
      "申し送りの際に Huong さんの様子を観察。表情が暗く、他スタッフとの会話が少ない。短時間声がけを実施。「ありがとうございます」と応じる。",
    nextAction: "引き続き声がけを継続。面談フォローを忘れずに。",
    date: "2026-05-18",
    createdAt: daysAgo(3),
  },
  {
    id: "sr3",
    workerId: "w2",
    adminId: "a1",
    facilityId: "f1",
    type: "daily_support",
    content:
      "Carlos さんの記録業務をOJT形式でサポート。SOAP形式の書き方を例文を使って説明。「少しわかってきた」と前向きな反応。",
    nextAction: "来週の記録を一緒に確認する時間を設ける。",
    date: "2026-05-16",
    createdAt: daysAgo(5),
  },
  {
    id: "sr4",
    workerId: "w3",
    adminId: "a1",
    facilityId: "f1",
    type: "interview",
    content:
      "Amara さんと定期面談。今後のキャリアプランについて話し合い。介護福祉士取得を目指したいとのこと。施設としても資格取得支援制度の適用を検討する。",
    nextAction: "資格取得支援制度の詳細を調査・共有する。",
    date: "2026-05-01",
    createdAt: daysAgo(20),
  },
];

export const mockAdminUser: User = {
  id: "a1",
  role: "admin",
  name: "田中 支援担当",
  facilityId: "f1",
  language: "ja",
  createdAt: now,
};
