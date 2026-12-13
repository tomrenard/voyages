import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site";
import { rateLimit } from "@/lib/rate-limit";

// Constructed per request rather than at module scope: Resend throws when
// the key is absent, and Next evaluates this module while collecting route
// data at build time — so a module-scope client made the *build* depend on a
// runtime secret (and pre-empted the explicit guard in the handler below).

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// French postal codes are exactly five digits.
const isPostalCode = (value: string) => /^\d{5}$/.test(value);

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(request: Request) {
  // Rate limit per client IP to curb spam (shared limiter with the contact form).
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const limit = rateLimit(`devis:${ip}`);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Trop de demandes. Merci de réessayer dans quelques minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  // Require a JSON content type. Without it this route accepts a CORS *simple*
  // request (text/plain), which crosses origins with no preflight and no CSRF
  // guard, so any third-party page could make its visitors mail the agency —
  // each from their own IP, and so past the rate limit above.
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 415 });
  }

  // Parsed as `unknown` on purpose: a body of literal `null`, or a bare string
  // or number, parses without throwing, and the property access below would
  // then fail with an unhandled TypeError — a bare 500 instead of this 400.
  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  const data = parsed as Record<string, unknown>;

  // Cap lengths server-side (client validation is advisory only) and strip
  // control characters so free text can never smuggle newlines into headers.
  const field = (key: string, max = 200) =>
    String(data[key] ?? "")
      .replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, " ")
      .trim()
      .slice(0, max);

  const firstName = field("firstName");
  const lastName = field("lastName");
  const email = field("email");
  const phone = field("phone", 30);
  const postalCode = field("postalCode", 16);
  const destination = field("destination");
  const tripType = field("tripType", 50);
  const period = field("period", 100);
  const duration = field("duration", 50);
  const adults = String(Math.min(Math.max(Number(data.adults) || 0, 0), 99));
  const children = String(
    Math.min(Math.max(Number(data.children) || 0, 0), 99),
  );
  const budget = field("budget", 50);
  const message = String(data.message ?? "")
    .trim()
    .slice(0, 5000);
  // Honeypot — bots fill hidden fields; humans leave it empty.
  const honeypot = field("company");

  if (honeypot) {
    // Silently accept to avoid signalling the trap to bots.
    return NextResponse.json({ ok: true });
  }

  if (!firstName || !lastName || !destination || !isEmail(email)) {
    return NextResponse.json(
      {
        error:
          "Merci de remplir les champs obligatoires et de vérifier votre adresse e-mail.",
      },
      { status: 422 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      {
        error: `Votre demande n’a pas pu être envoyée. Réessayez dans quelques minutes ou appelez-nous au ${siteConfig.phone}.`,
      },
      { status: 500 },
    );
  }

  const to = process.env.CONTACT_EMAIL ?? siteConfig.email;
  // revesdevoyages.fr is verified in Resend — default to the branded sender;
  // CONTACT_FROM can still override (e.g. for staging).
  const from =
    process.env.CONTACT_FROM ?? "Rêves de Voyages <contact@revesdevoyages.fr>";
  const fullName = `${firstName} ${lastName}`;

  // Optional lead-qualification hint — a typo is forwarded flagged, never
  // rejected (see the contact route for the same rule).
  const postalCodeLabel = !postalCode
    ? "non renseigné"
    : isPostalCode(postalCode)
      ? postalCode
      : `${postalCode} (à vérifier)`;

  const rows: [string, string][] = [
    ["Nom", fullName],
    ["E-mail", email],
    ["Téléphone", phone || "non renseigné"],
    ["Code postal", postalCodeLabel],
    ["Destination", destination],
    ["Type de voyage", tripType || "non précisé"],
    ["Période envisagée", period || "non précisée"],
    ["Durée", duration || "non précisée"],
    [
      "Voyageurs",
      `${adults === "0" ? "?" : adults} adulte(s)${children !== "0" ? `, ${children} enfant(s)` : ""}`,
    ],
    ["Budget par personne", budget || "non précisé"],
  ];

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Demande de devis : ${destination}, ${fullName}`,
      text: [
        ...rows.map(([label, value]) => `${label} : ${value}`),
        "",
        "Envies / précisions :",
        message || "(non renseigné)",
      ].join("\n"),
      html: `
        <h2>Nouvelle demande de devis</h2>
        <table cellpadding="6" style="border-collapse:collapse">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="border:1px solid #ddd"><strong>${escapeHtml(label)}</strong></td><td style="border:1px solid #ddd">${escapeHtml(value)}</td></tr>`,
            )
            .join("")}
        </table>
        <p><strong>Envies / précisions :</strong></p>
        <p>${escapeHtml(message || "(non renseigné)").replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "L’envoi a échoué. Merci de réessayer." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Devis form error:", err);
    return NextResponse.json(
      { error: "Une erreur est survenue. Merci de réessayer." },
      { status: 500 },
    );
  }
}
