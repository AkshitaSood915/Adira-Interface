import { getAuth } from "firebase/auth";
import app from "../../../config";
import { API_BASE_URL } from "../../lib/api";

export async function checkout({ lineItems } = {}) {
  try {
    const auth = getAuth(app);
    const user = auth.currentUser;
    if (!user) {
      alert("Please sign in first to upgrade to Premium.");
      return null;
    }

    const token = await user.getIdToken();
    const priceId = lineItems?.[0]?.price;

    const response = await fetch(`${API_BASE_URL}/api/subscriptions/checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(priceId ? { priceId } : {}),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const message =
        data?.error?.message || data?.message || `Checkout failed (${response.status})`;
      alert(message);
      return null;
    }

    const url = data?.data?.url || data?.url;
    if (url) {
      window.location.href = url;
    }
    return data;
  } catch (err) {
    alert(`Unable to start checkout: ${err.message}`);
    return null;
  }
}
