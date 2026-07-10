"use server";

export interface SubmitTicketState {
  status: "idle" | "success" | "error";
  message: string;
}

export async function submitTicketAction(
  _prevState: SubmitTicketState,
  formData: FormData
): Promise<SubmitTicketState> {
  const customerName = (formData.get("customer_name") as string)?.trim();
  const customerEmail = (formData.get("customer_email") as string)?.trim();
  const subject = (formData.get("subject") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();

  if (!customerName || !customerEmail || !subject || !message) {
    return { status: "error", message: "All fields are required." };
  }

  const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return { status: "error", message: "Submission service is not configured. Please contact support." };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer_name: customerName, customer_email: customerEmail, subject, message }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "(unreadable)");
      console.error("[submitTicket] n8n responded with", res.status, res.statusText, "body:", body);
      return {
        status: "error",
        message: `Webhook returned ${res.status} ${res.statusText}. Check the server console for details.`,
      };
    }

    return { status: "success", message: "" };
  } catch (err) {
    console.error("[submitTicket] fetch failed:", err);
    return { status: "error", message: "Network error. Please check your connection and try again." };
  }
}
