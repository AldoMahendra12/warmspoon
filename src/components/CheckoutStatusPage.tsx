import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SITE_CONFIG } from '../config';

interface CheckoutStatusPageProps {
  variant: 'success' | 'cancel';
  onPaymentSucceeded?: () => void;
}

type VerificationState =
  | { phase: 'loading' }
  | { phase: 'missing_id' }
  | { phase: 'succeeded'; referenceId: string | null }
  | { phase: 'pending'; referenceId: string | null }
  | { phase: 'failed'; referenceId: string | null; status: string }
  | { phase: 'error'; message: string };

interface StatusApiResponse {
  sessionId?: string | null;
  paymentId?: string | null;
  paymentStatus?: string | null;
  hasPayment?: boolean;
  error?: string;
}

export const CheckoutStatusPage: React.FC<CheckoutStatusPageProps> = ({
  variant,
  onPaymentSucceeded,
}) => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id')?.trim() || '';
  const paymentId = searchParams.get('payment_id')?.trim() || '';

  const [state, setState] = useState<VerificationState>(() => {
    if (variant === 'cancel') {
      return { phase: 'failed', referenceId: null, status: 'cancelled' };
    }
    return sessionId || paymentId ? { phase: 'loading' } : { phase: 'missing_id' };
  });

  useEffect(() => {
    if (variant === 'cancel') {
      document.title = `Checkout cancelled — ${SITE_CONFIG.brand.name}`;
      return;
    }
    document.title = `Order status — ${SITE_CONFIG.brand.name}`;
  }, [variant]);

  useEffect(() => {
    if (variant !== 'success') return;

    if (!sessionId && !paymentId) {
      setState({ phase: 'missing_id' });
      return;
    }

    const controller = new AbortController();
    const query = sessionId
      ? `session_id=${encodeURIComponent(sessionId)}`
      : `payment_id=${encodeURIComponent(paymentId)}`;

    setState({ phase: 'loading' });

    fetch(`/api/checkout/status?${query}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as StatusApiResponse;
        if (!res.ok) {
          throw new Error(
            data.error ||
              'We could not verify your payment status yet. Please check your email receipt.',
          );
        }

        const referenceId = data.paymentId || data.sessionId || null;
        const paymentStatus = data.paymentStatus ?? null;

        if (paymentStatus === 'succeeded') {
          setState({ phase: 'succeeded', referenceId });
          onPaymentSucceeded?.();
        } else if (paymentStatus === 'failed' || paymentStatus === 'cancelled') {
          setState({ phase: 'failed', referenceId, status: paymentStatus });
        } else {
          setState({ phase: 'pending', referenceId });
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error
            ? err.message
            : 'We could not verify your payment status yet. Please check your email receipt.';
        setState({ phase: 'error', message });
      });

    return () => controller.abort();
  }, [variant, sessionId, paymentId, onPaymentSucceeded]);

  if (variant === 'cancel') {
    return (
      <section className="wrap not-found-page">
        <span className="eyebrow">Checkout cancelled</span>
        <h1>Nothing was charged.</h1>
        <p>
          You left checkout before finishing payment. Your cookbooks are still on the
          shelf whenever you are ready.
        </p>
        <Link className="btn" to="/#shelf">
          Back to the shelf
        </Link>
      </section>
    );
  }

  if (state.phase === 'loading') {
    return (
      <section className="wrap not-found-page" aria-live="polite">
        <span className="eyebrow">Checking order</span>
        <h1>Confirming your payment…</h1>
        <p>Hold on a moment while we verify this checkout directly with our payment provider.</p>
      </section>
    );
  }

  if (state.phase === 'succeeded') {
    return (
      <section className="wrap not-found-page" aria-live="polite">
        <span className="eyebrow">Order confirmed</span>
        <h1>Thank you for your order.</h1>
        <p>
          Your payment has been verified. Check your inbox for your receipt and download
          instructions from Dodo Payments.
          {state.referenceId ? ` Reference: ${state.referenceId}.` : ''}
        </p>
        <Link className="btn" to="/#shelf">
          Back to the shelf
        </Link>
      </section>
    );
  }

  if (state.phase === 'pending') {
    return (
      <section className="wrap not-found-page" aria-live="polite">
        <span className="eyebrow">Payment processing</span>
        <h1>Still confirming your order.</h1>
        <p>
          We see your checkout, but the payment has not been marked as completed yet.
          Please refresh in a moment or check your email for confirmation.
          {state.referenceId ? ` Reference: ${state.referenceId}.` : ''}
        </p>
        <Link className="btn" to="/#shelf">
          Back to the shelf
        </Link>
      </section>
    );
  }

  if (state.phase === 'failed') {
    return (
      <section className="wrap not-found-page" aria-live="polite">
        <span className="eyebrow">
          {state.status === 'cancelled' ? 'Payment cancelled' : 'Payment not completed'}
        </span>
        <h1>Your payment did not go through.</h1>
        <p>
          No order was confirmed. You can head back to the shelf and try again whenever
          you are ready.
          {state.referenceId ? ` Reference: ${state.referenceId}.` : ''}
        </p>
        <Link className="btn" to="/#shelf">
          Back to the shelf
        </Link>
      </section>
    );
  }

  if (state.phase === 'missing_id') {
    return (
      <section className="wrap not-found-page" aria-live="polite">
        <span className="eyebrow">Order status</span>
        <h1>We could not find an order reference.</h1>
        <p>
          This page cannot confirm a payment on its own. If you just completed checkout,
          please check your email for your receipt from Dodo Payments.
        </p>
        <Link className="btn" to="/#shelf">
          Back to the shelf
        </Link>
      </section>
    );
  }

  return (
    <section className="wrap not-found-page" aria-live="polite">
      <span className="eyebrow">Verification unavailable</span>
      <h1>We could not verify this order right now.</h1>
      <p>{state.message}</p>
      <Link className="btn" to="/#shelf">
        Back to the shelf
      </Link>
    </section>
  );
};
