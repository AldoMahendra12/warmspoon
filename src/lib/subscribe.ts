export interface SubscribeResult {
  ok: boolean;
}

/**
 * Sends a subscriber email to the `/api/subscribe` serverless route.
 * Never persists the email locally or logs it on failure.
 */
export async function subscribe(email: string): Promise<SubscribeResult> {
  const response = await fetch('/api/subscribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    throw new Error(`Subscribe request returned ${response.status}`);
  }

  return (await response.json()) as SubscribeResult;
}
