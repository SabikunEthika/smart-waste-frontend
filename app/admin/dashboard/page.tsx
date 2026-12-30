import Link from "next/link";
import { DashboardShell, SectionHeading, StatCard, StatusBadge } from "../../../components/ui";
import { mockRequests } from "../../../lib/api";

const activity = [
  { title: "New pickup request", detail: "GW-2026-8B2D7C · Dhanmondi", time: "8 min ago", tone: "amber" },
  { title: "Payment received", detail: "৳1,240 · customer@greenloop.eco", time: "24 min ago", tone: "green" },
  { title: "Operator completed pickup", detail: "Rafiq Hasan · Banani", time: "42 min ago", tone: "blue" },
];

export default function AdminDashboard() {
  return <DashboardShell role="ADMIN" title="Admin control center" subtitle="Monitor the network, resolve exceptions, and keep GreenLoop moving.">
    <div className="admin-quick-actions">
      <Link className="button button-primary" href="/admin/requests">Review requests <span>↗</span></Link>
      <Link className="button button-soft" href="/admin/operators">Manage operators</Link>
      <Link className="button button-ghost" href="/admin/areas">Service coverage</Link>
    </div>
    <div className="stat-grid admin-stat-grid">
      <StatCard label="Active customers" value="1,284" detail="↑ 8.4% this month" />
      <StatCard label="Open requests" value="26" detail="Needs assignment" tone="blue" />
      <StatCard label="Collected this month" value="8.4t" detail="Across 3 service areas" tone="sand" />
      <StatCard label="Gross revenue" value="৳1.82m" detail="↑ 12.1% this month" tone="violet" />
    </div>
    <div className="admin-command-grid">
      <section className="panel admin-queue-panel">
        <SectionHeading title="Operations queue" action={<Link className="text-link" href="/admin/requests">View all requests ↗</Link>} />
        <div className="admin-queue-list">
          <Link href="/admin/requests"><span className="attention-icon amber">!</span><span><b>26 requests need assignment</b><small>Route them to an available operator</small></span><strong>→</strong></Link>
          <Link href="/admin/requests"><span className="attention-icon blue">৳</span><span><b>8 payments are pending</b><small>Follow up on unpaid collections</small></span><strong>→</strong></Link>
          <Link href="/admin/operators"><span className="attention-icon green">♙</span><span><b>2 operators below capacity</b><small>Review workload distribution</small></span><strong>→</strong></Link>
        </div>
      </section>
      <section className="panel admin-health-panel">
        <SectionHeading title="Network health" />
        <div className="health-score"><strong>96%</strong><span>service health</span></div>
        <div className="health-row"><span><i className="health-dot healthy" />API services</span><b>Operational</b></div>
        <div className="health-row"><span><i className="health-dot healthy" />Payment processing</span><b>Operational</b></div>
        <div className="health-row"><span><i className="health-dot healthy" />Collection coverage</span><b>3 areas active</b></div>
      </section>
    </div>
    <div className="admin-command-grid">
      <section className="panel">
        <SectionHeading title="Request throughput" action={<span className="muted">Last 30 days</span>} />
        <div className="line-chart admin-chart"><div className="chart-labels"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div><svg viewBox="0 0 500 180" preserveAspectRatio="none"><path d="M0 142 C55 128, 75 116, 120 126 S190 72, 238 92 S310 52, 356 70 S430 18, 500 35" fill="none" stroke="currentColor" strokeWidth="4"/><path d="M0 142 C55 128, 75 116, 120 126 S190 72, 238 92 S310 52, 356 70 S430 18, 500 35 V180 H0Z" fill="currentColor" opacity=".08"/></svg></div>
      </section>
      <section className="panel">
        <SectionHeading title="Operator capacity" action={<Link className="text-link" href="/admin/operators">Manage ↗</Link>} />
        <div className="capacity-item"><span><b>Rafiq Hasan</b><small>8 assigned · 31 completed</small></span><strong>82%</strong></div>
        <div className="capacity-bar"><i style={{ width: "82%" }} /></div>
        <div className="capacity-item"><span><b>Shuvo Karim</b><small>6 assigned · 24 completed</small></span><strong>64%</strong></div>
        <div className="capacity-bar"><i style={{ width: "64%" }} /></div>
        <div className="capacity-item"><span><b>Unassigned queue</b><small>26 requests waiting</small></span><strong className="warning-text">High</strong></div>
      </section>
    </div>
    <div className="admin-command-grid">
      <section className="panel">
        <SectionHeading title="Recent admin activity" action={<span className="muted">Live feed</span>} />
        <div className="admin-activity-list">{activity.map((item) => <div key={item.title}><span className={`activity-dot ${item.tone}`} /><span><b>{item.title}</b><small>{item.detail}</small></span><time>{item.time}</time></div>)}</div>
      </section>
      <section className="panel">
        <SectionHeading title="Latest requests" action={<Link className="text-link" href="/admin/requests">Open queue ↗</Link>} />
        <div className="admin-mini-table">{mockRequests.slice(0, 3).map((item) => <Link href="/admin/requests" key={item.id}><span><b>{item.requestNumber}</b><small>{item.customer}</small></span><StatusBadge status={item.status} /><strong>৳{item.estimatedFee}</strong></Link>)}</div>
      </section>
    </div>
  </DashboardShell>;
}
