# Weihnachtsmann live

Ein Live-Dashboard vom Weihnachtsmann: Auf einer verschneiten Weltkarte siehst du, wo er gerade ist, was er macht und wann er voraussichtlich in deinem Land landet.

**Zur Seite:** https://jensvog.github.io/weihnachtsmann-dashboard/

![Weltkarte mit fliegendem Schlitten, Zentrale am Nordpol und Schlittenkamera](bilder/vorschau.png)

## Was es zu sehen gibt

- **Zentrale am Nordpol:** Elfen verpacken Geschenke, beladen den Schlitten und laufen Schlittschuh. Aus aller Welt flattern Wunschzettel herein.
- **Weltkarte:** Tag und Nacht folgen der echten Uhrzeit. Besuchte Länder färben sich rot.
- **Ankunftszeiten:** Ein Klick auf ein Land zeigt die geschätzte Landung in Ortszeit und in deiner Zeit, dazu Weihnachtsgruß und Brauch.
- **Reise vorspulen:** Knopf oder Zeitregler zeigen die ganze Tour schon vorab.
- **Zum Spielen:** Schlittenkamera, Rentiere füttern, Elfenfunk, Brav-O-Meter, Schneeballwurf, Schneesturm, Musik und ein Suchspiel mit zwölf versteckten Figuren.

## Wann fliegt er?

Der Schlitten startet am 24. Dezember um 09:30 UTC (10:30 Uhr in Deutschland) und ist am 25. Dezember um 12:10 UTC zurück. Dazwischen liegen 297 Stopps, meist kurz nach Mitternacht Ortszeit. In Deutschland und weiteren Ländern mit Bescherung am Heiligabend kommt er schon am frühen Abend. Vor dem Abflug laufen die Vorbereitungen, danach macht er bis Silvester Urlaub.

## Lokal starten

Es gibt keinen Build-Schritt. Repository klonen und `index.html` im Browser öffnen, fertig. Nur die Schriften kommen von Google Fonts, ohne Internet springt eine Systemschrift ein.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html`, `stil.css` | Seitengerüst und Gestaltung |
| `app.js` | Zeitlogik, Karte, Bedienung, Seitenleiste |
| `figuren.js` | alle Zeichnungen, von der Zentrale bis zum Yeti |
| `texte.js` | Bräuche, Grüße, Tagesablauf, Elfenfunk |
| `karte.js` | Länderumrisse und Reiseroute (erzeugt, nicht von Hand ändern) |
| `werkzeug/` | Skript, das `karte.js` erzeugt |

## Karte und Route neu erzeugen

Die Zeitzonen sind für Dezember 2026 berechnet. Für ein späteres Jahr zuerst in `werkzeug/karte-bauen.cjs` in der Funktion `off` die Jahreszahl anpassen, dann:

```sh
cd werkzeug
npm install
npm run karte
```

Das Skript braucht Node.js und `/usr/share/zoneinfo/zone.tab` (Linux oder macOS).

## Datenquellen

- Länderumrisse: [Natural Earth](https://www.naturalearthdata.com/) über [world-atlas](https://github.com/topojson/world-atlas)
- Ländernamen, Hauptstädte und Sprachen: [world-countries](https://github.com/mledoze/countries)
- Zeitzonen und Koordinaten: tz-Datenbank der IANA

Geschenkzahlen und Elfenfunk sind erfunden.
