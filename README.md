# 0815brandsgmbh.at – Website

Einfache statische Info-Seite der **0815 brands GmbH** (Innsbruck).
Gehostet bei **Cloudflare Pages**, Domain bei **easyname**.

## Ordner

| Ordner / Datei | Inhalt |
|---|---|
| `site/` | Die Website. **Diesen Ordner liefert Cloudflare aus.** Änderungen direkt in den HTML-Dateien. |
| `site/_redirects` | Weiterleitungen (Cloudflare-Format). |
| `site/_headers` | Sicherheits- und Cache-Einstellungen inkl. Content-Security-Policy. |
| `easyname/htaccess.txt` | Reserve: Weiterleitung ohne www → www, falls easyname das nicht selbst kann. |

## Änderungen machen

1. HTML/CSS in `site/` ändern. Interne Links ohne `.html` (z. B. `/impressum`).
2. Bei neuen Seiten `site/sitemap.xml` ergänzen.
3. Externe Skripte/Bilder sind durch die Content-Security-Policy in `_headers` gesperrt – bei Bedarf dort freigeben.
4. Committen & pushen auf `main` → Cloudflare veröffentlicht automatisch (ca. 1 Minute).

## Cloudflare-Einstellungen

- Projekt: **0815brandsgmbh** (Test-Adresse: 0815brandsgmbh.pages.dev)
- Framework preset: **None**, Build command: *(leer)*, Build output directory: **`site`**, Production branch: **`main`**
- Custom domain: **www.0815brandsgmbh.at** (CNAME `www` bei easyname → `0815brandsgmbh.pages.dev`)
- 0815brandsgmbh.at ohne www: Weiterleitung bei easyname (301 auf https://www.0815brandsgmbh.at)
- Web Analytics: im Pages-Projekt unter *Metrics* aktiviert

Hauptadresse ist seit Dezember 2026 **www.0815brandsgmbh.at** (vorher ohne www).
