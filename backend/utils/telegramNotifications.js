const TELEGRAM_API = "https://api.telegram.org";

/** Send a best-effort registration alert to the configured admin Telegram chat. */
export async function notifyAdminOfRegistration(user) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

  if (!token || !chatId) return;

  const message = [
    "New iMIZAN account registration",
    `Name: ${user.name}`,
    `Email: ${user.email}`,
    `ID: ${user.idNumber}`,
    `Role: ${user.role}`,
    "Status: Pending admin approval",
  ].join("\n");

  try {
    const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error(`Telegram registration alert failed (HTTP ${response.status}).`);
    }
  } catch (error) {
    console.error("Telegram registration alert failed:", error.message);
  }
}
