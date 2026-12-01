import { useState, type FormEvent } from "react";
import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";
import diskImg from "../../public/images/disk-detail.jpg?inline";

const CONTACT_EMAIL = "office@weborbit.at";

export function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState(false);

  // Formular geht an public/kontakt.php (Versand per SMTP über das Postfach, Zugangsdaten in kontakt-config.php auf dem Server).
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    const form = e.currentTarget;
    const data: Record<string, FormDataEntryValue> = Object.fromEntries(new FormData(form).entries());
    data._subject = `Neue Anfrage über weborbit.at von ${data.name ?? ""}`;
    try {
      const res = await fetch("/kontakt.php", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("send failed");
      setSent(true);
      form.reset();
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="kontakt" className="relative overflow-hidden bg-void py-24 md:py-32">
      <img
        src={diskImg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void via-black/90 to-black" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <Reveal>
            <Kicker>{t.contact.kicker}</Kicker>
            <h2 className="font-serif text-4xl italic leading-tight text-white md:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/55">{t.contact.sub}</p>
            <dl className="mt-10 space-y-5 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.24em] text-white/35">
                  {t.contact.asideTitle}
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-gold-bright hover:underline"
                  >
                    {t.contact.mail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.24em] text-white/35">
                  {t.contact.loc}
                </dt>
                <dd className="mt-2 text-white/60">{t.contact.reply}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal delay={80}>
            {sent ? (
              <div className="rounded-3xl border border-gold/30 bg-black/50 p-10 md:p-14">
                <div className="mb-6 h-14 w-14 rounded-full border border-gold/50 animate-photon" />
                <h3 className="font-serif text-3xl italic text-white">{t.contact.successTitle}</h3>
                <p className="mt-4 max-w-md text-white/60">{t.contact.successBody}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl border border-white/8 bg-black/40 p-6 md:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-white/40">
                    {t.contact.name}
                    <input
                      required
                      name="name"
                      className="input-orbit mt-2 w-full rounded-xl px-4 py-3 text-sm tracking-normal text-white normal-case"
                    />
                  </label>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-white/40">
                    {t.contact.email}
                    <input
                      required
                      type="email"
                      name="email"
                      className="input-orbit mt-2 w-full rounded-xl px-4 py-3 text-sm tracking-normal text-white normal-case"
                    />
                  </label>
                </div>
                <label className="mt-5 block text-[11px] uppercase tracking-[0.2em] text-white/40">
                  {t.contact.company}
                  <input
                    name="company"
                    className="input-orbit mt-2 w-full rounded-xl px-4 py-3 text-sm tracking-normal text-white normal-case"
                  />
                </label>
                <label className="mt-5 block text-[11px] uppercase tracking-[0.2em] text-white/40">
                  {t.contact.type}
                  <select
                    name="type"
                    className="input-orbit mt-2 w-full rounded-xl px-4 py-3 text-sm tracking-normal text-white normal-case"
                    defaultValue={t.contact.typeOptions[0]}
                  >
                    {t.contact.typeOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-black">
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="mt-5 block text-[11px] uppercase tracking-[0.2em] text-white/40">
                  {t.contact.message}
                  <textarea
                    required
                    name="message"
                    rows={5}
                    className="input-orbit mt-2 w-full resize-none rounded-xl px-4 py-3 text-sm tracking-normal text-white normal-case"
                  />
                </label>
                <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-white/45">
                  <input required type="checkbox" className="mt-0.5 accent-[#e8b84a]" />
                  {t.contact.gdpr}
                </label>
                {error && <p className="mt-4 text-sm text-red-400">{t.contact.errorText}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-gold mt-8 w-full rounded-full py-4 text-[12px] font-semibold uppercase tracking-[0.22em] disabled:opacity-70 sm:w-auto sm:px-10"
                >
                  {sending ? t.contact.sending : t.contact.send}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
