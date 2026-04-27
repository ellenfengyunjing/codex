import { Card } from "@/components/ui/card";
import { reportStore } from "@/lib/store";

export default function ReportsPage() {
  const reports = reportStore.list();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Reports 日报</h1>
        <p className="text-sm text-zinc-400">自动生成跨 Agent 执行总结与增长机会洞察</p>
      </div>

      {reports.map((report) => (
        <Card key={report.id} className="space-y-3">
          <p className="text-sm text-zinc-400">Date: {report.date}</p>
          <div>
            <p className="mb-2 text-sm font-medium">今日完成</p>
            <ul className="space-y-1 text-sm text-zinc-300">{report.summary.map((item) => <li key={item}>• {item}</li>)}</ul>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">推荐机会</p>
            <ul className="space-y-1 text-sm text-zinc-300">{report.opportunities.map((item) => <li key={item}>• {item}</li>)}</ul>
          </div>
        </Card>
      ))}
    </div>
  );
}
