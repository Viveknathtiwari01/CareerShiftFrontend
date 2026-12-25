import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { createCheckoutSession } from "@/api/payments";
import { useAuth } from "@/store/mock-store";
import { PageSEO } from "@/components/seo/PageSEO";
import { PRICING } from "@/config/site";

export default function CheckoutPage() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [starting, setStarting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth", { replace: true });
    }
  }, [loading, user, navigate]);

  useEffect(() => {
    if (!loading && user?.hasPaid) {
      navigate("/assessment", { replace: true, state: { openWizard: true } });
    }
  }, [loading, user, navigate]);

  async function startCheckout() {
    setStarting(true);
    setError(null);
    try {
      const session = await createCheckoutSession();
      if (!session.url) {
        throw new Error("No checkout URL returned");
      }
      window.location.href = session.url;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not start checkout";
      setError(message);
      toast.error(message);
      setStarting(false);
    }
  }

  async function handleSwitchAccount() {
    setSigningOut(true);
    try {
      await logout();
      navigate("/auth", { replace: true });
    } finally {
      setSigningOut(false);
    }
  }

  if (loading || !user) {
    return (
      <div
        className="grid min-h-screen place-items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/paymentcheckout_bg.jpeg')" }}
      >
        <div className="rounded-2xl bg-white/90 px-6 py-4 text-sm text-[#5B7C99] shadow-sm backdrop-blur-sm">
          Loading…
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-10"
      style={{ backgroundImage: "url('/paymentcheckout_bg.jpeg')" }}
    >
      <PageSEO
        title={`Checkout — ${PRICING.priceFormatted} | CareerShift`}
        description={`Complete your one-time ${PRICING.priceFormatted} payment to unlock your CareerShift Career Intelligence Report.`}
        path="/checkout"
        noIndex
      />
      <div className="w-full max-w-[560px] rounded-[32px] bg-white px-10 py-12 text-center shadow-[0_20px_60px_rgba(11,29,58,0.18)] sm:px-14 sm:py-14">
        {/* Brand */}
        <div className="flex flex-col items-center">
          <img
            src="/new_logo11.png"
            alt="CareerShift — Build It · Bot It · Blend It"
            className="h-14 w-auto object-contain sm:h-16"
          />
          <div className="mt-5 h-[2px] w-12 rounded-full bg-[#E8B923]" />
        </div>

        {/* Headline */}
        <h1 className="mt-9 font-display text-[1.85rem] font-bold leading-[1.25] tracking-tight text-[#0B1D3A] sm:text-[2.15rem]">
          Unlock your Career
          <br />
          Intelligence Report
        </h1>

        <p className="mx-auto mt-5 max-w-[420px] text-[15px] leading-[1.7] text-[#475569] sm:text-base">
          <span className="inline-block rounded-full bg-[#FFFBEB] px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-[#92400E]">
            {PRICING.saleName} · Ends {PRICING.offerEndLabel}
          </span>
          <br />
          <span className="mt-2 inline-block">
            One-time payment of{" "}
            <strong className="text-[#0B1D3A]">{PRICING.priceFormatted}</strong>{" "}
            <span className="text-[#64748B] line-through">{PRICING.regularPriceFormatted}</span>.
            Unlocks your full competency map, 3B task analysis, AI toolkit, PDF report, and up to
            3 report generations for your role.
          </span>
        </p>

        {/* CTA */}
        <button
          type="button"
          onClick={startCheckout}
          disabled={starting || signingOut}
          className="mt-8 mx-auto inline-flex w-full max-w-[400px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#F6D56A] to-[#E8B923] px-5 py-3.5 text-[15px] font-bold text-[#0B1D3A] shadow-[0_8px_20px_rgba(232,185,35,0.35)] transition hover:brightness-[1.03] hover:shadow-[0_10px_24px_rgba(232,185,35,0.45)] disabled:opacity-60 sm:py-4"
        >
          {starting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Redirecting to Stripe…
            </>
          ) : (
            <>
              Pay {PRICING.priceFormatted}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <div className="mt-5 flex items-center justify-center gap-1.5 text-[12px] text-[#475569]">
          <Lock className="h-3.5 w-3.5 shrink-0" />
          <span>Secure checkout powered by Stripe ({PRICING.currency}).</span>
        </div>
        <p className="mt-2 text-[12px] text-[#475569]">{PRICING.taxNote}</p>
        <p className="mt-2 text-[12px] text-[#475569]">
          {PRICING.refundSummary}{" "}
          <Link
            to={PRICING.refundPolicyPath}
            className="font-medium text-[#0B1D3A] underline underline-offset-2 hover:text-[#5B7C99]"
          >
            Refund Policy (Terms §18)
          </Link>
        </p>

        <div className="mt-6 flex flex-col items-center gap-3">
          <Link
            to="/"
            className="text-[13px] font-medium text-[#5B7C99] underline underline-offset-2 transition-colors hover:text-[#0B1D3A]"
          >
            Back to home
          </Link>
          <button
            type="button"
            onClick={handleSwitchAccount}
            disabled={signingOut || starting}
            className="text-[13px] font-medium text-[#5B7C99] underline underline-offset-2 transition-colors hover:text-[#0B1D3A] disabled:opacity-60"
          >
            {signingOut ? "Signing out…" : "Use a different account"}
          </button>
        </div>
      </div>
    </div>
  );
}
