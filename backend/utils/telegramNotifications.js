const TELEGRAM_API = "https://api.telegram.org";

function getTelegramConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = (process.env.TELEGRAM_ADMIN_CHAT_ID || "")
    .split(",")
    .map((chatId) => chatId.trim())
    .filter(Boolean);

  return { token, chatIds };
}

async function sendTelegramMessage(token, chatIds, text) {
  if (!token || chatIds.length === 0) return;

  await Promise.all(
    chatIds.map(async (chatId) => {
      try {
        const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text }),
          signal: AbortSignal.timeout(5000),
        });

        if (!response.ok) {
          console.error(`Telegram alert failed for chat ${chatId} (HTTP ${response.status}).`);
        }
      } catch (error) {
        console.error(`Telegram alert failed for chat ${chatId}:`, error.message);
      }
    }),
  );
}

/** Send a best-effort registration alert to the configured admin Telegram chat. */
export async function notifyAdminOfRegistration(user) {
  const { token, chatIds } = getTelegramConfig();
  if (!token || chatIds.length === 0) return;

  const message = [
    "New iMIZAN account registration",
    `Name: ${user.name}`,
    `Email: ${user.email}`,
    `ID: ${user.idNumber}`,
    `Role: ${user.role}`,
    "Status: Pending admin approval",
  ].join("\n");

  await sendTelegramMessage(token, chatIds, message);
}

/** Send a best-effort alert when a student applies to a course. */
export async function notifyAdminOfEnrollment({ student, course, section }) {
  const { token, chatIds } = getTelegramConfig();
  if (!token || chatIds.length === 0) return;

  const message = [
    "New or resubmitted pending iMIZAN course enrollment",
    `Student: ${student.name}`,
    `Email: ${student.email}`,
    `Course: ${course.courseCode} — ${course.courseName}`,
    `Section: ${section.name}`,
    "Review: Admin or assigned lecturer can review this application.",
  ].join("\n");

  await sendTelegramMessage(token, chatIds, message);
}
