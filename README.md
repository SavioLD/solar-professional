# SOLAR professional — Website

One-Pager für **solar professional Reinhold Orawetz e.K.** (Photovoltaik, Zimmern ob Rottweil / Baden-Württemberg).

Statische Website – kein Build-Tool nötig. Einfach deployen oder lokal öffnen.

## Struktur

```
/
├── index.html                 ← One-Pager (Hero, Leistungen, Prozess, Produkte,
│                                 Förderung, Referenzen, FAQ, Kontakt)
├── impressum.html             ← Impressum (§ 5 DDG)
├── datenschutz.html           ← Datenschutzerklärung (DSGVO)
├── nutzungsbedingungen.html   ← Nutzungsbedingungen
├── style.css                       ← Stylesheet (Design-Tokens, responsive)
└── app.js                              ← Nav, Counter, FAQ, Reveal, Kontaktformular
```

## Design

- **Farben:** Rot `#E11D2A` · Weiß · Anthrazit `#191E26` (branchengerecht Solar/Energie)
- **Fonts:** Archivo (Display, 800–900) · Inter (Fließtext) — via Google Fonts
- Vollständig **mobil optimiert** (Breakpoints 1024 / 920 / 680 / 480 px, Sticky-CTA mobil)

## Lokal anschauen

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Deployen

Repo bei Vercel oder Netlify verbinden – **kein** Build-Command, **kein** Output-Verzeichnis, einfach den Root deployen.

## Vor dem Livegang noch ergänzen

- [ ] **USt-IdNr.** im Impressum eintragen (aktuell Platzhalter)
- [ ] Registernummer/Inhaber im Impressum gegenprüfen (HRA 727278, Amtsgericht Stuttgart)
- [ ] Kontaktformular an Endpoint anbinden (Formspree / eigene API / Netlify Forms – siehe `app.js            `, Abschnitt „TODO (Endpoint)")
- [ ] Echte Fotos statt SVG-Platzhalter (Hero, Über uns, Partner) – optional
- [ ] Echtes Imagevideo im Hero hinterlegen (Play-Button)
- [ ] Social-Media-Links (Facebook/Instagram/YouTube) im Footer setzen
- [ ] Google-Bewertungslink hinterlegen

---

Umsetzung: **Ländle Digital**
