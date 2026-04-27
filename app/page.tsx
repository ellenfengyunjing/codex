import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EfficiencyChart, SuccessChart, TrendChart } from "@/components/charts";
import { getDashboard } from "@/lib/store";

export default function DashboardPage() {
  const data = getDashboard();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-zinc-400">OPC Agent OS 总览与关键运营指标</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card><p className="text-xs text-zinc-400">今日任务总数</p><p className="mt-2 text-2xl font-semibold">{data.metrics.totalTasks}</p></Card>
        <Card><p className="text-xs text-zinc-400">成功率</p><p className="mt-2 text-2xl font-semibold">{data.metrics.successRate}</p></Card>
        <Card><p className="text-xs text-zinc-400">节省工时</p><p className="mt-2 text-2xl font-semibold">{data.metrics.hoursSaved}</p></Card>
        <Card><p className="text-xs text-zinc-400">待审核</p><p className="mt-2 text-2xl font-semibold">{data.metrics.pendingReview}</p></Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2"><p className="mb-3 text-sm">每日任务趋势</p><TrendChart data={data.charts.trend} /></Card>
        <Card><p className="mb-3 text-sm">Agent在线状态</p><div className="space-y-2">{data.agents.map((agent) => <div key={agent.id} className="flex items-center justify-between rounded-md bg-zinc-900 p-2 text-sm"><span>{agent.name}</span><Badge className="capitalize">{agent.status}</Badge></div>)}</div></Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card><p className="mb-3 text-sm">Agent效率排行</p><EfficiencyChart data={data.charts.efficiency} /></Card>
        <Card><p className="mb-3 text-sm">成功率趋势</p><SuccessChart data={data.charts.successTrend} /></Card>
      </div>

      <Card>
        <p className="mb-3 text-sm">最近生成报告</p>
        <ul className="space-y-2 text-sm text-zinc-300">
          {data.reports[0]?.summary.map((item) => <li key={item}>• {item}</li>)}
        </ul>
      </Card>
    </div>
  );
}
