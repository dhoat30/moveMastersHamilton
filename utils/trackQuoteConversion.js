function normalizeEmail(email) {
  const [localPart, domain] = email.trim().toLowerCase().split("@");
  if (domain === "gmail.com" || domain === "googlemail.com") {
    return `${localPart.replaceAll(".", "")}@${domain}`;
  }
  return `${localPart}@${domain}`;
}

function normalizePhone(phone) {
  let number = phone.replace(/[\s().-]/g, "");
  if (number.startsWith("00")) number = `+${number.slice(2)}`;
  if (!number.startsWith("+")) {
    number = number.startsWith("64") ? `+${number}` : `+64${number.replace(/^0/, "")}`;
  }
  number = number.replace(/^\+640/, "+64");
  return /^\+[1-9]\d{7,14}$/.test(number) ? number : undefined;
}

async function hashForGoogle(value) {
  const buffer = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function trackQuoteConversion(moveType, { email, phone }, allowAdsMeasurement) {
  let userData = null;
  if (allowAdsMeasurement && window.crypto?.subtle) {
    try {
      const normalizedPhone = normalizePhone(phone);
      const [hashedEmail, hashedPhone] = await Promise.all([
        hashForGoogle(normalizeEmail(email)),
        normalizedPhone ? hashForGoogle(normalizedPhone) : null,
      ]);
      userData = { sha256_email_address: hashedEmail };
      if (hashedPhone) userData.sha256_phone_number = hashedPhone;
    } catch {
      // The move conversion can still be recorded if contact matching is unavailable.
    }
  }

  const dataLayer = (window.dataLayer ??= []);
  dataLayer.push({
    event: `move_masters_quote_${moveType}`,
    move_masters_ads_user_data: userData,
  });
  if (userData) dataLayer.push({ move_masters_ads_user_data: null });
}
