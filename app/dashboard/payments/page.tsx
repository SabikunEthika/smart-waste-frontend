"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell, LoadingBlock, SectionHeading, StatusBadge } from "../../../components/ui";
import { api, type RequestRecord } from "../../../lib/api";

type Payment = { _id: string; transactionId?: string; amount: number; method: string; status: string; paidAt?: string; requestId: { requestNumber: string; _id: string } };

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [requests, setRequests] = useState<RequestRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("payment") === "success") setNotice("Payment submitted. Your status will change to PAID after the verified Stripe webhook is received.");
    if (params.get("payment") === "cancelled") setNotice("Payment was cancelled. You can try again when you are ready.");
    const sessionId = params.get("session_id");
    const verifyPayment = sessionId
      ? api<{ status: string }>(`/payments/verify/${sessionId}`, { method: "POST" }).then(() => setNotice("Payment verified successfully. Your request is now marked PAID.")).catch((e) => setError(e instanceof Error ? e.message : "Unable to verify payment"))
      : Promise.resolve();
    const requestId = params.get("requestId");
    const startCheckout = requestId
      ? api<{ checkoutUrl?: string; mode?: string; message?: string }>(`/payments/${requestId}/checkout`, { method: "POST" })
          .then((result) => { if (result.checkoutUrl) window.location.assign(result.checkoutUrl); else if (result.message) setNotice(result.message); })
          .catch((e) => setError(e instanceof Error ? e.message : "Unable to start payment"))
      : Promise.resolve();

    Promise.all([verifyPayment, startCheckout, api<Payment[]>("/payments"), api<RequestRecord[]>("/requests")])
      .then(([, , paymentData, requestData]) => { setPayments(paymentData); setRequests(requestData); })
      .catch((e) => setError(e instanceof Error ? e.message : "Unable to load payment information"))
      .finally(() => setLoading(false));
  }, []);

  const awaiting = requests.filter((item) => ["REQUESTED", "APPROVED", "SCHEDULED", "AWAITING_PAYMENT"].includes(item.status) && item.paymentStatus !== "PAID");

  return <DashboardShell title="Payment history" subtitle="Verified receipts and collection payments.">
    {notice && <div className="success-card"><span>✓</span><p>{notice}</p></div>}
    {error && <div className="form-error">{error}</div>}
    {loading ? <LoadingBlock /> : <>
      <section className="panel">
        <SectionHeading title="Payments needed" />
        {awaiting.length === 0 ? <p className="muted">No outstanding payments.</p> : awaiting.map((item) => <div className="route-card" key={item.id ?? item._id}>
          <div><b>{item.requestNumber}</b><p>{item.finalFee ? "Final collection fee" : "Estimated collection fee"} · ৳{(item.finalFee ?? item.estimatedFee).toLocaleString()}</p></div>
          <Link className="button button-primary" href={`/dashboard/payments?requestId=${item.id ?? item._id}`}>Pay now</Link>
        </div>)}
      </section>
      <section className="panel">
        <SectionHeading title="Transaction history" />
        <div className="table-wrap"><table><thead><tr><th>Request</th><th>Transaction ID</th><th>Date</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead><tbody>
          {payments.map((payment) => <tr key={payment._id}><td><b>{payment.requestId?.requestNumber ?? "—"}</b></td><td>{payment.transactionId ?? "Pending"}</td><td>{payment.paidAt ? new Date(payment.paidAt).toLocaleDateString() : "—"}</td><td>{payment.method}</td><td>৳{payment.amount.toLocaleString()}</td><td><StatusBadge status={payment.status} /></td></tr>)}
          {payments.length === 0 && <tr><td colSpan={6}>No payment records yet.</td></tr>}
        </tbody></table></div>
      </section>
    </>}
  </DashboardShell>;
}
