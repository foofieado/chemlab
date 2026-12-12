/**
 * ============================================================================
 * ChemLab Multi-Sekolah — Google Apps Script Web App (v2.0)
 * ============================================================================
 * Cara Pemasangan Pantas (3 Minit untuk Mana-mana Sekolah):
 * 1. Buka https://sheets.new untuk mencipta Google Sheet baharu sekolah anda.
 * 2. Klik menu: Extensions -> Apps Script.
 * 3. Padam semua kod lalai dan tampal keseluruhan fail Code.gs ini.
 * 4. (Pilihan Privasi) Tukar PIN_SEKOLAH_LALAI di bawah jika mahu mengunci akses
 *    muat turun data PBD sekolah anda. Biarkan "" jika guna Sheet sekolah sendiri.
 * 5. Klik Deploy -> New deployment -> pilih jenis "Web app":
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Salin URL Web App (/exec) dan tampal ke dalam Mod Guru -> Tab 7 ChemLab.
 * ============================================================================
 */

var SHEET_REKOD = "Rekod_PBD";
var SHEET_CONFIG = "Konfigurasi_Sekolah";
// Pilihan keselamatan: tetapkan PIN khas sekolah di sini (cth: "123456") atau
// simpan secara automatik melalui butang "Terbitkan Konfigurasi ke Awan" di Tab 7.
var PIN_SEKOLAH_LALAI = "";

function getOrCreateSheet_(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (headers && headers.length) {
      sh.getRange(1, 1, 1, headers.length).setValues([headers]);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    }
  }
  return sh;
}

function normSchool_(kod) {
  return String(kod || "").replace(/[@\s]+/g, "").trim().toUpperCase();
}

function normClass_(kelas) {
  return String(kelas || "").replace(/\s+/g, " ").trim().toUpperCase();
}

function hashPinSimple_(raw) {
  var s = String(raw || "").trim();
  if (!s) return "";
  var h1 = 2166136261 >>> 0;
  var h2 = 5381 >>> 0;
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = (Math.imul(h2, 33) ^ c) >>> 0;
  }
  return ("00000000" + h1.toString(16)).slice(-8) + "-" + ("00000000" + h2.toString(16)).slice(-8);
}

function getSingleTp_(pct) {
  var n = Math.max(0, Math.min(100, Math.round(Number(pct || 0))));
  if (n >= 85) return "TP6";
  if (n >= 70) return "TP5";
  if (n >= 55) return "TP4";
  if (n >= 40) return "TP3";
  if (n >= 20) return "TP2";
  return "TP1";
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function findConfigRow_(sh, kodSekolah) {
  var vals = sh.getDataRange().getValues();
  for (var i = 1; i < vals.length; i++) {
    if (normSchool_(vals[i][0]) === kodSekolah) {
      return { rowIndex: i + 1, row: vals[i] };
    }
  }
  return null;
}

/**
 * Menerima penghantaran POST daripada Portal ChemLab:
 * 1) Rekod PBD murid (kuiz, amali 3D, klinik asas, diagnostik)
 * 2) action = "saveConfig" (penerbitan profil sekolah, senarai kelas & nota SP)
 */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    // A. Penerbitan Konfigurasi Sekolah ke Awan
    if (data && data.action === "saveConfig") {
      var kodCfg = normSchool_(data.kodSekolah);
      if (!kodCfg) return jsonOut_({ ok: false, error: "kodSekolah diperlukan" });

      var shCfg = getOrCreateSheet_(SHEET_CONFIG, [
        "Kod Sekolah", "Nama Sekolah", "PPD / Negeri", "Kelas T4 (JSON)",
        "Kelas T5 (JSON)", "Nama Ketua Panitia", "Nama Pengetua / GKMP",
        "Nota SP Guru (JSON)", "PIN Hash", "Kemaskini Terakhir"
      ]);

      var existing = findConfigRow_(shCfg, kodCfg);
      // Jika konfigurasi sekolah sudah ada PIN Hash, sahkan pinSekolah sebelum timpa
      if (existing && existing.row[8]) {
        var existingHash = String(existing.row[8] || "").trim();
        var suppliedHash = String(data.currentPinHash || hashPinSimple_(data.pinSekolah || "")).trim();
        if (existingHash && suppliedHash !== existingHash) {
          return jsonOut_({ ok: false, error: "PIN sekolah tidak sah untuk mengemas kini konfigurasi." });
        }
      }

      var pinHashToSave = String(data.newPinHash || (existing ? existing.row[8] : "") || "").trim();
      var rowVals = [
        kodCfg,
        String(data.namaSekolah || "").trim(),
        String(data.ppdNegeri || "").trim(),
        JSON.stringify(Array.isArray(data.kelasT4) ? data.kelasT4 : []),
        JSON.stringify(Array.isArray(data.kelasT5) ? data.kelasT5 : []),
        String(data.headPanelName || "").trim(),
        String(data.principalName || "").trim(),
        JSON.stringify(data.dskpTeacherNotes || {}),
        pinHashToSave,
        new Date().toISOString()
      ];

      if (existing) {
        shCfg.getRange(existing.rowIndex, 1, 1, rowVals.length).setValues([rowVals]);
      } else {
        shCfg.appendRow(rowVals);
      }
      return jsonOut_({ ok: true, action: "saveConfig", kodSekolah: kodCfg });
    }

    // B. Rekod Aktiviti PBD Murid (Disimpan mengikut aktiviti supaya rekod bab tidak tertindih)
    var sh = getOrCreateSheet_(SHEET_REKOD, [
      "Tarikh & Masa", "Kod Sekolah", "Nama Sekolah", "Kelas", "Nama Murid",
      "ID Aktiviti", "Jenis Aktiviti", "Tajuk Bab", "Skor (%)",
      "Tahap Penguasaan", "Cadangan TP (idMe)", "Bil Amali", "Bil Klinik"
    ]);

    var kod = normSchool_(data.kodSekolah || data.schoolCode);
    var kelas = normClass_(data.kelas || data.className);
    var nama = String(data.namaMurid || data.studentName || "").trim().toUpperCase();
    var skor = Math.max(0, Math.min(100, Math.round(Number(data.skorPeratus != null ? data.skorPeratus : (data.overallPbdPct || 0)))));
    var tpBand = String(data.tahapPenguasaan || (skor >= 70 ? "TP5 - TP6" : skor >= 40 ? "TP3 - TP4" : "TP1 - TP2"));
    var singleTp = String(data.tpTunggal || getSingleTp_(skor));

    sh.appendRow([
      new Date().toISOString(),
      kod,
      String(data.namaSekolah || ""),
      kelas,
      nama,
      String(data.idAktiviti || "DIAGNOSTIK_PBD"),
      String(data.jenisAktiviti || "Diagnostik PBD"),
      String(data.tajukBab || "Keseluruhan 13 Bab KSSM"),
      skor,
      tpBand,
      singleTp,
      Number(data.bilAmaliSelesai || 0),
      Number(data.bilKlinikSelesai || 0)
    ]);

    return jsonOut_({ ok: true, kodSekolah: kod, kelas: kelas, namaMurid: nama, tpTunggal: singleTp });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

/**
 * Mengendalikan permintaan GET:
 * - ?action=ping                                -> Uji sambungan Web App
 * - ?action=config&kodSekolah=XXX               -> Muat konfigurasi sekolah (nama, kelas, nota SP)
 * - ?kodSekolah=XXX&kelas=...&pinSekolah=...    -> Muat rekod PBD murid sekolah berkenaan
 */
function doGet(e) {
  try {
    var p = (e && e.parameter) ? e.parameter : {};
    var action = String(p.action || "").toLowerCase();

    if (action === "ping") {
      return jsonOut_({
        ok: true,
        service: "ChemLab Multi-School PBD Sync",
        version: "2.0",
        timestamp: new Date().toISOString()
      });
    }

    var kod = normSchool_(p.kodSekolah || p.school);

    if (action === "config") {
      if (!kod) return jsonOut_({ ok: false, error: "kodSekolah diperlukan" });
      var shCfg = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_CONFIG);
      if (!shCfg) return jsonOut_({ ok: true, config: null });
      var found = findConfigRow_(shCfg, kod);
      if (!found) return jsonOut_({ ok: true, config: null });
      var r = found.row;
      var safeParse = function (s, fb) {
        try { return JSON.parse(s); } catch (_) { return fb; }
      };
      return jsonOut_({
        ok: true,
        config: {
          kodSekolah: normSchool_(r[0]),
          namaSekolah: String(r[1] || ""),
          ppdNegeri: String(r[2] || ""),
          kelasT4: safeParse(r[3], []),
          kelasT5: safeParse(r[4], []),
          headPanelName: String(r[5] || ""),
          principalName: String(r[6] || ""),
          dskpTeacherNotes: safeParse(r[7], {}),
          hasPin: !!String(r[8] || "").trim(),
          updatedAt: String(r[9] || "")
        }
      });
    }

    // Sahkan PIN Sekolah (wajibkan kodSekolah supaya data sekolah lain tidak boleh diakses tanpa pengesahan)
    var suppliedPin = String(p.pinSekolah || "").trim();
    var suppliedHash = String(p.pinHash || hashPinSimple_(suppliedPin)).trim();
    if (!kod) {
      if (!PIN_SEKOLAH_LALAI || (suppliedPin !== PIN_SEKOLAH_LALAI && suppliedHash !== hashPinSimple_(PIN_SEKOLAH_LALAI))) {
        return jsonOut_({ ok: false, authRequired: true, error: "kodSekolah diperlukan untuk mengakses rekod PBD." });
      }
    }
    if (PIN_SEKOLAH_LALAI && suppliedPin !== PIN_SEKOLAH_LALAI && suppliedHash !== hashPinSimple_(PIN_SEKOLAH_LALAI)) {
      return jsonOut_({ ok: false, authRequired: true, error: "PIN Sekolah diperlukan untuk melihat data murid." });
    }
    if (kod) {
      var shCfgAuth = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_CONFIG);
      if (shCfgAuth) {
        var foundCfg = findConfigRow_(shCfgAuth, kod);
        if (foundCfg && String(foundCfg.row[8] || "").trim()) {
          var reqHash = String(foundCfg.row[8] || "").trim();
          if (suppliedHash !== reqHash) {
            return jsonOut_({ ok: false, authRequired: true, error: "PIN Sekolah tidak sepadan bagi " + kod + "." });
          }
        }
      }
    }

    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_REKOD);
    if (!sh) return jsonOut_({ ok: true, records: [] });
    var vals = sh.getDataRange().getValues();
    if (vals.length <= 1) return jsonOut_({ ok: true, records: [] });

    var kelasFilter = normClass_(p.kelas || "");
    var records = [];
    for (var i = 1; i < vals.length; i++) {
      var row = vals[i];
      var rKod = normSchool_(row[1]);
      var rKelas = normClass_(row[3]);
      if (kod && rKod !== kod) continue;
      if (kelasFilter && kelasFilter !== "ALL" && rKelas !== kelasFilter) continue;
      records.push({
        updatedAt: String(row[0] || ""),
        kodSekolah: rKod,
        namaSekolah: String(row[2] || ""),
        kelas: rKelas,
        namaMurid: String(row[4] || "").toUpperCase(),
        idAktiviti: String(row[5] || "DIAGNOSTIK_PBD"),
        jenisAktiviti: String(row[6] || "Rekod PBD"),
        tajukBab: String(row[7] || "KSSM Kimia"),
        skorPeratus: Number(row[8] || 0),
        tahapPenguasaan: String(row[9] || ""),
        tpTunggal: String(row[10] || getSingleTp_(row[8])),
        bilAmaliSelesai: Number(row[11] || 0),
        bilKlinikSelesai: Number(row[12] || 0)
      });
    }
    return jsonOut_({ ok: true, records: records });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err), records: [] });
  }
}
