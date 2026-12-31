import { Refusal } from "@/lib/answer";
import { HEARD, TOWN_CHOICES, contact } from "@/lib/contact";
import { door } from "@/lib/door";
import { OWN_INBOX, rows, say, sendEmail, title } from "@/lib/email";
import { WORDS } from "@/lib/words";

export const POST = door("anyone", contact, async ({ values: { name, email, phone, town, heard, message } }) => {
  const words = `Message from ${name}`;
  const sent = await sendEmail({
    kind: "contact_form",
    to: OWN_INBOX,
    subject: words,
    // Pilot Light shows what stands between "Message:" and the line of one dash.
    parts: [title(words), rows([["Email", email], ["Phone", phone], ["Town", town && TOWN_CHOICES[town]], ["Heard about us", heard && HEARD[heard]]]), say("Message:"), say(message), say("—"), say(`Answer this email to write back to ${name}.`)],
    replyTo: { email, name },
  });
  if (!sent) throw new Refusal(WORDS.trouble);
});
