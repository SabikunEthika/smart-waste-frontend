"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardShell, SectionHeading, StatusBadge, LoadingBlock } from "../../../../components/ui";
import { api, type RequestRecord } from "../../../../lib/api";

const payableStatuses = ["REQUESTED", "APPROVED", "SCHEDULED", "AWAITING_PAYMENT"];

export default function RequestDetailsPage() {
  const params = useParams<{ id: string }>();
  const [request, setRequest] = useState<RequestRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (params.id) api<RequestRecord>(`/requests/${params.id}`).then(setRequest).catch((e) => setError(e instanceof Error ? e.message : "Unable to load request")).finally(() => setLoading(false));
  }, [params.id]);

  async function cancel() {
    if (!request) return;
    setCancelling(true);
    try { setRequest(await api<RequestRecord>(`/requests/${request.id ?? request._id}/cancel`, { method: "POST" })); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to cancel request"); }
    finally { setCancelling(false); }
  }

  if (loading) return <DashboardShell title="Request details"><LoadingBlock /></DashboardShell>;
  if (!request) return <DashboardShell title="Request details"><div className="form-error">{error || "Request not found"}</div></DashboardShell>;

  const canCancel = ["REQUESTED", "APPROVED", "SCHEDULED"].includes(request.status);
  const canPay = payableStatuses.includes(request.status) && request.paymentStatus !== "PAID";

  return <DashboardShell title="Request details" subtitle={request.requestNumber}>
    <div className="detail-layout">
      <section className="panel">
        <div className="detail-top"><div><p className="eyebrow">REQUEST {request.requestNumber}</p><h2>{request.items.map((item) => item.categoryName).join(" · ")} collection</h2><p className="muted">Created {new Date(request.createdAt ?? request.preferredDate).toLocaleDateString()}</p></div><StatusBadge status={request.status} /></div>
        <div className="timeline"><div className={request.status !== "CANCELLED" ? "done" : ""}><span>1</span><div><b>Request submitted</b><small>Awaiting admin review</small></div></div><div className={!['REQUESTED', 'REJECTED', 'CANCELLED'].includes(request.status) ? "done" : ""}><span>2</span><div><b>Admin approval</b><small>{request.operatorId ? `Assigned to ${request.operatorId.name}` : "Not assigned yet"}</small></div></div><div className={!['REQUESTED', 'APPROVED', 'REJECTED', 'CANCELLED'].includes(request.status) ? "done" : ""}><span>3</span><div><b>Pickup and collection</b><small>{request.confirmedDate ? new Date(request.confirmedDate).toLocaleDateString() : "Waiting for schedule"}</small></div></div><div className={!['REQUESTED', 'APPROVED', 'SCHEDULED', 'COLLECTED', 'AWAITING_PAYMENT', 'REJECTED', 'CANCELLED'].includes(request.status) ? "done" : ""}><span>4</span><div><b>Payment and recycling</b><small>{request.paymentStatus}</small></div></div></div>
        <SectionHeading title="Pickup information" /><div className="detail-grid"><div><small>Address</small><b>{request.pickupAddress}<br />{request.city}</b></div><div><small>Assigned operator</small><b>{request.operatorId?.name ?? "Waiting for assignment"}<br /><span className="muted">{request.operatorId?.phone ?? ""}</span></b></div><div><small>Estimated fee</small><b>৳{request.estimatedFee.toLocaleString()}</b></div><div><small>Payment status</small><StatusBadge status={request.paymentStatus} /></div></div>
        <SectionHeading title="Materials" /><div className="table-wrap"><table><thead><tr><th>Category</th><th>Estimated</th><th>Actual</th><th>Price/kg</th></tr></thead><tbody>{request.items.map((item) => <tr key={item.categoryId}><td>{item.categoryName}</td><td>{item.estimatedWeight} kg</td><td>{item.actualWeight ?? "—"} kg</td><td>৳{item.pricePerKg}</td></tr>)}</tbody></table></div>
        {request.rejectionReason && <div className="form-error">Rejection reason: {request.rejectionReason}</div>}{error && <div className="form-error">{error}</div>}
      </section>
      <aside className="panel side-summary"><p className="eyebrow">PAYMENT SUMMARY</p><h3>Collection amount</h3><div className="summary-line"><span>{request.finalFee ? "Final fee" : "Estimated fee"}</span><b>৳{(request.finalFee ?? request.estimatedFee).toLocaleString()}</b></div><hr /><div className="summary-line total"><span>Total</span><b>৳{(request.finalFee ?? request.estimatedFee).toLocaleString()}</b></div>{canPay && <Link className="button button-primary full" href={`/dashboard/payments?requestId=${request.id ?? request._id}`}>Pay now</Link>}{canCancel && <button className="button button-ghost full" onClick={cancel} disabled={cancelling}>{cancelling ? "Cancelling…" : "Cancel request"}</button>}<Link className="button button-soft full" href="/dashboard/requests">← Back to requests</Link></aside>
    </div>
  </DashboardShell>;
}
