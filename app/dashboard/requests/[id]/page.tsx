"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardShell, SectionHeading, StatusBadge } from "../../../../components/ui";
import { api, mockRequests } from "../../../../lib/api";

export default function RequestDetailsPage() {
  const params = useParams<{ id: string }>();
  const request = mockRequests.find((item) => item.id === params.id) ?? mockRequests[0];
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { if (request.id === "r2" && localStorage.getItem("greenloop-demo-paid-r2") === "true") setPaid(true); }, [request.id]);
  const awaitingPayment = request.status === "AWAITING_PAYMENT" && !paid;

  async function payNow() {
    setLoading(true);
    setError("");
    try {
      const result = request.id === "r2"
        ? await api<{ checkoutUrl?: string }>("/payments/demo-checkout", { method: "POST", body: JSON.stringify({ amount: request.estimatedFee, requestNumber: request.requestNumber }) })
        : await api<{ checkoutUrl?: string }>(`/payments/${request.id}/checkout`, { method: "POST" });
      if (result.checkoutUrl) window.location.assign(result.checkoutUrl);
      else setPaid(true);
    } catch (paymentError) {
      if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") setPaid(true);
      else setError(paymentError instanceof Error ? paymentError.message : "Unable to start payment");
    } finally {
      setLoading(false);
    }
  }

  return <DashboardShell title="Request details" subtitle={request.requestNumber}><div className="detail-layout"><section className="panel"><div className="detail-top"><div><p className="eyebrow">REQUEST {request.requestNumber}</p><h2>{request.categories} collection</h2><p className="muted">Created on {request.date}</p></div><StatusBadge status={paid ? "PAID" : request.status}/></div><div className="timeline"><div className="done"><span>✓</span><div><b>Request submitted</b><small>{request.date}</small></div></div><div className="done"><span>✓</span><div><b>Approved by GreenLoop</b><small>Operator assigned</small></div></div><div className={request.status === "AWAITING_PAYMENT" ? "done" : "active"}><span>{request.status === "AWAITING_PAYMENT" ? "✓" : "3"}</span><div><b>{request.status === "AWAITING_PAYMENT" ? "Waste collected" : "Pickup scheduled"}</b><small>{request.status === "AWAITING_PAYMENT" ? "Final fee calculated" : "Waiting for pickup"}</small></div></div><div className={request.status === "AWAITING_PAYMENT" ? "active" : ""}><span>{request.status === "AWAITING_PAYMENT" ? "4" : "5"}</span><div><b>{request.status === "AWAITING_PAYMENT" ? "Payment" : "Collection & recycling"}</b><small>{request.status === "AWAITING_PAYMENT" ? "Ready to pay" : "Waiting for pickup"}</small></div></div></div><SectionHeading title="Pickup information"/><div className="detail-grid"><div><small>Address</small><b>{request.pickupAddress}<br/>Dhaka</b></div><div><small>Assigned operator</small><b>Rafiq Hasan<br/><span className="muted">+880 1700 111222</span></b></div><div><small>Collection fee</small><b>৳{request.estimatedFee}</b></div><div><small>Payment status</small><StatusBadge status={paid ? "PAID" : awaitingPayment ? "UNPAID" : "PAID"}/></div></div>{error && <div className="form-error">{error}</div>}</section><aside className="panel side-summary"><p className="eyebrow">MATERIAL SUMMARY</p><h3>Collection amount</h3><div className="summary-line"><span>{request.categories}</span><b>৳{request.estimatedFee}</b></div><hr/><div className="summary-line total"><span>Total</span><b>৳{request.estimatedFee}</b></div>{awaitingPayment && <button className="button button-primary full" onClick={payNow} disabled={loading}>{loading ? "Opening Stripe…" : `Pay ৳${request.estimatedFee} now`}</button>}{paid && <div className="success-card"><span>✓</span><p>Payment recorded successfully.</p></div>}<Link className="button button-soft full" href="/dashboard/requests">← Back to requests</Link></aside></div></DashboardShell>;
}
