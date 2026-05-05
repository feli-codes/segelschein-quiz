# Segelschein FB2 – Lernquiz (Demo)

Web-basiertes Lernquiz für den österreichischen Segelschein FB2 mit KI-gestützter Erklärfunktion (Claude Haiku 4.5). Diese Demo-Version ist passwortgeschützt und für die Vorstellung beim Kursleiter gedacht.

## Architektur

- **Frontend:** React + Vite (Single-Page-App, läuft im Browser)
- **Backend:** Vercel Serverless Functions (`/api/chat`, `/api/verify-password`)
- **KI:** Anthropic Claude Haiku 4.5 (über das Backend, API-Key bleibt geheim)
- **Speicherung:** localStorage im Browser (Fortschritt, markierte Fragen)
- **Sicherheit:** Passwortschutz vor der App, Rate-Limit (30 Anfragen / IP / Stunde) im Backend

---

## Deployment-Anleitung – komplett durchgehen, ca. 15 Minuten

### Schritt 1: Code zu GitHub hochladen

1. Gehe auf [github.com/new](https://github.com/new) und lege ein neues Repository an
   - Name z. B. `segelschein-quiz`
   - **Privat** auswählen (du willst den Code nicht öffentlich machen)
   - Keine README, .gitignore oder License erzeugen lassen (haben wir schon)
2. GitHub zeigt dir nach dem Anlegen die Befehle zum Hochladen. Du brauchst die Variante "…or push an existing repository from the command line". Öffne ein Terminal in diesem Projekt-Ordner und führe aus:

```bash
git init
git add .
git commit -m "Initial demo version"
git branch -M main
git remote add origin https://github.com/DEIN-USERNAME/segelschein-quiz.git
git push -u origin main
```

(Den genauen `git remote add ...` Befehl zeigt dir GitHub auf der Repository-Seite.)

### Schritt 2: Vercel-Projekt anlegen

1. Auf [vercel.com](https://vercel.com) einloggen
2. **"Add New..." → "Project"** klicken
3. Dein neues GitHub-Repository auswählen → **"Import"**
4. Im Setup-Bildschirm:
   - **Framework Preset:** sollte automatisch "Vite" erkennen
   - **Build Command, Output Directory:** Standardwerte lassen
   - **Environment Variables aufklappen** und folgende zwei Einträge ergänzen:

   | Name | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | dein API-Key von Anthropic (`sk-ant-...`) |
   | `DEMO_PASSWORD` | `ARWO-Segeln26` |

5. **"Deploy"** klicken
6. Nach 1–2 Minuten erscheint deine Live-URL, ungefähr so: `https://segelschein-quiz-xyz.vercel.app`

### Schritt 3: Testen

1. Öffne die URL im Browser
2. Login-Screen erscheint → Passwort `ARWO-Segeln26` eingeben → Demo öffnet sich
3. Eine Quizfrage beantworten → "Claude fragen" aufklappen → eine Quick-Frage anklicken
4. Wenn die KI antwortet, läuft das Backend korrekt 🎉

### Schritt 4: Link an den Kursleiter schicken

Schick ihm zwei Sachen:

- **Link:** `https://segelschein-quiz-xyz.vercel.app`
- **Zugangscode:** `ARWO-Segeln26`

Plus eine kurze Begleitnachricht (siehe `PITCH.md` im Projekt, falls du die Vorlage nutzen willst).

---

## Häufige Fragen

### Was kostet das?

- **Vercel Hobby-Plan:** kostenlos, reicht für die Demo
- **Anthropic Haiku 4.5:** ca. 0,001 USD pro Quiz-Anfrage (eine Minute Chatten kostet Bruchteile eines Cents). Mit deinen 5 USD Guthaben kannst du Tausende von Anfragen machen.

### Was, wenn ich das Passwort ändern will?

In Vercel-Dashboard → Projekt → Settings → Environment Variables → `DEMO_PASSWORD` editieren → Redeploy auslösen. Dauert 30 Sekunden.

### Was, wenn jemand das Limit von 30 Anfragen pro Stunde erreicht?

Dann bekommt er eine freundliche Meldung und kann es nach einer Stunde nochmal probieren. Das Limit kannst du in `api/chat.js` (Konstante `RATE_LIMIT_PER_HOUR`) anpassen, wenn nötig.

### Lokal entwickeln?

```bash
npm install
cp .env.example .env.local
# .env.local mit echten Werten füllen
# Vercel CLI installieren (einmalig): npm i -g vercel
vercel dev
```

---

## Was die echte Vollversion können sollte (Pitch-Punkte)

- Moodle-Integration (LTI oder einfaches iframe-Embed)
- Eigene Nutzerkonten + serverseitige Fortschritts-Speicherung
- Lehrer-Dashboard: Welche Fragen werden besonders oft falsch beantwortet?
- Adaptives Lernen: Falsch beantwortete Fragen kommen häufiger zurück
- Native PWA (App-Symbol auf dem Homescreen, offline-fähig für Quiz ohne KI-Chat)
- Inhalte vom Kursleiter pflegbar (CMS) – neue Fragen ohne Code-Änderung
