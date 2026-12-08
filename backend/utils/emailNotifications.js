const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

/** Send a best-effort account approval email using the configured EmailJS template. */
export async function notifyUserOfApproval(user) {
  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY } = process.env;
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_PRIVATE_KEY) return;

  try {
    const response = await fetch(EMAILJS_SEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        accessToken: EMAILJS_PRIVATE_KEY,
        template_params: {
          to_email: user.email,
          user_name: user.name,
          user_role: user.role,
        },
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(`EmailJS approval email failed (HTTP ${response.status}).`);
    }
  } catch (error) {
    console.error("EmailJS approval email failed:", error.message);
  }
}
