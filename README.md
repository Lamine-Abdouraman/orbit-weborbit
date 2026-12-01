# 🪐 ORBIT – Website im Abo

**Landingpage für [weborbit.at](https://weborbit.at): Homepages für Startups und kleine Unternehmen – kostenlos gebaut, 150 €/Monat inklusive Hosting und Änderungen.**

➡️ **[Live ansehen: weborbit.at](https://weborbit.at)** · [English version](https://weborbit.at/en/)

## Highlights

- **Animiertes Schwarzes Loch im Hero** – eigene Canvas-Animation (`BlackHoleCanvas.tsx`) als visuelles Leitmotiv „Es dreht sich alles um die Website“
- **Zweisprachig (DE/EN)** – Sprache über die Adresse (`/` und `/en/`), Wechsel ohne Neuladen; Titel, Beschreibung, Social-Vorschau und Canonical werden je Sprache gesetzt
- **SEO-Fundament** – Meta- und Open-Graph-Tags, `hreflang`, strukturierte Daten (JSON-LD `ProfessionalService` mit Angebot), `sitemap.xml`, `robots.txt`
- **Kontaktformular ohne eigenen Server** – Versand über formsubmit.co, mit Lade-, Erfolgs- und Fehlerzustand
- **Eine einzige HTML-Datei** – `vite-plugin-singlefile` bündelt JS, CSS und Bilder; Upload auf jedes Webhosting genügt
- **Scroll-Animationen** – sanftes Einblenden der Abschnitte (`Reveal.tsx`), Lauftext, Vergleichstabelle, FAQ-Akkordeon

## Tech-Stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · Canvas API

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `src/i18n.ts` | Alle Texte auf Deutsch und Englisch sowie Meta-Angaben je Sprache |
| `src/context/Language.tsx` | Sprachwahl über die URL, setzt Titel und SEO-Tags |
| `src/components/` | Abschnitte der Seite: Hero, Angebot, Leistungen, Ablauf, Vergleich, Preis, FAQ, Kontakt … |
| `index.html` | Deutscher `<head>` mit SEO-Tags und JSON-LD |
| `seo/head-en.html` | Englischer `<head>` für `/en/` |
| `scripts/build-en.mjs` | Erzeugt nach dem Build `dist/en/index.html` |

## Starten

```bash
npm install
npm run dev       # Entwicklungsserver
npm run build     # erzeugt dist/ (index.html + en/index.html)
```

Zum Veröffentlichen den Inhalt von `dist/` auf das Webhosting hochladen (hier: Hostinger).

---

Entwickelt von [Lamine Abdouraman](https://github.com/Lamine-Abdouraman) – Web & KI, Wien.
