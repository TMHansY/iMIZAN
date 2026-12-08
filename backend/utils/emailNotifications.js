const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

/** Send a best-effort account approval email using the configured EmailJS template. */
export async function notifyUserOfApproval(user) {
  const requiredSettings = [
    "EMAILJS_SERVICE_ID",
    "EMAILJS_TEMPLATE_ID",
    "EMAILJS_PUBLIC_KEY",
    "EMAILJS_PRIVATE_KEY",
  ];
  const missingSettings = requiredSettings.filter((key) => !process.env[key]);
  if (missingSettings.length) {
    console.warn(`EmailJS approval email skipped; missing Render settings: ${missingSettings.join(", ")}.`);
    return;
  }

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

    const responseBody = await response.text();
    if (!response.ok) {
      console.error(`EmailJS approval email failed (HTTP ${response.status}): ${responseBody}`);
      return;
    }
    console.info("EmailJS approval email accepted.");
  } catch (error) {
    console.error("EmailJS approval email failed:", error.message);
  }
}
