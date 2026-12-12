---
name: gas-pbd-connector
description: >-
  Maintains, extends, and debugs the Google Apps Script (Code.gs) and Google Sheets
  multi-school PBD synchronization, cloud school configuration, PIN protection,
  offline localStorage queue, smart QR links, and idMe/Panitia reporting in Mutiara
  ChemLab. Use when editing google-apps-script/Code.gs, PBD sync/fetch logic in
  app.js, or multi-school/idMe/CSV/PDF helpers in curriculum-kssm.js.
---

# Google Apps Script (GAS) & Multi-School PBD Connector

Use this skill when modifying or troubleshooting the cloud sync pipeline between Mutiara ChemLab ([app.js](../../../app.js), [curriculum-kssm.js](../../../curriculum-kssm.js), [qr-svg.js](../../../qr-svg.js)) and the Google Apps Script Web App ([google-apps-script/Code.gs](../../../google-apps-script/Code.gs)).

## 1. Architecture & Google Sheets Schema

Mutiara ChemLab connects to Google Sheets via a stateless GAS Web App (`/exec`) supporting plug-and-play multi-school deployments (default school: `WEE1015` — SMK Mutiara, W.P. Labuan).

### Sheet 1: `Rekod_PBD` (Append-Only — Never Overwrites Prior Chapter Records)
13 columns in exact order:
1. `Tarikh & Masa` (ISO timestamp)
2. `Kod Sekolah` (normalized via `normSchool_`)
3. `Nama Sekolah`
4. `Kelas` (normalized via `normClass_`)
5. `Nama Murid` (UPPERCASE)
6. `ID Aktiviti` (e.g., `KUIZ_T4-B2`, `AMALI_...`, `KLINIK_ASAS`, `DIAGNOSTIK_PBD`)
7. `Jenis Aktiviti` (`Kuiz Latihan`, `Amali Wajib`, `Klinik Asas`, `Diagnostik PBD`)
8. `Tajuk Bab`
9. `Skor (%)` (0–100)
10. `Tahap Penguasaan` (`TP1 - TP2`, `TP3 - TP4`, `TP5 - TP6`)
11. `Cadangan TP (idMe)` (`TP1`..`TP6` via `getSingleTp_`)
12. `Bil Amali` (0–46)
13. `Bil Klinik` (0–15)

### Sheet 2: `Konfigurasi_Sekolah` (Upserted per `Kod Sekolah`)
10 columns in exact order:
1. `Kod Sekolah`
2. `Nama Sekolah`
3. `PPD / Negeri`
4. `Kelas T4 (JSON)`
5. `Kelas T5 (JSON)`
6. `Nama Ketua Panitia`
7. `Nama Pengetua / GKMP`
8. `Nota SP Guru (JSON)`
9. `PIN Hash` (`hashPinSimple_` FNV-1a + DJB2 hex pair — NEVER store plaintext PINs)
10. `Kemaskini Terakhir` (ISO timestamp)

## 2. Protocol & CORS-Safe Contract

### `POST` Requests (`doPost`)
- **CRITICAL CORS Rule:** Always send `POST` from the browser using:
  ```js
  fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  })
  ```
  Never use `application/json` on GAS Web App `POST` requests — that triggers a CORS `OPTIONS` preflight which Google Apps Script rejects.
- Treat `resp && (resp.ok || resp.type === "opaque")` as a successful delivery.
- Supported `POST` modes:
  - **Student PBD submission** (`autoSyncPbdActivity` / `window.KIMIA_AUTO_SYNC_PBD`): omits `action`; appends to `Rekod_PBD`.
  - **Cloud school config publish** (`action: "saveConfig"`): verifies `currentPinHash` / `pinSekolah` against existing `PIN Hash` before updating `Konfigurasi_Sekolah`.

### `GET` Requests (`doGet`)
- `?action=ping` → health check (`{ ok: true, service, version, timestamp }`) used by Tab 7 **`Test Connection`**.
- `?action=config&kodSekolah=XXX` → loads public school config (`namaSekolah`, `ppdNegeri`, `kelasT4`, `kelasT5`, `dskpTeacherNotes`, `hasPin`; never returns `PIN Hash`).
- `?kodSekolah=XXX&kelas=...&pinSekolah=...` (or `&pinHash=...`) → validates school PIN (from `PIN_SEKOLAH_LALAI` or `Konfigurasi_Sekolah`) and returns `{ ok: true, records: [...] }`. If unauthorized, returns `{ ok: false, authRequired: true, error }`.

## 3. Mandatory Invariants (Client ↔ GAS Parity)

Whenever changing normalization, hashing, or TP calculation, update **both** client ([curriculum-kssm.js](../../../curriculum-kssm.js) / [app.js](../../../app.js)) **and** server ([google-apps-script/Code.gs](../../../google-apps-script/Code.gs)):

1. **School Code Normalization (`normalisasiKodSekolah` / `normSchool_`):** Strip `@` and whitespace, then uppercase (`"wee@1015"` → `"WEE1015"`). Apply on URL `?school=`, student profile, `POST` payloads, and `GET` filters.
2. **Class Name Normalization (`normalisasiNamaKelas` / `normClass_`):** Collapse multiple spaces to one and uppercase. Use `kelasMatchKey` for loose client-side matching (`"4 SAINS 1"` == `"4SAINS1"`).
3. **PIN Hashing (`hashPinSimple_`):** Client and GAS must compute identical `h1-h2` hex hashes so PIN verification works without sending plaintext where hashed auth is used.
4. **Single-TP (`idMe`) Scale (`getSingleTp_`):** `>=85 TP6`, `>=70 TP5`, `>=55 TP4`, `>=40 TP3`, `>=20 TP2`, `<20 TP1`.
5. **Embedded Template Sync:** If you modify [google-apps-script/Code.gs](../../../google-apps-script/Code.gs), check whether the built-in copy/download `Code.gs` template string in [app.js](../../../app.js) or [curriculum-kssm.js](../../../curriculum-kssm.js) also needs updating so other schools get the latest version from Tab 7.

## 4. Offline Queue, Multi-School Routing & Reporting

- **Offline Resilience:** Failed or offline `POST` payloads are pushed to `localStorage` under `mutiaraChemLab_pbdOfflineQueue` and replayed via `flushPbdOfflineQueue()` when back online (`online` event or next successful sync). Preserve per-record `kodSekolah` so queued records route to the right school GAS endpoint via `getActiveGasUrl(item.kodSekolah)`.
- **Smart URL & QR Routing:** Validate GAS URLs strictly against `^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec` (`resolveGasUrlFromParams` / `extractGasScriptId`). Support `?school=`, `?name=`, `?ppd=`, `?kelas=`, `?lang=`, `?gasId=`, `?bab=`, `?tab=`.
- **CSV & Print Reports:** Always prepend UTF-8 BOM (`\uFEFF`) to CSV exports so Malay/symbol characters (`TP1–TP6`, `°C`, `—`) open cleanly in Microsoft Excel, and keep Tab 8 `idMe` views (Summary, Student × 13 Chapters Matrix, Full Activity Log) non-destructive.

## 5. GAS Deployment & Debugging Checklist

1. After editing `Code.gs` in Apps Script, remind the user to click **Deploy → Manage deployments → Edit → New version → Deploy** (editing code without creating a new version leaves the live `/exec` endpoint on the old code!).
2. Verify deployment permissions: **Execute as: Me**, **Who has access: Anyone**.
3. Test endpoints in order:
   - `GET <URL>?action=ping` → expects `{ ok: true, version: "2.0" }`
   - `GET <URL>?action=config&kodSekolah=WEE1015` → expects `{ ok: true, config: ... }`
   - `POST <URL>` with `text/plain;charset=utf-8` sample PBD payload → verify new row in `Rekod_PBD` with correct 13 columns.
   - `GET <URL>?kodSekolah=WEE1015` → verify record returns and PIN guard triggers `authRequired: true` when PIN is set.
4. Run `node --check` on modified JS files and bump `?v=XX` in [index.html](../../../index.html).
