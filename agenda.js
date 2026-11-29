// ─────────────────────────────────────────────────────────────
// ASTYLE UREN - naar de iOS-agenda (Scriptable)
// Wordt gestart via de knop "Zet in agenda" in de web-app:
//   https://open.scriptable.app/run/agenda?date=...&start=...&end=...&clients=...
// Alleen lokale gegevens; niets naar ntfy, GitHub of de pc-koppeling.
// Scriptnaam in Scriptable moet precies "agenda" zijn.
// ─────────────────────────────────────────────────────────────

const p = args.queryParameters || {};
const datum = String(p.date || "");
const startTekst = String(p.start || "");
const eindTekst = String(p.end || "");
const klanten = String(p.clients || "").split("|").map(s => s.trim()).filter(Boolean);

function melding(bericht) {
  const a = new Alert();
  a.title = "Astyle uren - agenda";
  a.message = bericht;
  a.addAction("OK");
  return a.show();
}

function minuten(value) {
  const s = String(value || "").trim().replace(",", ".");
  const m = s.match(/^(\d{1,2})(?:(?::|\.)(\d{2}))?$/);
  if (!m) throw new Error("Ongeldig tijdstip: " + value);
  const u = Number(m[1]), mi = m[2] ? Number(m[2]) : 0;
  if (u > 23 || mi > 59) throw new Error("Ongeldig tijdstip: " + value);
  return u * 60 + mi;
}

async function main() {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datum) || !startTekst || !eindTekst) {
    await melding("Open dit script via de knop 'Zet in agenda' in de Astyle uren-app.");
    return;
  }

  let begin, einde;
  try {
    const [j, m, d] = datum.split("-").map(Number);
    begin = new Date(j, m - 1, d, 0, 0, 0, 0);
    if (begin.getFullYear() !== j || begin.getMonth() !== m - 1 || begin.getDate() !== d) throw 0;
    const sm = minuten(startTekst), em = minuten(eindTekst);
    begin = new Date(j, m - 1, d, Math.floor(sm / 60), sm % 60, 0, 0);
    einde = new Date(j, m - 1, d, Math.floor(em / 60), em % 60, 0, 0);
    if (em <= sm) einde.setDate(einde.getDate() + 1);   // nachtdienst loopt door
  } catch (e) {
    await melding("De ontvangen datum of tijden zijn niet geldig. Controleer de dag in de app.");
    return;
  }

  const kal = await Calendar.defaultForEvents();
  if (!kal || !kal.allowsContentModifications) {
    await melding("De standaard agenda is niet beschrijfbaar. Kies een beschrijfbare agenda in Instellingen > Agenda.");
    return;
  }

  // Eén vaste marker per dag: bij opnieuw klikken wordt dezelfde afspraak
  // bijgewerkt in plaats van een dubbele te maken.
  const marker = "[astyle " + datum + "]";
  const regels = [marker, "Begin: " + startTekst, "Eind: " + eindTekst, "Klanten:"];
  if (klanten.length) klanten.forEach(n => regels.push("- " + n));
  else regels.push("- (geen)");
  const notities = regels.join("\n");

  const van = new Date(begin.getTime() - 3 * 24 * 60 * 60 * 1000);
  const tot = new Date(einde.getTime() + 3 * 24 * 60 * 60 * 1000);
  const bestaand = (await CalendarEvent.between(van, tot, [kal]))
    .find(ev => String(ev.notes || "").includes(marker));

  const ev = bestaand || new CalendarEvent();
  ev.calendar = kal;
  ev.title = "Werkuren";
  ev.startDate = begin;
  ev.endDate = einde;
  ev.notes = notities;
  try { if (kal.supportsAvailability("busy")) ev.availability = "busy"; } catch (e) { /* niet alle agenda's steunen dit */ }
  ev.save();

  console.log((bestaand ? "Bijgewerkt: " : "Aangemaakt: ") + datum + " " + startTekst + "-" + eindTekst);
}

await main();
