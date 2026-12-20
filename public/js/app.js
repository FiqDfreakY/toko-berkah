'use strict';

const STORAGE_KEY = 'toko_berkah_riq_v2';
const SESSION_KEY = 'toko_berkah_session_riq_v2';

// -----------------------------------------------------------------------
// 1. HELPER TANGGAL & DATA DEMO AWAL (TOKO BERKAH, BULAKAMBA)
// -----------------------------------------------------------------------
function getTodayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getOffsetDateISO(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function createInitialDB() {
  const d0 = getOffsetDateISO(0);
  const d1 = getOffsetDateISO(1);
  const d2 = getOffsetDateISO(2);
  const d3 = getOffsetDateISO(3);
  const d5 = getOffsetDateISO(5);

  return {
    users: [
      { id: 'USR-01', name: 'H. Ahmad Berkah', username: 'pemilik', password: 'pemilik123', role: 'pemilik', active: true },
      { id: 'USR-02', name: 'Budi Santoso', username: 'inventaris', password: 'inv123', role: 'inventaris', active: true },
      { id: 'USR-03', name: 'Siti Aminah', username: 'kasir', password: 'kasir123', role: 'kasir', active: true },
      { id: 'USR-04', name: 'Rina Wulandari', username: 'keuangan', password: 'keu123', role: 'keuangan', active: true },
      { id: 'USR-05', name: 'Dedi Pratama', username: 'kasir_lama', password: 'lama123', role: 'kasir', active: false }
    ],
    suppliers: [
      { id: 'SUP-01', name: 'CV Mitra Elektronika Semarang', contact: '024-8412990 / 0812-2880-1122', address: 'Jl. Mataram No. 114, Semarang', category: 'IC, Modul & Semikonduktor', active: true },
      { id: 'SUP-02', name: 'PT Sumber Komponen Nusantara', contact: '0283-351902 / 0815-6709-4410', address: 'Jl. Jenderal Sudirman No. 48, Tegal', category: 'Komponen Pasif & Kapasitor', active: true },
      { id: 'SUP-03', name: 'UD Cahaya Teknik Cirebon', contact: '0231-208745 / 0852-9012-7788', address: 'Jl. Tuparev No. 89, Cirebon', category: 'Alat Solder, Trafo & Kabel', active: true }
    ],
    items: [
      { id: 'BRG-001', code: 'RES-10K-14W', name: 'Resistor 10K Ohm 1/4W (Pack 50 pcs)', category: 'Komponen Pasif', buyPrice: 4500, sellPrice: 8000, stock: 34, minStock: 10, active: true },
      { id: 'BRG-002', code: 'CAP-1000UF', name: 'Kapasitor Elco 1000uF 35V Nichicon', category: 'Komponen Pasif', buyPrice: 3000, sellPrice: 6000, stock: 42, minStock: 15, active: true },
      { id: 'BRG-003', code: 'IC-LM7805', name: 'IC Voltage Regulator LM7805 TO-220', category: 'Semikonduktor & IC', buyPrice: 4000, sellPrice: 8500, stock: 6, minStock: 10, active: true },
      { id: 'BRG-004', code: 'IC-TDA2030', name: 'IC Audio Amplifier TDA2030A', category: 'Semikonduktor & IC', buyPrice: 7500, sellPrice: 14000, stock: 4, minStock: 8, active: true },
      { id: 'BRG-005', code: 'TR-TIP41C', name: 'Transistor Power TIP41C NPN', category: 'Semikonduktor & IC', buyPrice: 5500, sellPrice: 11000, stock: 28, minStock: 10, active: true },
      { id: 'BRG-006', code: 'MOD-PSU12V', name: 'Modul Power Supply Switching 12V 5A', category: 'Modul Kendali', buyPrice: 52000, sellPrice: 78000, stock: 9, minStock: 5, active: true },
      { id: 'BRG-007', code: 'MOD-RELAY4', name: 'Modul Relay 4 Channel 5V Optocoupler', category: 'Modul Kendali', buyPrice: 24000, sellPrice: 38000, stock: 3, minStock: 5, active: true },
      { id: 'BRG-008', code: 'SLD-60W-ADJ', name: 'Solder Listrik 60W Pengatur Suhu', category: 'Alat Teknisi', buyPrice: 48000, sellPrice: 75000, stock: 12, minStock: 4, active: true },
      { id: 'BRG-009', code: 'TIN-08MM-100', name: 'Timah Solder 0.8mm 60/40 (100g)', category: 'Alat Teknisi', buyPrice: 28000, sellPrice: 45000, stock: 0, minStock: 6, active: true },
      { id: 'BRG-010', code: 'AVO-DT830B', name: 'Multimeter Digital DT-830B + Probe', category: 'Alat Teknisi', buyPrice: 38000, sellPrice: 65000, stock: 8, minStock: 4, active: true },
      { id: 'BRG-011', code: 'TRF-5A-CT', name: 'Trafo 5A CT 32V Tembaga Murni', category: 'Power & Trafo', buyPrice: 115000, sellPrice: 165000, stock: 5, minStock: 3, active: true },
      { id: 'BRG-012', code: 'LED-5MM-MIX', name: 'LED 5mm Campur 5 Warna (Pack 50 pcs)', category: 'Komponen Pasif', buyPrice: 9000, sellPrice: 16000, stock: 21, minStock: 8, active: true },
      { id: 'BRG-013', code: 'MOS-IRFZ44N', name: 'MOSFET N-Channel IRFZ44N 55V 49A', category: 'Semikonduktor & IC', buyPrice: 6500, sellPrice: 12500, stock: 5, minStock: 10, active: true },
      { id: 'BRG-014', code: 'KBL-AWG22', name: 'Kabel Serabut AWG 22 (Roll 10m)', category: 'Kabel & Konektor', buyPrice: 16000, sellPrice: 28000, stock: 17, minStock: 5, active: true },
      { id: 'BRG-015', code: 'CRT-FBT-OLD', name: 'Flyback TV Tabung 21 Inch (Discontinued)', category: 'Suku Cadang TV', buyPrice: 65000, sellPrice: 95000, stock: 2, minStock: 2, active: false }
    ],
    purchaseOrders: [
      {
        id: 'PO-202612-001',
        date: d3,
        supplierId: 'SUP-01',
        supplierName: 'CV Mitra Elektronika Semarang',
        createdBy: 'Budi Santoso',
        status: 'Diterima',
        note: 'Restock komponen semikonduktor reguler',
        receivedDate: d2,
        receivedNote: 'Barang lengkap sesuai faktur #FKT-8821',
        items: [
          { itemId: 'BRG-005', code: 'TR-TIP41C', name: 'Transistor Power TIP41C NPN', qty: 20, buyPrice: 5500 },
          { itemId: 'BRG-006', code: 'MOD-PSU12V', name: 'Modul Power Supply Switching 12V 5A', qty: 5, buyPrice: 52000 }
        ],
        total: 370000
      },
      {
        id: 'PO-202612-002',
        date: d1,
        supplierId: 'SUP-03',
        supplierName: 'UD Cahaya Teknik Cirebon',
        createdBy: 'Budi Santoso',
        status: 'Dikirim',
        note: 'Pengadaan timah solder habis & alat teknisi',
        receivedDate: null,
        receivedNote: '',
        items: [
          { itemId: 'BRG-009', code: 'TIN-08MM-100', name: 'Timah Solder 0.8mm 60/40 (100g)', qty: 15, buyPrice: 28000 },
          { itemId: 'BRG-008', code: 'SLD-60W-ADJ', name: 'Solder Listrik 60W Pengatur Suhu', qty: 6, buyPrice: 48000 }
        ],
        total: 708000
      }
    ],
    sales: [
      {
        id: 'TRX-202612-001',
        date: d5,
        time: '10:15',
        customer: 'Bengkel TV Jaya',
        cashier: 'Siti Aminah',
        paymentMethod: 'Tunai',
        paidAmount: 200000,
        changeAmount: 38000,
        items: [
          { itemId: 'BRG-006', code: 'MOD-PSU12V', name: 'Modul Power Supply Switching 12V 5A', qty: 1, sellPrice: 78000, buyPrice: 52000 },
          { itemId: 'BRG-004', code: 'IC-TDA2030', name: 'IC Audio Amplifier TDA2030A', qty: 6, sellPrice: 14000, buyPrice: 7500 }
        ],
        total: 162000,
        totalCost: 97000
      },
      {
        id: 'TRX-202612-002',
        date: d3,
        time: '14:22',
        customer: 'Pelanggan Umum',
        cashier: 'Siti Aminah',
        paymentMethod: 'QRIS',
        paidAmount: 180000,
        changeAmount: 0,
        items: [
          { itemId: 'BRG-008', code: 'SLD-60W-ADJ', name: 'Solder Listrik 60W Pengatur Suhu', qty: 1, sellPrice: 75000, buyPrice: 48000 },
          { itemId: 'BRG-010', code: 'AVO-DT830B', name: 'Multimeter Digital DT-830B + Probe', qty: 1, sellPrice: 65000, buyPrice: 38000 },
          { itemId: 'BRG-001', code: 'RES-10K-14W', name: 'Resistor 10K Ohm 1/4W (Pack 50 pcs)', qty: 5, sellPrice: 8000, buyPrice: 4500 }
        ],
        total: 180000,
        totalCost: 108500
      },
      {
        id: 'TRX-202612-003',
        date: d2,
        time: '11:40',
        customer: 'Teknisi Audio Bulakamba',
        cashier: 'Siti Aminah',
        paymentMethod: 'Transfer Bank',
        paidAmount: 193000,
        changeAmount: 0,
        items: [
          { itemId: 'BRG-011', code: 'TRF-5A-CT', name: 'Trafo 5A CT 32V Tembaga Murni', qty: 1, sellPrice: 165000, buyPrice: 115000 },
          { itemId: 'BRG-014', code: 'KBL-AWG22', name: 'Kabel Serabut AWG 22 (Roll 10m)', qty: 1, sellPrice: 28000, buyPrice: 16000 }
        ],
        total: 193000,
        totalCost: 131000
      },
      {
        id: 'TRX-202612-004',
        date: d1,
        time: '16:05',
        customer: 'Servis Elektronik Maju',
        cashier: 'Siti Aminah',
        paymentMethod: 'Tunai',
        paidAmount: 150000,
        changeAmount: 24000,
        items: [
          { itemId: 'BRG-007', code: 'MOD-RELAY4', name: 'Modul Relay 4 Channel 5V Optocoupler', qty: 2, sellPrice: 38000, buyPrice: 24000 },
          { itemId: 'BRG-013', code: 'MOS-IRFZ44N', name: 'MOSFET N-Channel IRFZ44N 55V 49A', qty: 4, sellPrice: 12500, buyPrice: 6500 }
        ],
        total: 126000,
        totalCost: 74000
      },
      {
        id: 'TRX-202612-005',
        date: d0,
        time: '09:12',
        customer: 'Teknisi AC Sejahtera',
        cashier: 'Siti Aminah',
        paymentMethod: 'Tunai',
        paidAmount: 150000,
        changeAmount: 19000,
        items: [
          { itemId: 'BRG-002', code: 'CAP-1000UF', name: 'Kapasitor Elco 1000uF 35V Nichicon', qty: 10, sellPrice: 6000, buyPrice: 3000 },
          { itemId: 'BRG-005', code: 'TR-TIP41C', name: 'Transistor Power TIP41C NPN', qty: 5, sellPrice: 11000, buyPrice: 5500 },
          { itemId: 'BRG-001', code: 'RES-10K-14W', name: 'Resistor 10K Ohm 1/4W (Pack 50 pcs)', qty: 2, sellPrice: 8000, buyPrice: 4500 }
        ],
        total: 131000,
        totalCost: 66500
      },
      {
        id: 'TRX-202612-006',
        date: d0,
        time: '11:28',
        customer: 'Pelanggan Umum',
        cashier: 'Siti Aminah',
        paymentMethod: 'QRIS',
        paidAmount: 98000,
        changeAmount: 0,
        items: [
          { itemId: 'BRG-010', code: 'AVO-DT830B', name: 'Multimeter Digital DT-830B + Probe', qty: 1, sellPrice: 65000, buyPrice: 38000 },
          { itemId: 'BRG-003', code: 'IC-LM7805', name: 'IC Voltage Regulator LM7805 TO-220', qty: 2, sellPrice: 8500, buyPrice: 4000 },
          { itemId: 'BRG-012', code: 'LED-5MM-MIX', name: 'LED 5mm Campur 5 Warna (Pack 50 pcs)', qty: 1, sellPrice: 16000, buyPrice: 9000 }
        ],
        total: 98000,
        totalCost: 55000
      }
    ],
    reconciliations: [
      {
        id: 'REK-202612-001',
        date: d1,
        recordedAt: `${d1} 17:15`,
        officer: 'Rina Wulandari',
        systemCash: 126000,
        systemNonCash: 0,
        actualCash: 126000,
        actualNonCash: 0,
        diff: 0,
        status: 'Sesuai',
        note: 'Uang fisik kasir cocok dengan arsip struk rangkap 2.'
      }
    ],
    auditLogs: [
      { id: 'LOG-005', timestamp: `${d0} 11:28`, user: 'Siti Aminah', role: 'Kasir', module: 'Penjualan (POS)', action: 'Transaksi Selesai', detail: 'TRX-202612-006 sebesar Rp 98.000 (QRIS); stok terpotong otomatis.' },
      { id: 'LOG-004', timestamp: `${d0} 08:30`, user: 'H. Ahmad Berkah', role: 'Pemilik Toko', module: 'Manajemen User', action: 'Nonaktifkan Akun', detail: 'Menonaktifkan akun kasir_lama (Dedi Pratama).' },
      { id: 'LOG-003', timestamp: `${d1} 17:15`, user: 'Rina Wulandari', role: 'Adm. & Keuangan', module: 'Rekonsiliasi', action: 'Sahkan Rekonsiliasi', detail: `Rekonsiliasi harian ${d1} berstatus Sesuai (Selisih Rp 0).` },
      { id: 'LOG-002', timestamp: `${d2} 13:10`, user: 'Budi Santoso', role: 'Bagian Inventaris', module: 'Penerimaan', action: 'Verifikasi PO', detail: 'PO-202612-001 diterima sesuai faktur #FKT-8821; stok diperbarui otomatis.' },
      { id: 'LOG-001', timestamp: `${d3} 09:00`, user: 'Budi Santoso', role: 'Bagian Inventaris', module: 'Pengadaan', action: 'Buat PO', detail: 'Menerbitkan PO-202612-001 ke CV Mitra Elektronika Semarang (Rp 370.000).' }
    ]
  };
}

// State Global
let DB = null;
let currentUser = null;
let activePage = 'dashboard';
let lastRenderedPage = null;
let posCart = [];
let poDraftItems = [];
let API_MODE = false;

function getActorPayload() {
  return currentUser
    ? { id: currentUser.id, name: currentUser.name, roleLabel: ROLE_META[currentUser.role].label }
    : { id: null, name: 'Sistem', roleLabel: 'Sistem' };
}

async function apiRequest(path, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(path, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Permintaan ke server gagal.');
  return data;
}

async function detectAndSyncBackend() {
  if (window.location.protocol === 'file:' || window.location.protocol === 'blob:') return false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 900);
    const res = await fetch('/api/health', { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const info = await res.json();
      if (info && info.ok) {
        API_MODE = true;
        await refreshFromBackend();
        const modeBadge = document.getElementById('login-mode-badge');
        if (modeBadge) modeBadge.textContent = 'Terhubung MySQL';
        return true;
      }
    }
  } catch (e) {}
  return false;
}

async function refreshFromBackend() {
  if (!API_MODE) return;
  DB = await apiRequest('/api/bootstrap', 'GET');
}

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      DB = JSON.parse(raw);
      if (!DB || !Array.isArray(DB.users) || !Array.isArray(DB.items)) {
        DB = createInitialDB();
        saveDB();
      }
    } else {
      DB = createInitialDB();
      saveDB();
    }
  } catch (err) {
    DB = createInitialDB();
    saveDB();
  }
}

function saveDB() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
  } catch (err) {
    showToast('Gagal menyimpan data ke penyimpanan lokal.', 'error');
  }
}

function addAuditLog(moduleName, action, detail) {
  const now = new Date();
  const ts = `${getTodayISO()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const id = 'LOG-' + String(DB.auditLogs.length + 1).padStart(3, '0');
  DB.auditLogs.unshift({
    id,
    timestamp: ts,
    user: currentUser ? currentUser.name : 'Sistem',
    role: currentUser ? ROLE_META[currentUser.role].label : 'Sistem',
    module: moduleName,
    action,
    detail
  });
  saveDB();
}

// -----------------------------------------------------------------------
// 2. KONFIGURASI RBAC & HELPER FORMAT
// -----------------------------------------------------------------------
const ROLE_META = {
  pemilik: {
    label: 'Pemilik Toko',
    defaultPage: 'dashboard',
    canOpenPOS: true,
    menus: [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'users', label: 'Pengguna' },
      { id: 'reports', label: 'Laporan' },
      { id: 'audit', label: 'Riwayat' }
    ]
  },
  inventaris: {
    label: 'Bagian Inventaris',
    defaultPage: 'dashboard',
    canOpenPOS: false,
    menus: [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'items', label: 'Barang' },
      { id: 'suppliers', label: 'Supplier' },
      { id: 'minstock', label: 'Stok Min.' },
      { id: 'po', label: 'PO' },
      { id: 'receiving', label: 'Penerimaan' }
    ]
  },
  kasir: {
    label: 'Kasir',
    defaultPage: 'pos',
    canOpenPOS: true,
    menus: [
      { id: 'pos', label: 'Kasir' },
      { id: 'sales-history', label: 'Riwayat' }
    ]
  },
  keuangan: {
    label: 'Adm. & Keuangan',
    defaultPage: 'dashboard',
    canOpenPOS: false,
    menus: [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'reports', label: 'Laporan' },
      { id: 'reconciliation', label: 'Rekonsiliasi' }
    ]
  }
};

function formatRp(num) {
  const n = Number(num) || 0;
  const sign = n < 0 ? '-' : '';
  return sign + 'Rp ' + Math.abs(Math.round(n)).toLocaleString('id-ID');
}

function formatNumberID(num) {
  const n = Number(String(num == null ? '' : num).replace(/[^\d-]/g, '')) || 0;
  return n.toLocaleString('id-ID');
}

function formatShortDate(iso) {
  if (!iso) return '-';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
}

function formatDayMonth(iso) {
  if (!iso) return '-';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1]}`;
}

function getInitials(name) {
  return String(name || 'TB').split(' ').filter(Boolean).slice(0, 2).map(s => s[0].toUpperCase()).join('');
}

// Monogram 2 karakter untuk banner produk di halaman Kasir (POS)
function getProductMonogram(name, code) {
  const words = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    const a = words[0].replace(/[^A-Za-z0-9]/g, '')[0] || '';
    const b = words[1].replace(/[^A-Za-z0-9]/g, '')[0] || '';
    const pair = (a + b).toUpperCase();
    if (pair.length === 2) return pair;
  }
  const cleanCode = String(code || name || 'TB').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return cleanCode.slice(0, 2) || 'TB';
}

// Ilustrasi SVG komponen elektronik sesuai produk (palet tenang non-RGB)
function getProductIllustrationSVG(name, code, category) {
  const key = `${code || ''} ${name || ''} ${category || ''}`.toLowerCase();
  const wrap = (inner) => `<svg viewBox="0 0 96 64" class="w-[88px] h-[58px] drop-shadow-sm select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  if (key.includes('resistor') || key.includes('res-')) {
    return wrap(`
      <line x1="8" y1="32" x2="26" y2="32" stroke="#8C9690" stroke-width="4" stroke-linecap="round"/>
      <line x1="70" y1="32" x2="88" y2="32" stroke="#8C9690" stroke-width="4" stroke-linecap="round"/>
      <rect x="24" y="20" width="48" height="24" rx="10" fill="#1F2925" stroke="#52B788" stroke-width="2"/>
      <rect x="33" y="21" width="5" height="22" fill="#D7DDD9"/>
      <rect x="42" y="21" width="5" height="22" fill="#CBB98A"/>
      <rect x="51" y="21" width="5" height="22" fill="#4D9B78"/>
      <line x1="29" y1="24" x2="67" y2="24" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2" stroke-linecap="round"/>
    `);
  }

  if (key.includes('kapasitor') || key.includes('elco') || key.includes('cap-')) {
    return wrap(`
      <line x1="40" y1="48" x2="40" y2="60" stroke="#9AA59F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="56" y1="48" x2="56" y2="57" stroke="#9AA59F" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="30" y="10" width="36" height="40" rx="6" fill="#2A3530" stroke="#52B788" stroke-width="1.8"/>
      <rect x="31" y="10" width="9" height="40" rx="2" fill="#DCE3DF" fill-opacity="0.88"/>
      <line x1="33" y1="21" x2="38" y2="21" stroke="#2A3530" stroke-width="2" stroke-linecap="round"/>
      <line x1="33" y1="30" x2="38" y2="30" stroke="#2A3530" stroke-width="2" stroke-linecap="round"/>
      <line x1="33" y1="39" x2="38" y2="39" stroke="#2A3530" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="48" cy="11" rx="18" ry="4" fill="#CBD3CE" stroke="#8C9690" stroke-width="1"/>
    `);
  }

  if (key.includes('power supply') || key.includes('psu') || key.includes('switching')) {
    return wrap(`
      <rect x="14" y="14" width="68" height="36" rx="5" fill="#28312D" stroke="#8C9690" stroke-width="2"/>
      <rect x="20" y="20" width="38" height="24" rx="2" fill="#181E1B"/>
      <g fill="#5F6E66">
        <rect x="24" y="24" width="6" height="4" rx="1"/><rect x="33" y="24" width="6" height="4" rx="1"/><rect x="42" y="24" width="6" height="4" rx="1"/>
        <rect x="24" y="31" width="6" height="4" rx="1"/><rect x="33" y="31" width="6" height="4" rx="1"/><rect x="42" y="31" width="6" height="4" rx="1"/>
        <rect x="24" y="38" width="6" height="4" rx="1"/><rect x="33" y="38" width="6" height="4" rx="1"/><rect x="42" y="38" width="6" height="4" rx="1"/>
      </g>
      <rect x="64" y="20" width="12" height="24" rx="2" fill="#3B4741" stroke="#CBB98A" stroke-width="1.4"/>
      <circle cx="70" cy="26" r="2.2" fill="#CBB98A"/><circle cx="70" cy="32" r="2.2" fill="#CBB98A"/><circle cx="70" cy="38" r="2.2" fill="#CBB98A"/>
      <circle cx="52" cy="40" r="2" fill="#52B788"/>
    `);
  }

  if (key.includes('relay')) {
    return wrap(`
      <rect x="12" y="14" width="72" height="36" rx="5" fill="#1F4B38" stroke="#52B788" stroke-width="1.8"/>
      <g fill="#D7DFDA" stroke="#28312D" stroke-width="1.2">
        <rect x="18" y="20" width="12" height="19" rx="2"/>
        <rect x="34" y="20" width="12" height="19" rx="2"/>
        <rect x="50" y="20" width="12" height="19" rx="2"/>
        <rect x="66" y="20" width="12" height="19" rx="2"/>
      </g>
      <g fill="#74C69D">
        <circle cx="24" cy="44" r="1.8"/><circle cx="40" cy="44" r="1.8"/><circle cx="56" cy="44" r="1.8"/><circle cx="72" cy="44" r="1.8"/>
      </g>
    `);
  }

  if (key.includes('ic ') || key.includes('transistor') || key.includes('mosfet') || key.includes('lm7805') || key.includes('tda') || key.includes('tip41') || key.includes('irfz')) {
    return wrap(`
      <rect x="32" y="8" width="32" height="14" rx="2" fill="#A8B5AE" stroke="#5F6B65" stroke-width="1.4"/>
      <circle cx="48" cy="14" r="3.4" fill="#2A3530"/>
      <rect x="30" y="19" width="36" height="24" rx="3" fill="#1D2421" stroke="#4D5C55" stroke-width="1.6"/>
      <line x1="36" y1="26" x2="60" y2="26" stroke="#D7DDD9" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round"/>
      <line x1="36" y1="32" x2="54" y2="32" stroke="#52B788" stroke-width="2" stroke-linecap="round"/>
      <g stroke="#B8C2BC" stroke-width="3.2" stroke-linecap="round">
        <line x1="38" y1="43" x2="38" y2="56"/>
        <line x1="48" y1="43" x2="48" y2="56"/>
        <line x1="58" y1="43" x2="58" y2="56"/>
      </g>
    `);
  }

  if (key.includes('solder') && !key.includes('timah')) {
    return wrap(`
      <g transform="rotate(-28 48 32)">
        <rect x="14" y="25" width="32" height="14" rx="6" fill="#2D6A4F" stroke="#1B4332" stroke-width="1.6"/>
        <rect x="46" y="28.5" width="24" height="7" rx="2" fill="#B8C2BC"/>
        <polygon points="70,29 84,32 70,35" fill="#CBB98A"/>
        <line x1="8" y1="32" x2="14" y2="32" stroke="#181E1B" stroke-width="3.5" stroke-linecap="round"/>
      </g>
    `);
  }

  if (key.includes('timah') || key.includes('tin-')) {
    return wrap(`
      <ellipse cx="48" cy="18" rx="22" ry="6" fill="#2A3530" stroke="#5F6B65" stroke-width="1.4"/>
      <rect x="28" y="18" width="40" height="28" fill="#C6CECA"/>
      <g stroke="#8C9690" stroke-width="2">
        <line x1="28" y1="24" x2="68" y2="24"/><line x1="28" y1="30" x2="68" y2="30"/><line x1="28" y1="36" x2="68" y2="36"/><line x1="28" y1="42" x2="68" y2="42"/>
      </g>
      <ellipse cx="48" cy="46" rx="22" ry="6" fill="#1F2925" stroke="#5F6B65" stroke-width="1.4"/>
      <ellipse cx="48" cy="18" rx="8" ry="2.6" fill="#E9ECE8"/>
    `);
  }

  if (key.includes('multimeter') || key.includes('avo')) {
    return wrap(`
      <rect x="30" y="6" width="36" height="52" rx="6" fill="#2D6A4F" stroke="#1B4332" stroke-width="1.8"/>
      <rect x="35" y="11" width="26" height="14" rx="2.5" fill="#CFE0D6"/>
      <line x1="39" y1="18" x2="55" y2="18" stroke="#1F2925" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="48" cy="37" r="9.5" fill="#1F2925" stroke="#D7DDD9" stroke-width="1.4"/>
      <line x1="48" y1="37" x2="54" y2="31" stroke="#CBB98A" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="40" cy="52" r="2.6" fill="#141615"/><circle cx="56" cy="52" r="2.6" fill="#B84A46"/>
    `);
  }

  if (key.includes('trafo') || key.includes('trf-')) {
    return wrap(`
      <rect x="20" y="12" width="56" height="40" rx="5" fill="#2A3530" stroke="#8C9690" stroke-width="2"/>
      <rect x="31" y="18" width="34" height="28" rx="3" fill="#B08954" stroke="#7F5F35" stroke-width="1.4"/>
      <g stroke="#E3C794" stroke-width="1.6" stroke-opacity="0.7">
        <line x1="33" y1="24" x2="63" y2="24"/><line x1="33" y1="30" x2="63" y2="30"/><line x1="33" y1="36" x2="63" y2="36"/><line x1="33" y1="42" x2="63" y2="42"/>
      </g>
      <circle cx="25" cy="18" r="2" fill="#CBD3CE"/><circle cx="71" cy="18" r="2" fill="#CBD3CE"/>
      <circle cx="25" cy="46" r="2" fill="#CBD3CE"/><circle cx="71" cy="46" r="2" fill="#CBD3CE"/>
    `);
  }

  if (key.includes('led')) {
    return wrap(`
      <line x1="42" y1="38" x2="42" y2="57" stroke="#9AA59F" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="54" y1="38" x2="54" y2="53" stroke="#9AA59F" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M34 34V24C34 15.5 40 10 48 10C56 10 62 15.5 62 24V34H34Z" fill="#52B788" fill-opacity="0.88" stroke="#2D6A4F" stroke-width="1.8"/>
      <rect x="31" y="33" width="34" height="5" rx="2" fill="#2D6A4F"/>
      <path d="M40 18C42 15 44 14 47 14" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.65"/>
    `);
  }

  if (key.includes('kabel') || key.includes('kbl-')) {
    return wrap(`
      <circle cx="48" cy="32" r="22" fill="none" stroke="#2D6A4F" stroke-width="6"/>
      <circle cx="48" cy="32" r="14" fill="none" stroke="#52B788" stroke-width="4.5"/>
      <circle cx="48" cy="32" r="7" fill="none" stroke="#CBB98A" stroke-width="3"/>
      <path d="M68 42 Q78 46 82 54" stroke="#2D6A4F" stroke-width="4" stroke-linecap="round" fill="none"/>
    `);
  }

  // Fallback bersih: ikon microchip elektronik generik
  return wrap(`
    <g stroke="#8C9690" stroke-width="2.4" stroke-linecap="round">
      <line x1="36" y1="10" x2="36" y2="18"/><line x1="48" y1="10" x2="48" y2="18"/><line x1="60" y1="10" x2="60" y2="18"/>
      <line x1="36" y1="46" x2="36" y2="54"/><line x1="48" y1="46" x2="48" y2="54"/><line x1="60" y1="46" x2="60" y2="54"/>
      <line x1="22" y1="24" x2="30" y2="24"/><line x1="22" y1="32" x2="30" y2="32"/><line x1="22" y1="40" x2="30" y2="40"/>
      <line x1="66" y1="24" x2="74" y2="24"/><line x1="66" y1="32" x2="74" y2="32"/><line x1="66" y1="40" x2="74" y2="40"/>
    </g>
    <rect x="30" y="18" width="36" height="28" rx="5" fill="#1F2925" stroke="#52B788" stroke-width="1.8"/>
    <text x="48" y="36" text-anchor="middle" fill="#E8ECE9" font-family="Inter,sans-serif" font-size="11" font-weight="700">${escapeHTML(getProductMonogram(name, code))}</text>
  `);
}

function getPersonAvatarSVG(cls = 'w-4 h-4') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="8.2" r="3.8"/>
    <path d="M4.6 19.35c0-3.45 3.3-5.85 7.4-5.85s7.4 2.4 7.4 5.85c0 .58-.47 1.05-1.05 1.05H5.65c-.58 0-1.05-.47-1.05-1.05z"/>
  </svg>`;
}

function getPersonAvatarBadgeHTML(size = 'sm') {
  const wrapCls = size === 'md' ? 'w-8 h-8' : 'w-7 h-7';
  const iconCls = size === 'md' ? 'w-[18px] h-[18px]' : 'w-4 h-4';
  return `<span class="${wrapCls} rounded-full bg-[#2D6A4F] text-white inline-flex items-center justify-center flex-shrink-0 shadow-xs">${getPersonAvatarSVG(iconCls)}</span>`;
}

function getMethodPillHTML(method) {
  const m = String(method || '').toLowerCase();
  if (m.includes('qris')) return `<span class="status-pill pill-purple">QRIS</span>`;
  if (m.includes('tunai')) return `<span class="status-pill pill-green">Tunai</span>`;
  return `<span class="status-pill pill-gray">Transfer Bank</span>`;
}

function escapeHTML(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getLowStockItems() {
  return DB.items.filter(i => i.active && i.stock <= i.minStock);
}

function handleStockCardClick() {
  if (!currentUser) return;
  if (currentUser.role === 'inventaris' || currentUser.role === 'pemilik') {
    navigateTo('minstock');
  } else if (currentUser.role === 'keuangan') {
    reportType = 'inventory';
    navigateTo('reports');
  }
}

// -----------------------------------------------------------------------
// 3. SISTEM TEMA (LIGHT / DARK MODE) & NOTIFIKASI TOAST
// -----------------------------------------------------------------------
function updateThemeUI() {
  const isDark = document.documentElement.classList.contains('dark');
  const sunIcon = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`;
  const moonIcon = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>`;

  const loginBtn = document.getElementById('login-theme-btn');
  const loginIcon = document.getElementById('login-theme-icon');
  const appIcon = document.getElementById('app-theme-icon');

  if (loginIcon) loginIcon.innerHTML = isDark ? sunIcon : moonIcon;
  if (loginBtn) loginBtn.title = isDark ? 'Ubah ke Mode Terang' : 'Ubah ke Mode Gelap';
  if (appIcon) appIcon.innerHTML = isDark ? sunIcon : moonIcon;
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('tb_theme', isDark ? 'dark' : 'light');
  } catch (e) {}
  updateThemeUI();
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  while (container.children.length >= 2) {
    container.removeChild(container.firstElementChild);
  }

  const colorMap = {
    success: 'text-[#74C69D]',
    error: 'text-[#E6ABA8]',
    warning: 'text-[#DDD0B1]',
    info: 'text-[#CBD5D0]'
  };
  const iconMap = {
    success: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M8.5 12.5l2.3 2.3 4.7-5"/></svg>`,
    error: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 9l-6 6m0-6l6 6"/></svg>`,
    warning: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.5m0 3.5h.01M10.3 4.2L2.8 17.2a1.8 1.8 0 001.55 2.7h15.3a1.8 1.8 0 001.55-2.7L13.7 4.2a1.95 1.95 0 00-3.4 0z"/></svg>`,
    info: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 11v5m0-8h.01"/></svg>`
  };

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <span class="inline-flex flex-shrink-0 ${colorMap[type] || colorMap.info}">${iconMap[type] || iconMap.info}</span>
    <span class="text-[13px] font-medium leading-snug">${escapeHTML(message)}</span>
    <button type="button" class="ml-1 p-0.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer" aria-label="Tutup notifikasi">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  `;

  let timer = null;
  const dismiss = () => {
    if (toast.classList.contains('is-leaving')) return;
    toast.classList.add('is-leaving');
    setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 180);
  };
  const startTimer = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(dismiss, ms);
  };

  toast.querySelector('button').addEventListener('click', dismiss);
  toast.addEventListener('mouseenter', () => clearTimeout(timer));
  toast.addEventListener('mouseleave', () => startTimer(1600));

  container.appendChild(toast);
  startTimer(3200);
}

// -----------------------------------------------------------------------
// 4. MODAL UTILITY, AVATAR MENU, & RESET DATA DEMO
// -----------------------------------------------------------------------
function openModal(title, bodyHTML, footerHTML, maxWidthClass = 'max-w-lg') {
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  if (!overlay || !box) return;
  box.className = `modal-panel riq-card w-full ${maxWidthClass} overflow-hidden my-auto`;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHTML;
  document.getElementById('modal-footer').innerHTML = footerHTML || '';
  if (overlay._closeTimer) { clearTimeout(overlay._closeTimer); overlay._closeTimer = null; }
  const panel = overlay.querySelector('.modal-panel');
  if (panel) panel.classList.remove('is-closing');
  overlay.classList.remove('hidden');
  enhanceCustomSelects(document.getElementById('modal-body'));
}

function openAnimatedPopover(el) {
  if (!el) return;
  if (el._closeTimer) { clearTimeout(el._closeTimer); el._closeTimer = null; }
  el.classList.remove('is-closing');
  el.classList.remove('hidden');
}

function closeAnimatedPopover(el, immediate = false) {
  if (!el || el.classList.contains('hidden')) return;
  if (el._closeTimer) { clearTimeout(el._closeTimer); el._closeTimer = null; }
  if (immediate) {
    el.classList.remove('is-closing');
    el.classList.add('hidden');
    return;
  }
  el.classList.add('is-closing');
  el._closeTimer = setTimeout(() => {
    el.classList.remove('is-closing');
    el.classList.add('hidden');
    el._closeTimer = null;
  }, 155);
}

function closeModal(immediate = false) {
  closeAllCustomSelects(true);
  const overlay = document.getElementById('modal-overlay');
  if (!overlay || overlay.classList.contains('hidden')) return;
  const panel = overlay.querySelector('.modal-panel');
  if (overlay._closeTimer) { clearTimeout(overlay._closeTimer); overlay._closeTimer = null; }
  if (immediate || !panel) {
    if (panel) panel.classList.remove('is-closing');
    overlay.classList.add('hidden');
    return;
  }
  panel.classList.add('is-closing');
  overlay._closeTimer = setTimeout(() => {
    panel.classList.remove('is-closing');
    overlay.classList.add('hidden');
    overlay._closeTimer = null;
  }, 155);
}

function positionAvatarMenu() {
  const btn = document.getElementById('avatar-menu-btn');
  const dd = document.getElementById('avatar-menu-dropdown');
  if (!btn || !dd || dd.classList.contains('hidden')) return;
  const rect = btn.getBoundingClientRect();
  const top = Math.round(rect.bottom + 10);
  const right = Math.max(12, Math.round(window.innerWidth - rect.right));
  dd.style.top = `${top}px`;
  dd.style.right = `${right}px`;
  dd.style.left = 'auto';
}

function toggleAvatarMenu(e) {
  if (e) e.stopPropagation();
  closeAnimatedPopover(document.getElementById('pos-cust-popover'));
  closeAllCustomSelects(false);
  const dd = document.getElementById('avatar-menu-dropdown');
  if (!dd) return;
  const willOpen = dd.classList.contains('hidden') || dd.classList.contains('is-closing');
  if (willOpen) {
    openAnimatedPopover(dd);
    positionAvatarMenu();
  } else {
    closeAnimatedPopover(dd);
  }
}

function closeAvatarMenu(immediate = false) {
  closeAnimatedPopover(document.getElementById('avatar-menu-dropdown'), immediate);
}

function confirmResetDemo() {
  openModal(
    'Reset Data Demo',
    `<p class="text-[13.5px] text-[#5F6560] dark:text-[#9FA8A2] leading-relaxed">Seluruh data barang, transaksi kasir, purchase order, pengguna, dan riwayat aktivitas lokal akan dikembalikan ke data awal demo. Lanjutkan?</p>`,
    `<button type="button" onclick="closeModal()" class="px-4 py-2 text-xs font-semibold btn-ghost">Batal</button>
     <button type="button" onclick="executeResetDemo()" class="px-4 py-2 text-xs font-semibold rounded-full bg-[#C22B2B] hover:bg-[#A82323] text-white cursor-pointer">Ya, Reset Data</button>`,
    'max-w-md'
  );
}

function executeResetDemo() {
  DB = createInitialDB();
  saveDB();
  posCart = [];
  poDraftItems = [];
  closeModal();
  showToast('Data demo berhasil dikembalikan ke kondisi awal.', 'success');
  if (currentUser) {
    const refreshed = DB.users.find(u => u.id === currentUser.id);
    if (refreshed && refreshed.active) {
      currentUser = refreshed;
      renderApp();
    } else {
      handleLogout();
    }
  }
}

// -----------------------------------------------------------------------
// 5. CUSTOM ANIMATED DROPDOWN & GLOBAL LISTENERS
// -----------------------------------------------------------------------
let activeCustomSelect = null;

function closeAllCustomSelects(immediate = false) {
  if (!activeCustomSelect) return;
  const { menu, trigger } = activeCustomSelect;
  activeCustomSelect = null;
  if (trigger) {
    trigger.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
  }
  if (menu && menu.parentNode) {
    if (immediate) {
      menu.parentNode.removeChild(menu);
    } else {
      menu.classList.add('is-closing');
      setTimeout(() => {
        if (menu.parentNode) menu.parentNode.removeChild(menu);
      }, 155);
    }
  }
}

function enhanceCustomSelects(rootEl) {
  if (!rootEl) return;
  const selects = rootEl.querySelectorAll('select.erp-input');
  selects.forEach(select => {
    if (select.dataset.enhanced === '1') return;
    select.dataset.enhanced = '1';

    const isAuto = select.classList.contains('w-auto');
    const wrap = document.createElement('div');
    wrap.className = `cselect-wrap ${isAuto ? 'cselect-auto' : ''}`;

    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.classList.add('hidden');

    const selectedOpt = select.options[select.selectedIndex];
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'cselect-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `
      <span class="cselect-label">${escapeHTML(selectedOpt ? selectedOpt.textContent : '—')}</span>
      <svg class="cselect-chevron" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
      </svg>
    `;
    wrap.appendChild(trigger);

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const alreadyOpen = activeCustomSelect && activeCustomSelect.trigger === trigger;
      closeAllCustomSelects(false);
      if (alreadyOpen || select.options.length === 0) return;

      const menu = document.createElement('div');
      menu.className = 'cselect-menu';
      menu.setAttribute('role', 'listbox');

      Array.from(select.options).forEach(opt => {
        const isSel = opt.value === select.value;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cselect-option ${isSel ? 'is-selected' : ''}`;
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
        btn.innerHTML = `
          <span class="truncate">${escapeHTML(opt.textContent)}</span>
          ${isSel ? `<svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>` : ''}
        `;
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const changed = select.value !== opt.value;
          select.value = opt.value;
          trigger.querySelector('.cselect-label').textContent = opt.textContent;
          closeAllCustomSelects(false);
          if (changed) {
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });
        menu.appendChild(btn);
      });

      document.body.appendChild(menu);

      const rect = trigger.getBoundingClientRect();
      const menuWidth = Math.min(Math.max(rect.width, 170), window.innerWidth - 24);
      let left = rect.left;
      if (left + menuWidth > window.innerWidth - 12) {
        left = Math.max(12, window.innerWidth - menuWidth - 12);
      }

      menu.style.width = `${menuWidth}px`;
      menu.style.left = `${left}px`;

      const menuHeight = Math.min(menu.scrollHeight || 180, 240);
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const spaceAbove = rect.top - 12;

      if (spaceBelow < menuHeight && spaceAbove > spaceBelow) {
        menu.style.top = `${Math.max(12, rect.top - menuHeight - 6)}px`;
      } else {
        menu.style.top = `${rect.bottom + 6}px`;
      }

      trigger.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      activeCustomSelect = { menu, trigger, select };
    });
  });
}

document.addEventListener('click', () => {
  closeAllCustomSelects(false);
  closeAvatarMenu(false);
  closeAnimatedPopover(document.getElementById('pos-cust-popover'), false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllCustomSelects(false);
    closeAvatarMenu(false);
    closeAnimatedPopover(document.getElementById('pos-cust-popover'), false);
  }
});
window.addEventListener('resize', () => {
  closeAllCustomSelects(true);
  repositionAllNavGliders();
  positionAvatarMenu();
  positionDemoGlider(document.querySelector('#demo-chips .demo-chip.is-active'), false);
  syncPOSGliders(false);
});
window.addEventListener('scroll', (e) => {
  if (activeCustomSelect && activeCustomSelect.menu && !activeCustomSelect.menu.contains(e.target)) {
    closeAllCustomSelects(true);
  }
  positionAvatarMenu();
}, true);
document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
  if (e.target.id === 'modal-overlay') closeModal();
});

// -----------------------------------------------------------------------
// 6. MASKOT INTERAKTIF SI ELCO 2.1 (AUTO WIB: SIANG KERJA / MALAM TELENTANG)
// -----------------------------------------------------------------------
let mascotState = {
  tapCount: 0,
  tapResetTimer: null,
  moodTimer: null,
  blinkTimer: null,
  idleSleepTimer: null,
  clockCheckInterval: null,
  blanketDelayTimer: null,
  wakeTimers: [],
  timeMode: 'day',
  isSleeping: false,
  isWaking: false,
  isShy: false,
  currentMood: 'normal',
  initialized: false,
  eyeTargetX: 0,
  eyeTargetY: -0.8,
  eyeCurrX: 0,
  eyeCurrY: -0.8,
  eyeRafId: null
};

const ELCO_CHATS_DAY = [
  ['Semangat kerja!', 'Siap bantu transaksi hari ini!'],
  ['Hihi, geli tahu!', 'Jangan ditekan kenceng-kenceng~'],
  ['Stok aman terkendali!', 'Cek menu Barang buat detailnya.'],
  ['Ngopi dulu yuk!', 'Kapasitor juga butuh energi ☕'],
  ['Aku bukan baterai!', 'Aku kapasitor andalan Toko Berkah ⚡']
];

const ELCO_CHATS_NIGHT_AWAKE = [
  ['Semangat lembur!', 'Aku temenin sampai selesai ya!'],
  ['Hooam, lumayan melek!', 'Jangan lupa minum air putih~'],
  ['Tenang, toko aman!', 'Yuk beresin transaksi malam ini.']
];

// Gunakan zona waktu WIB (Asia/Jakarta) supaya akurat meski browser/preview pakai UTC
function getCurrentHourWIB() {
  try {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      hour12: false
    });
    const h = parseInt(fmt.format(new Date()), 10);
    if (Number.isFinite(h)) return h === 24 ? 0 : h;
  } catch (e) {}
  return new Date().getHours();
}

function detectTimeModeByClock() {
  const h = getCurrentHourWIB();
  return (h >= 18 || h < 6) ? 'night' : 'day';
}

function toggleElcoVis(el, visible) {
  if (!el) return;
  el.classList.toggle('is-off', !visible);
}

function clearWakeTimers() {
  mascotState.wakeTimers.forEach(t => clearTimeout(t));
  mascotState.wakeTimers = [];
}

function queueWakeTimer(fn, ms) {
  const id = setTimeout(fn, ms);
  mascotState.wakeTimers.push(id);
  return id;
}

function setMascotBubble(title, sub) {
  const bubble = document.getElementById('mascot-bubble');
  const tEl = document.getElementById('mascot-bubble-title');
  const sEl = document.getElementById('mascot-bubble-sub');
  if (!bubble || !tEl || !sEl) return;
  if (tEl.textContent === title && sEl.textContent === sub) return;
  tEl.textContent = title;
  sEl.textContent = sub;
  bubble.classList.remove('mascot-bubble-pop');
  void bubble.offsetWidth;
  bubble.classList.add('mascot-bubble-pop');
}

function setMascotMood(mood = 'normal') {
  mascotState.currentMood = mood;
  const g = (id) => document.getElementById(id);
  if (!g('elco-eyes-normal')) return;

  const isNight = mascotState.timeMode === 'night';
  const isSleep = mood === 'sleep';
  const isYawn = mood === 'yawn';
  const isShy = mood === 'shy' || mood === 'peek';

  // Ekspresi Mata (Transisi Opacity Halus)
  toggleElcoVis(g('elco-eyes-normal'), mood === 'normal');
  toggleElcoVis(g('elco-eyes-blink'), mood === 'blink');
  toggleElcoVis(g('elco-eyes-sleep'), isSleep);
  toggleElcoVis(g('elco-eyes-drowsy'), mood === 'drowsy');
  toggleElcoVis(g('elco-eyes-yawn'), isYawn);
  toggleElcoVis(g('elco-eyes-happy'), mood === 'happy');
  toggleElcoVis(g('elco-eyes-wow'), mood === 'wow');

  // Variasi Mulut
  toggleElcoVis(g('elco-mouth-smile'), !(isSleep || isYawn || mood === 'drowsy' || mood === 'wow' || mood === 'laugh'));
  toggleElcoVis(g('elco-mouth-sleep'), isSleep);
  toggleElcoVis(g('elco-mouth-drowsy'), mood === 'drowsy');
  toggleElcoVis(g('elco-mouth-yawn'), isYawn);
  toggleElcoVis(g('elco-mouth-wow'), mood === 'wow');
  toggleElcoVis(g('elco-mouth-laugh'), mood === 'laugh');

  // Pose Tangan
  const showDefaultArms = !isSleep && !isYawn && !isShy;
  toggleElcoVis(g('elco-arm-left'), showDefaultArms);
  toggleElcoVis(g('elco-arm-right'), showDefaultArms);
  toggleElcoVis(g('elco-wave-lines'), showDefaultArms && !isNight);
  toggleElcoVis(g('elco-clipboard'), !isNight);
  toggleElcoVis(g('elco-arms-sleep'), isSleep);
  toggleElcoVis(g('elco-arms-yawn'), isYawn);
  toggleElcoVis(g('elco-shy-hands'), isShy);
  const shyRight = g('elco-shy-right-wrap');
  if (shyRight) {
    toggleElcoVis(shyRight, true);
    shyRight.classList.toggle('is-peeking', mood === 'peek');
  }

  // Efek Zzz & Lampu Standby
  toggleElcoVis(g('elco-zzz'), isSleep);
  const led = g('elco-led-dot');
  if (led) {
    led.setAttribute('fill', isSleep ? '#98ABA2' : '#52B788');
    led.classList.toggle('is-standby', isSleep);
  }

  const ch = g('elco-character');
  if (ch) {
    ch.classList.toggle('is-sleeping', isSleep && !ch.classList.contains('is-bouncing'));
  }
}

// Atur posisi tubuh: Berdiri (false) <-> Rebahan Telentang (true)
function setElcoLyingPose(lying, { instant = false } = {}) {
  const stage = document.getElementById('mascot-stage');
  const pose = document.getElementById('elco-pose');
  const shadow = document.getElementById('elco-shadow');
  const pillow = document.getElementById('elco-pillow');
  const blanket = document.getElementById('elco-blanket');
  if (!pose) return;

  clearTimeout(mascotState.blanketDelayTimer);

  if (instant) {
    [stage, pose, shadow, pillow, blanket].forEach(el => el?.classList.add('no-pose-anim'));
  }

  stage?.classList.toggle('is-lying', lying);
  pose.classList.toggle('is-lying', lying);
  pose.classList.remove('is-waking-up');
  shadow?.classList.toggle('is-lying', lying);
  toggleElcoVis(pillow, lying);

  if (lying) {
    if (instant) {
      toggleElcoVis(blanket, true);
      blanket?.classList.add('is-breathing');
    } else {
      // Beri jeda halus supaya badan rebahan dulu, baru selimut menyelimuti perut
      mascotState.blanketDelayTimer = setTimeout(() => {
        if (mascotState.isSleeping) {
          toggleElcoVis(blanket, true);
          blanket?.classList.add('is-breathing');
        }
      }, 320);
    }
  } else {
    blanket?.classList.remove('is-breathing');
    toggleElcoVis(blanket, false);
  }

  if (instant) {
    void pose.offsetWidth;
    [stage, pose, shadow, pillow, blanket].forEach(el => el?.classList.remove('no-pose-anim'));
  }
}

function applyMascotTimeMode(mode, { speak = true, instant = false } = {}) {
  clearWakeTimers();
  clearTimeout(mascotState.moodTimer);
  clearTimeout(mascotState.idleSleepTimer);
  mascotState.isWaking = false;
  mascotState.timeMode = mode === 'night' ? 'night' : 'day';

  const isNight = mascotState.timeMode === 'night';
  toggleElcoVis(document.getElementById('elco-night-props'), isNight);
  toggleElcoVis(document.getElementById('elco-nightcap'), isNight);
  toggleElcoVis(document.getElementById('elco-antenna-hit'), !isNight);
  toggleElcoVis(document.getElementById('elco-day-props'), !isNight);
  toggleElcoVis(document.getElementById('elco-work-badge'), !isNight);

  const ch = document.getElementById('elco-character');
  if (ch) ch.classList.remove('is-yawning', 'is-bouncing');

  if (isNight) {
    mascotState.isSleeping = true;
    mascotState.isShy = false;
    mascotState.eyeTargetX = 0;
    mascotState.eyeTargetY = -0.8;
    setMascotMood('sleep');
    setElcoLyingPose(true, { instant });
    if (speak) setMascotBubble('Zzz... sudah malam', 'Sentuh atau login buat bangunin~');
  } else {
    mascotState.isSleeping = false;
    setElcoLyingPose(false, { instant });
    setMascotMood(mascotState.isShy ? 'shy' : 'normal');
    if (speak) setMascotBubble('Halo, Pak!', 'Mode kerja aktif, siap melayani!');
  }
}

// Sinkron otomatis jika jam berubah dari 17:59 -> 18:00 atau 05:59 -> 06:00 WIB
function syncMascotWithClock() {
  const loginVisible = !document.getElementById('login-view')?.classList.contains('hidden');
  if (!loginVisible || mascotState.isWaking) return;
  const clockMode = detectTimeModeByClock();
  if (clockMode !== mascotState.timeMode) {
    applyMascotTimeMode(clockMode, { speak: true, instant: false });
  }
}

function resetIdleSleepTimer() {
  clearTimeout(mascotState.idleSleepTimer);
  if (mascotState.timeMode !== 'night' || mascotState.isSleeping) return;
  mascotState.idleSleepTimer = setTimeout(() => {
    const loginVisible = !document.getElementById('login-view')?.classList.contains('hidden');
    if (!loginVisible || mascotState.timeMode !== 'night' || mascotState.isShy) return;
    mascotState.isSleeping = true;
    setMascotMood('sleep');
    setElcoLyingPose(true, { instant: false });
    setMascotBubble('Hoam... bobo lagi', 'Panggil aja kalau mau masuk~');
  }, 22000);
}

// Animasi Halus: Selimut Tersibak -> Duduk Bangun -> Ngulet & Nguap -> Melek Siap Login
function wakeUpAndYawn({ reason = 'tap', onDone = null } = {}) {
  if (!mascotState.isSleeping || mascotState.isWaking) {
    if (typeof onDone === 'function') onDone();
    return;
  }

  clearWakeTimers();
  clearTimeout(mascotState.moodTimer);
  mascotState.isSleeping = false;
  mascotState.isWaking = true;

  const ch = document.getElementById('elco-character');
  const pose = document.getElementById('elco-pose');
  if (ch) ch.classList.remove('is-sleeping', 'is-bouncing', 'is-yawning');

  // Tahap 1: Selimut terlepas & tubuh duduk tegak lembut dengan mata setengah merem
  setElcoLyingPose(false, { instant: false });
  if (pose) pose.classList.add('is-waking-up');
  setMascotMood('drowsy');

  if (reason === 'antenna') {
    setMascotBubble('Zzzap! Kaget aku!', 'Hoaaam... baru tidur padahal~');
    spawnMascotSparks(['⚡', '✨'], 62);
  } else {
    setMascotBubble('Eh...? Udah jam segini?', 'Sebentar, bangun dulu...');
  }

  // Tahap 2: Setelah duduk tegak -> nguap lebar & angkat kedua tangan ngulet halus
  queueWakeTimer(() => {
    if (pose) pose.classList.remove('is-waking-up');
    if (ch) {
      ch.classList.remove('is-yawning');
      void ch.offsetWidth;
      ch.classList.add('is-yawning');
    }
    setMascotMood('yawn');
    if (reason === 'login') {
      setMascotBubble('Hoaaaam~!', 'Siap nemenin login malam!');
    } else if (reason === 'password') {
      setMascotBubble('Hoaaaam~!', 'Aku bangun kok, bentar ya...');
    } else {
      setMascotBubble('Hoaaaam~!', 'Enak banget nguletnya...');
    }
    spawnMascotSparks(['✨', '💤'], 86);
  }, 620);

  // Tahap 3: Selesai nguap -> melek segar & siap menemani
  queueWakeTimer(() => {
    if (ch) ch.classList.remove('is-yawning');
    mascotState.isWaking = false;
    if (typeof onDone === 'function') {
      onDone();
    } else if (mascotState.isShy) {
      const pwd = document.getElementById('login-password');
      setMascotMood(pwd && pwd.type === 'text' ? 'peek' : 'shy');
      setMascotBubble('Tenang, aku merem!', 'Kata sandi aman kok 🙈');
    } else {
      setMascotMood('happy');
      setMascotBubble('Udah melek nih!', 'Ayo masuk, aku temenin lembur!');
      mascotState.moodTimer = setTimeout(() => {
        if (!mascotState.isShy && !mascotState.isSleeping) setMascotMood('normal');
      }, 1600);
    }
    resetIdleSleepTimer();
  }, 2020);
}

function bounceElco() {
  const ch = document.getElementById('elco-character');
  if (!ch || mascotState.isWaking || mascotState.isSleeping) return;
  ch.classList.remove('is-bouncing');
  void ch.offsetWidth;
  ch.classList.add('is-bouncing');
  setTimeout(() => {
    ch.classList.remove('is-bouncing');
  }, 560);
}

function spawnMascotSparks(emojis = ['⚡', '✨', '★'], originY = 110) {
  const stage = document.getElementById('mascot-stage');
  if (!stage) return;
  emojis.forEach((em, idx) => {
    const sp = document.createElement('span');
    sp.className = 'elco-spark';
    sp.textContent = em;
    const angle = (-135 + idx * (90 / Math.max(1, emojis.length - 1))) * (Math.PI / 180);
    const dist = 48 + Math.random() * 28;
    sp.style.left = '164px';
    sp.style.top = `${originY}px`;
    sp.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
    sp.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist)}px`);
    stage.appendChild(sp);
    setTimeout(() => { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 760);
  });
}

function scheduleAutoBlink() {
  clearTimeout(mascotState.blinkTimer);
  const delay = 3200 + Math.random() * 2800;
  mascotState.blinkTimer = setTimeout(() => {
    const loginVisible = !document.getElementById('login-view')?.classList.contains('hidden');
    if (loginVisible && !mascotState.isSleeping && !mascotState.isWaking && !mascotState.isShy && mascotState.currentMood === 'normal') {
      setMascotMood('blink');
      setTimeout(() => {
        if (mascotState.currentMood === 'blink') setMascotMood('normal');
      }, 150);
    }
    scheduleAutoBlink();
  }, delay);
}

// Smooth Damped Eye Tracking (rAF Lerp)
function startEyeLerpLoop() {
  if (mascotState.eyeRafId) return;
  const pupilL = document.getElementById('elco-pupil-l');
  const pupilR = document.getElementById('elco-pupil-r');
  if (!pupilL || !pupilR) return;

  const step = () => {
    const dx = mascotState.eyeTargetX - mascotState.eyeCurrX;
    const dy = mascotState.eyeTargetY - mascotState.eyeCurrY;
    mascotState.eyeCurrX += dx * 0.14;
    mascotState.eyeCurrY += dy * 0.14;
    pupilL.setAttribute('cx', mascotState.eyeCurrX.toFixed(2));
    pupilL.setAttribute('cy', mascotState.eyeCurrY.toFixed(2));
    pupilR.setAttribute('cx', mascotState.eyeCurrX.toFixed(2));
    pupilR.setAttribute('cy', mascotState.eyeCurrY.toFixed(2));

    if (Math.abs(dx) > 0.02 || Math.abs(dy) > 0.02) {
      mascotState.eyeRafId = requestAnimationFrame(step);
    } else {
      mascotState.eyeRafId = null;
    }
  };
  mascotState.eyeRafId = requestAnimationFrame(step);
}

function reactMascotDemo(username) {
  const lines = {
    pemilik: ['Halo Pak Pemilik!', 'Dashboard siap dicek nih!'],
    inventaris: ['Siap cek stok!', 'Ada beberapa item menipis~'],
    kasir: ['Waktunya jualan!', 'Ayo layani pembeli hari ini!'],
    keuangan: ['Siap hitung kas!', 'Laporan & rekonsiliasi rapi!'],
    kasir_lama: ['Waduh, akun nonaktif!', 'Coba uji akses ditolak ya!']
  };
  const [t, s] = lines[username] || ['Halo, Pak!', 'Cari apa hari ini?'];

  if (mascotState.isSleeping) {
    wakeUpAndYawn({
      reason: 'demo',
      onDone: () => {
        setMascotBubble(t, s);
        setMascotMood(username === 'kasir_lama' ? 'wow' : 'happy');
        bounceElco();
        clearTimeout(mascotState.moodTimer);
        mascotState.moodTimer = setTimeout(() => {
          if (!mascotState.isShy && !mascotState.isSleeping) setMascotMood('normal');
        }, 1500);
      }
    });
    return;
  }

  setMascotBubble(t, s);
  setMascotMood(username === 'kasir_lama' ? 'wow' : 'happy');
  bounceElco();
  clearTimeout(mascotState.moodTimer);
  mascotState.moodTimer = setTimeout(() => {
    if (!mascotState.isShy && !mascotState.isSleeping) setMascotMood('normal');
  }, 1500);
  resetIdleSleepTimer();
}

function initInteractiveMascot() {
  if (mascotState.initialized) return;
  mascotState.initialized = true;

  const svg = document.getElementById('elco-svg');
  const headHit = document.getElementById('elco-head-hit');
  const nightcap = document.getElementById('elco-nightcap');
  const antennaHit = document.getElementById('elco-antenna-hit');
  const antennaTip = document.getElementById('elco-antenna-tip');
  const antennaGlow = document.getElementById('elco-antenna-glow');
  const userInput = document.getElementById('login-username');
  const pwdInput = document.getElementById('login-password');
  if (!svg) return;

  // Langsung sesuaikan otomatis dengan jam WIB saat ini (instan tanpa snap)
  applyMascotTimeMode(detectTimeModeByClock(), { speak: true, instant: true });
  scheduleAutoBlink();

  // Pantau jam otomatis setiap 30 detik & saat tab kembali aktif
  clearInterval(mascotState.clockCheckInterval);
  mascotState.clockCheckInterval = setInterval(syncMascotWithClock, 30000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncMascotWithClock();
  });
  window.addEventListener('focus', syncMascotWithClock);

  // Mata mengikuti kursor / sentuhan dengan interpolasi halus (lerp)
  const trackPointer = (clientX, clientY) => {
    if (mascotState.isShy || mascotState.isSleeping || mascotState.isWaking) return;
    const rect = svg.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.53;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(3.1, Math.hypot(dx, dy) / 72);
    mascotState.eyeTargetX = Math.cos(angle) * dist;
    mascotState.eyeTargetY = Math.sin(angle) * dist - 0.8;
    startEyeLerpLoop();
  };

  document.addEventListener('mousemove', (e) => {
    if (!document.getElementById('login-view').classList.contains('hidden')) {
      trackPointer(e.clientX, e.clientY);
    }
  });
  document.addEventListener('touchmove', (e) => {
    if (e.touches.length && !document.getElementById('login-view').classList.contains('hidden')) {
      trackPointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  // Sentil Antena Hijau
  if (antennaHit) {
    antennaHit.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mascotState.isSleeping) {
        wakeUpAndYawn({ reason: 'antenna' });
        return;
      }
      bounceElco();
      setMascotMood('wow');
      setMascotBubble('Zzzap! Sinyal full!', 'Koneksi Toko Berkah mantap ⚡');
      if (antennaTip) antennaTip.setAttribute('fill', '#C9B277');
      if (antennaGlow) antennaGlow.setAttribute('fill', '#C9B277');
      spawnMascotSparks(['⚡', '⚡', '✨'], 46);
      clearTimeout(mascotState.moodTimer);
      mascotState.moodTimer = setTimeout(() => {
        if (antennaTip) antennaTip.setAttribute('fill', '#2D6A4F');
        if (antennaGlow) antennaGlow.setAttribute('fill', '#52B788');
        if (!mascotState.isShy && !mascotState.isSleeping) setMascotMood('normal');
      }, 1400);
    });
  }

  // Klik / Elus Kupluk Tidur
  if (nightcap) {
    nightcap.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mascotState.isSleeping) {
        wakeUpAndYawn({ reason: 'tap' });
      } else {
        bounceElco();
        setMascotMood('happy');
        setMascotBubble('Hehe, lembut kan?', 'Kupluk bintang favoritku~');
        clearTimeout(mascotState.moodTimer);
        mascotState.moodTimer = setTimeout(() => {
          if (!mascotState.isShy && !mascotState.isSleeping) setMascotMood('normal');
        }, 1400);
        resetIdleSleepTimer();
      }
    });
  }

  // Elus Tutup Kepala Aluminium
  if (headHit) {
    headHit.addEventListener('mouseenter', () => {
      if (mascotState.isShy || mascotState.isWaking) return;
      if (mascotState.isSleeping) {
        setMascotBubble('Mmm... hangatnya', '5 menit lagi ya~');
        return;
      }
      setMascotMood('happy');
      setMascotBubble('Mmm, nyamannya~', 'Makasih udah dielus!');
    });
    headHit.addEventListener('mouseleave', () => {
      if (mascotState.isShy || mascotState.isWaking) return;
      if (mascotState.isSleeping) setMascotMood('sleep');
      else setMascotMood('normal');
    });
  }

  // Tap / Klik Badan (atau Bantal / Selimut) Si Elco
  svg.addEventListener('click', () => {
    if (mascotState.isSleeping) {
      wakeUpAndYawn({ reason: 'tap' });
      return;
    }
    if (mascotState.isWaking) return;

    mascotState.tapCount += 1;
    clearTimeout(mascotState.tapResetTimer);
    mascotState.tapResetTimer = setTimeout(() => { mascotState.tapCount = 0; }, 2200);

    bounceElco();
    if (mascotState.tapCount >= 4) {
      setMascotMood('laugh');
      setMascotBubble('Wkwk ampun, geli!', 'Udah yuk buruan login!');
      spawnMascotSparks(['✨', '😆', '⚡', '★'], 96);
      mascotState.tapCount = 0;
    } else {
      const pool = mascotState.timeMode === 'night' ? ELCO_CHATS_NIGHT_AWAKE : ELCO_CHATS_DAY;
      const [t, s] = pool[(mascotState.tapCount - 1) % pool.length];
      setMascotMood(mascotState.tapCount % 2 === 1 ? 'wow' : 'happy');
      setMascotBubble(t, s);
      spawnMascotSparks(['⚡', '✨', '★'], 102);
    }

    clearTimeout(mascotState.moodTimer);
    mascotState.moodTimer = setTimeout(() => {
      if (!mascotState.isShy && !mascotState.isSleeping) setMascotMood('normal');
    }, 1600);
    resetIdleSleepTimer();
  });

  // Fokus Username saat malam -> Bangun duduk & nguap!
  if (userInput) {
    userInput.addEventListener('focus', () => {
      if (mascotState.isSleeping) {
        wakeUpAndYawn({ reason: 'login' });
      } else {
        resetIdleSleepTimer();
      }
    });
  }

  // Fokus Kata Sandi -> Kalau masih tidur, bangun nguap dulu lalu tutup mata!
  if (pwdInput) {
    pwdInput.addEventListener('focus', () => {
      mascotState.isShy = true;
      clearTimeout(mascotState.idleSleepTimer);
      if (mascotState.isSleeping) {
        wakeUpAndYawn({ reason: 'password' });
        return;
      }
      if (pwdInput.type === 'password') {
        setMascotMood('shy');
        setMascotBubble('Tenang, aku merem!', 'Kata sandi aman kok 🙈');
      } else {
        setMascotMood('peek');
        setMascotBubble('Eh, ngintip dikit!', 'Jangan kasih lihat orang ya~');
      }
    });
    pwdInput.addEventListener('blur', () => {
      mascotState.isShy = false;
      if (mascotState.isSleeping || mascotState.isWaking) return;
      setMascotMood('normal');
      setMascotBubble(
        mascotState.timeMode === 'night' ? 'Udah selesai ketik?' : 'Halo, Pak!',
        mascotState.timeMode === 'night' ? 'Yuk klik Masuk sekarang~' : 'Cari apa hari ini?'
      );
      resetIdleSleepTimer();
    });
  }
}

// -----------------------------------------------------------------------
// 7. OTENTIKASI LOGIN & LOGOUT
// -----------------------------------------------------------------------
function togglePasswordVisibility() {
  const input = document.getElementById('login-password');
  const btn = document.getElementById('pwd-toggle-btn');
  if (!input || !btn) return;
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
  btn.innerHTML = isPassword
    ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18"/></svg>`
    : `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/><circle cx="12" cy="12" r="3"/></svg>`;
  if (mascotState.isShy && !mascotState.isSleeping && !mascotState.isWaking) {
    if (input.type === 'text') {
      setMascotMood('peek');
      setMascotBubble('Eh, ngintip dikit!', 'Jangan kasih lihat orang ya~');
    } else {
      setMascotMood('shy');
      setMascotBubble('Tenang, aku merem!', 'Kata sandi aman kok 🙈');
    }
  }
}

function positionDemoGlider(chipEl, animate = true) {
  const glider = document.getElementById('demo-chips-glider');
  if (!glider) return;
  if (!chipEl) {
    glider.style.opacity = '0';
    return;
  }
  if (!animate) glider.classList.add('no-anim');
  glider.style.width = `${chipEl.offsetWidth}px`;
  glider.style.height = `${chipEl.offsetHeight}px`;
  glider.style.transform = `translate3d(${chipEl.offsetLeft}px, ${chipEl.offsetTop}px, 0)`;
  glider.style.opacity = '1';
  if (!animate) {
    glider.offsetHeight; // force reflow
    glider.classList.remove('no-anim');
  }
}

function fillDemo(username, password, chipEl) {
  const uEl = document.getElementById('login-username');
  const pEl = document.getElementById('login-password');
  if (uEl) {
    uEl.value = username;
    uEl.classList.remove('is-filled-flash');
    void uEl.offsetWidth;
    uEl.classList.add('is-filled-flash');
  }
  if (pEl) {
    pEl.value = password;
    pEl.classList.remove('is-filled-flash');
    void pEl.offsetWidth;
    pEl.classList.add('is-filled-flash');
  }
  document.getElementById('login-error').classList.add('hidden');
  document.querySelectorAll('.demo-chip').forEach(el => {
    el.classList.remove('is-active', 'is-popping');
  });
  if (chipEl) {
    chipEl.classList.add('is-active', 'is-popping');
    positionDemoGlider(chipEl, true);
  } else {
    positionDemoGlider(null, true);
  }
  reactMascotDemo(username);
}

async function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const errBox = document.getElementById('login-error');

  if (!username || !password) {
    errBox.textContent = !username && !password
      ? 'Username dan kata sandi wajib diisi.'
      : (!username ? 'Username wajib diisi.' : 'Kata sandi wajib diisi.');
    errBox.classList.remove('hidden');
    showToast('Lengkapi username dan kata sandi terlebih dahulu.', 'warning');
    return;
  }

  let found = null;
  if (API_MODE) {
    try {
      found = await apiRequest('/api/login', 'POST', { username, password });
      await refreshFromBackend();
    } catch (err) {
      errBox.textContent = err.message;
      errBox.classList.remove('hidden');
      showToast(err.message, 'error');
      return;
    }
  } else {
    found = DB.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (!found) {
      errBox.textContent = 'Username atau kata sandi tidak sesuai.';
      errBox.classList.remove('hidden');
      showToast('Login gagal: kredensial tidak valid.', 'error');
      return;
    }
    if (!found.active) {
      errBox.textContent = `Akses ditolak. Akun "${found.username}" berstatus Nonaktif.`;
      errBox.classList.remove('hidden');
      showToast('Akun sedang dinonaktifkan oleh Pemilik.', 'warning');
      return;
    }
    addAuditLog('Otentikasi', 'Login Berhasil', `${found.name} masuk ke sistem.`);
  }

  errBox.classList.add('hidden');
  const submitBtn = event.target.querySelector('button[type="submit"]');

  const finishLoginTransition = () => {
    if (submitBtn) submitBtn.disabled = false;
    currentUser = found;
    try { sessionStorage.setItem(SESSION_KEY, found.id); } catch (e) {}
    activePage = ROLE_META[found.role].defaultPage;
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('app-view').classList.remove('hidden');
    renderApp();
    showToast(`Selamat datang, ${found.name}!`, 'success');
  };

  // Kalau Si Elco masih tidur saat user klik Masuk, bangunkan dulu sambil nguap!
  if (mascotState.isSleeping || mascotState.isWaking) {
    if (submitBtn) submitBtn.disabled = true;
    wakeUpAndYawn({ reason: 'login', onDone: finishLoginTransition });
  } else {
    finishLoginTransition();
  }
}

function handleLogout() {
  closeAvatarMenu(true);
  closeAllCustomSelects(true);
  closeAnimatedPopover(document.getElementById('pos-cust-popover'), true);
  if (currentUser && !API_MODE) {
    addAuditLog('Otentikasi', 'Logout', `${currentUser.name} keluar dari sistem.`);
  }
  currentUser = null;
  lastRenderedPage = null;
  posCart = [];
  poDraftItems = [];
  ['top-nav-desktop', 'top-nav-mobile'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.dataset.role = ''; el.innerHTML = ''; }
  });
  try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  document.getElementById('app-view').classList.add('hidden');
  document.getElementById('login-view').classList.remove('hidden');
  requestAnimationFrame(() => positionDemoGlider(document.querySelector('#demo-chips .demo-chip.is-active'), false));
  document.getElementById('login-password').value = '';

  const modeNow = detectTimeModeByClock();
  applyMascotTimeMode(modeNow, { speak: false });
  if (modeNow === 'night') {
    setMascotBubble('Selamat tidur~', 'Sampai ketemu besok ya!');
  } else {
    setMascotBubble('Sampai jumpa!', 'Jangan lupa istirahat ya~');
  }
  showToast('Anda telah keluar dari sistem.', 'info');
}

function navigateTo(pageId) {
  if (!currentUser) return;
  const meta = ROLE_META[currentUser.role];
  const allowed = meta.menus.map(m => m.id);
  if (meta.canOpenPOS) allowed.push('pos');
  if (currentUser.role === 'inventaris' || currentUser.role === 'pemilik') {
    if (!allowed.includes('minstock')) allowed.push('minstock');
  }
  if (!allowed.includes(pageId)) {
    showToast('Anda tidak memiliki hak akses ke halaman tersebut.', 'warning');
    return;
  }
  // Kalau klik tab yang sedang aktif, cukup kasih efek membal lembut
  if (pageId === activePage) {
    ['top-nav-desktop', 'top-nav-mobile'].forEach(id => {
      const navEl = document.getElementById(id);
      const glider = navEl ? navEl.querySelector('.nav-glass-glider') : null;
      if (glider && navEl.offsetParent !== null) triggerGliderPulse(navEl, glider);
    });
    return;
  }
  activePage = pageId;
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// -----------------------------------------------------------------------
// ANIMASI SLIDING GLASS GLIDER UNTUK NAVIGASI ATAS
// -----------------------------------------------------------------------
function triggerGliderPulse(navEl, glider) {
  if (!glider) return;
  clearTimeout(navEl._pulseTimer);
  glider.classList.remove('is-pulsing');
  void glider.offsetWidth;
  glider.classList.add('is-pulsing');
  navEl._pulseTimer = setTimeout(() => glider.classList.remove('is-pulsing'), 520);
}

function positionNavGlider(navEl, pageId, animate = true) {
  if (!navEl) return;
  const glider = navEl.querySelector('.nav-glass-glider');
  if (!glider) return;
  const activeBtn = navEl.querySelector(`.top-nav-pill[data-page="${pageId}"]`);

  if (!activeBtn) {
    glider.dataset.hidden = '1';
    glider.style.opacity = '0';
    return;
  }

  if (navEl.offsetParent === null || activeBtn.offsetWidth === 0) return;

  const x = activeBtn.offsetLeft;
  const y = activeBtn.offsetTop;
  const w = activeBtn.offsetWidth;
  const h = activeBtn.offsetHeight;
  const wasHidden = glider.dataset.hidden === '1';

  if (!animate || wasHidden) {
    glider.classList.add('no-anim');
    glider.style.top = `${y}px`;
    glider.style.height = `${h}px`;
    glider.style.width = `${w}px`;
    glider.style.transform = `translate3d(${x}px, 0, 0)`;
    void glider.offsetWidth;
    glider.classList.remove('no-anim');
    glider.dataset.hidden = '0';
    glider.style.opacity = '1';
    if (animate && wasHidden) triggerGliderPulse(navEl, glider);
  } else {
    glider.dataset.hidden = '0';
    glider.style.opacity = '1';
    glider.style.top = `${y}px`;
    glider.style.height = `${h}px`;
    glider.style.width = `${w}px`;
    glider.style.transform = `translate3d(${x}px, 0, 0)`;
    triggerGliderPulse(navEl, glider);
  }

  // Auto-center tab aktif di layar HP saat horizontal scroll
  if (navEl.scrollWidth > navEl.clientWidth) {
    const targetScroll = x - (navEl.clientWidth / 2) + (w / 2);
    navEl.scrollTo({ left: Math.max(0, targetScroll), behavior: animate ? 'smooth' : 'auto' });
  }
}

function repositionAllNavGliders() {
  if (!currentUser) return;
  ['top-nav-desktop', 'top-nav-mobile'].forEach(id => {
    positionNavGlider(document.getElementById(id), activePage, false);
  });
}

function syncTopNav(navEl, roleInfo, shouldAnimate) {
  if (!navEl) return;
  const needsBuild = navEl.dataset.role !== currentUser.role || !navEl.querySelector('.nav-glass-glider');
  if (needsBuild) {
    navEl.dataset.role = currentUser.role;
    navEl.innerHTML =
      `<span class="nav-glass-glider" data-hidden="1" aria-hidden="true"><span class="nav-glass-glider-inner"></span></span>` +
      roleInfo.menus.map(m => `
        <button type="button" data-page="${m.id}" onclick="navigateTo('${m.id}')" class="top-nav-pill ${activePage === m.id ? 'active' : ''}">
          ${escapeHTML(m.label)}
        </button>
      `).join('');
    requestAnimationFrame(() => positionNavGlider(navEl, activePage, false));
  } else {
    navEl.querySelectorAll('.top-nav-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.page === activePage);
    });
    positionNavGlider(navEl, activePage, shouldAnimate);
  }
}

// -----------------------------------------------------------------------
// 8. RENDER UTAMA WORKSPACE & TOP NAVIGATION
// -----------------------------------------------------------------------
function renderApp() {
  if (!currentUser) return;
  closeAllCustomSelects();

  const roleInfo = ROLE_META[currentUser.role];
  const avatarIconEl = document.getElementById('user-avatar-icon');
  if (avatarIconEl) avatarIconEl.innerHTML = getPersonAvatarSVG('w-5 h-5');
  const dropdownAvatarEl = document.getElementById('dropdown-avatar-icon');
  if (dropdownAvatarEl) dropdownAvatarEl.innerHTML = getPersonAvatarSVG('w-[18px] h-[18px]');
  document.getElementById('user-fullname').textContent = currentUser.name;
  document.getElementById('user-role-label').textContent = roleInfo.label;

  const modePill = document.getElementById('app-mode-pill');
  if (modePill) {
    modePill.textContent = API_MODE ? 'MySQL' : 'Demo';
    modePill.className = API_MODE
      ? 'px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#DFF0E6] text-[#1E543C]'
      : 'px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E8E4DA] text-[#524938] dark:bg-white/10 dark:text-[#DDD4C0]';
  }

  const now = new Date();
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  document.getElementById('topbar-date').textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

  // Tampilkan tombol + Transaksi Baru jika diizinkan & tidak sedang di halaman kasir
  const newTrxBtn = document.getElementById('topbar-new-trx-btn');
  if (newTrxBtn) {
    newTrxBtn.classList.toggle('sm:inline-flex', roleInfo.canOpenPOS && activePage !== 'pos');
    if (!roleInfo.canOpenPOS || activePage === 'pos') newTrxBtn.classList.add('hidden');
  }

  const desktopNav = document.getElementById('top-nav-desktop');
  const mobileNav = document.getElementById('top-nav-mobile');
  const pageChanged = lastRenderedPage !== activePage;
  let enterAnimClass = '';
  if (pageChanged) {
    const prevIdx = roleInfo.menus.findIndex(m => m.id === lastRenderedPage);
    const nextIdx = roleInfo.menus.findIndex(m => m.id === activePage);
    if (prevIdx >= 0 && nextIdx >= 0 && prevIdx !== nextIdx) {
      enterAnimClass = nextIdx > prevIdx ? 'page-enter-right' : 'page-enter-left';
    } else {
      enterAnimClass = 'page-enter';
    }
  }
  syncTopNav(desktopNav, roleInfo, pageChanged && lastRenderedPage !== null);
  syncTopNav(mobileNav, roleInfo, pageChanged && lastRenderedPage !== null);
  lastRenderedPage = activePage;

  const main = document.getElementById('main-content');
  let html = '';
  if (activePage === 'dashboard') html = renderDashboardHTML();
  else if (activePage === 'pos') html = renderPOSHTML();
  else if (activePage === 'users') html = renderUsersHTML();
  else if (activePage === 'items') html = renderItemsHTML();
  else if (activePage === 'suppliers') html = renderSuppliersHTML();
  else if (activePage === 'minstock') html = renderMinStockHTML();
  else if (activePage === 'po') html = renderPOHTML();
  else if (activePage === 'receiving') html = renderReceivingHTML();
  else if (activePage === 'sales-history') html = renderSalesHistoryHTML();
  else if (activePage === 'reports') html = renderReportsHTML();
  else if (activePage === 'audit') html = renderAuditHTML();
  else if (activePage === 'reconciliation') html = renderReconciliationHTML();

  main.innerHTML = enterAnimClass ? `<div class="${enterAnimClass}">${html}</div>` : `<div>${html}</div>`;
  enhanceCustomSelects(main);
  if (activePage === 'pos') {
    requestAnimationFrame(() => syncPOSGliders(false));
  }
}

// -----------------------------------------------------------------------
// 9. DASHBOARD RINGKASAN (GAYA RETAILIQ × LIQUID GLASS)
// -----------------------------------------------------------------------
function renderDashboardHTML() {
  const today = getTodayISO();
  const yesterday = getOffsetDateISO(1);
  const todaySales = DB.sales.filter(s => s.date === today);
  const yestSales = DB.sales.filter(s => s.date === yesterday);

  const revToday = todaySales.reduce((a, s) => a + s.total, 0);
  const revYest = yestSales.reduce((a, s) => a + s.total, 0);
  const costToday = todaySales.reduce((a, s) => a + s.totalCost, 0);
  const profitToday = revToday - costToday;
  const marginPct = revToday > 0 ? Math.round((profitToday / revToday) * 100) : 0;

  const deltaPct = revYest > 0 ? Math.round(((revToday - revYest) / revYest) * 100) : (revToday > 0 ? 100 : 0);
  const deltaUp = deltaPct >= 0;

  const activeItems = DB.items.filter(i => i.active);
  const assetVal = activeItems.reduce((a, i) => a + i.stock * i.buyPrice, 0);
  const lowItems = getLowStockItems();
  const outCount = lowItems.filter(i => i.stock <= 0).length;
  const thinCount = lowItems.length - outCount;

  // Grafik 7 Hari
  const days7 = [];
  for (let k = 6; k >= 0; k--) {
    const iso = getOffsetDateISO(k);
    const total = DB.sales.filter(s => s.date === iso).reduce((a, s) => a + s.total, 0);
    days7.push({ iso, label: k === 0 ? 'Hari ini' : formatDayMonth(iso), isToday: k === 0, total });
  }
  const maxDay = Math.max(...days7.map(d => d.total), 100000);
  const total7Days = days7.reduce((a, d) => a + d.total, 0);

  const barsHTML = days7.map((d, idx) => {
    const pct = d.total > 0 ? Math.max(16, Math.round((d.total / maxDay) * 100)) : 4;
    const shortVal = d.total > 0 ? `${Math.round(d.total / 1000)}rb` : '—';
    const isZero = d.total === 0;
    const barCls = isZero
      ? 'bg-black/[0.08] dark:bg-white/[0.12] rounded-full'
      : d.isToday
        ? 'bg-[#2D6A4F] dark:bg-[#3B8B66] rounded-t-2xl rounded-b-lg shadow-[0_8px_20px_-8px_rgba(45,106,79,0.55)]'
        : 'hatch-purple rounded-t-2xl rounded-b-lg';
    return `
      <div class="chart-col relative flex-1 flex flex-col items-center h-full justify-end">
        <div class="chart-tooltip absolute -top-8 left-1/2 z-20 px-2.5 py-1 rounded-full bg-[#141615] text-white text-[11px] font-semibold whitespace-nowrap shadow-lg tabular-nums">
          ${d.label}: ${formatRp(d.total)}
        </div>
        <div class="text-[11.5px] mb-1.5 tabular-nums ${d.isToday ? 'font-bold' : 'text-[#5F6560] dark:text-[#9FA8A2]'}">${shortVal}</div>
        <div class="w-full max-w-[82px] flex-1 flex items-end">
          <div class="chart-bar-fill w-full ${barCls}" style="height:${pct}%; animation-delay:${idx * 55}ms;"></div>
        </div>
        <div class="mt-3 text-[11.5px] whitespace-nowrap ${d.isToday ? 'font-bold' : 'text-[#5F6560] dark:text-[#9FA8A2]'}">${d.label}</div>
      </div>
    `;
  }).join('');

  // 5 Transaksi Terbaru
  const latest5 = DB.sales.slice().reverse().slice(0, 5);
  const latest5Total = latest5.reduce((a, s) => a + s.total, 0);

  // Widget: Pelanggan Teratas
  const custMap = new Map();
  latest5.forEach(s => {
    custMap.set(s.customer, (custMap.get(s.customer) || 0) + s.total);
  });
  const topCustomers = Array.from(custMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const topCustHTML = topCustomers.map(([name, amt]) => {
    const pct = latest5Total > 0 ? Math.round((amt / latest5Total) * 100) : 0;
    return `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-[13px] gap-2">
          <span class="font-medium truncate">${escapeHTML(name)}</span>
          <span class="font-bold tabular-nums">${pct}%</span>
        </div>
        <div class="w-full h-2.5 rounded-full bg-black/[0.06] dark:bg-white/[0.10] overflow-hidden">
          <div class="h-full rounded-full bg-[#141615] dark:bg-[#E8ECE9]" style="width:${Math.max(4, pct)}%"></div>
        </div>
      </div>
    `;
  }).join('');

  // Widget: Metode Pembayaran (Waffle Chart 10x10, dijamin tepat 100 kotak)
  const qrisSum = latest5.filter(s => s.paymentMethod === 'QRIS').reduce((a, s) => a + s.total, 0);
  const tunaiSum = latest5.filter(s => s.paymentMethod === 'Tunai').reduce((a, s) => a + s.total, 0);
  const tfSum = latest5.filter(s => s.paymentMethod === 'Transfer Bank').reduce((a, s) => a + s.total, 0);

  let pQris = 0, pTunai = 0, pTf = 0;
  if (latest5Total > 0) {
    pQris = Math.round((qrisSum / latest5Total) * 100);
    pTunai = Math.round((tunaiSum / latest5Total) * 100);
    pTf = 100 - pQris - pTunai;
    if (pTf < 0) { pTunai += pTf; pTf = 0; }
  }

  const waffleCells = [];
  if (latest5Total === 0) {
    for (let i = 0; i < 100; i++) waffleCells.push(`<div class="waffle-cell waffle-empty"></div>`);
  } else {
    for (let i = 0; i < pQris; i++) waffleCells.push(`<div class="waffle-cell waffle-qris" title="QRIS ${pQris}%"></div>`);
    for (let i = 0; i < pTunai; i++) waffleCells.push(`<div class="waffle-cell waffle-tunai" title="Tunai ${pTunai}%"></div>`);
    for (let i = 0; i < pTf; i++) waffleCells.push(`<div class="waffle-cell waffle-transfer" title="Transfer Bank ${pTf}%"></div>`);
  }

  // Heatmap Total Pendapatan per Kategori (7 Hari Terakhir)
  const itemCatMap = {};
  DB.items.forEach(it => {
    itemCatMap[it.id] = it.category;
    itemCatMap[it.code] = it.category;
  });
  const dayNamesShort = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const hmDays = days7.map(d => {
    const dt = new Date(d.iso + 'T00:00:00');
    return {
      iso: d.iso,
      dayShort: dayNamesShort[dt.getDay()],
      dateLabel: d.isToday ? 'Hari ini' : formatDayMonth(d.iso),
      isToday: d.isToday
    };
  });
  const catDayTotals = {};
  const catWeekTotals = {};
  const hmIsoSet = new Set(hmDays.map(d => d.iso));
  DB.sales.forEach(s => {
    if (!hmIsoSet.has(s.date)) return;
    (s.items || []).forEach(it => {
      const cat = itemCatMap[it.itemId] || itemCatMap[it.code] || 'Lainnya';
      const val = Number(it.qty || 0) * Number(it.sellPrice || 0);
      if (!catDayTotals[cat]) catDayTotals[cat] = {};
      catDayTotals[cat][s.date] = (catDayTotals[cat][s.date] || 0) + val;
      catWeekTotals[cat] = (catWeekTotals[cat] || 0) + val;
    });
  });
  const allCatsOrdered = Array.from(new Set([
    ...Object.keys(catWeekTotals).sort((a, b) => (catWeekTotals[b] || 0) - (catWeekTotals[a] || 0)),
    ...DB.items.filter(i => i.active).map(i => i.category)
  ]));
  const topHmCats = allCatsOrdered.slice(0, 4);
  const getHmLevel = (val) => {
    if (!val || val <= 0) return 0;
    if (val < 50000) return 1;
    if (val < 100000) return 2;
    return 3;
  };
  const heatmapRowsHTML = topHmCats.map(cat => {
    const cells = hmDays.map(d => {
      const val = (catDayTotals[cat] && catDayTotals[cat][d.iso]) || 0;
      const lvl = getHmLevel(val);
      return `
        <div class="rev-hm-cell rev-hm-lvl-${lvl}">
          <div class="rev-hm-tip tabular-nums">${escapeHTML(cat)} · ${d.dayShort} (${d.dateLabel}): ${formatRp(val)}</div>
        </div>
      `;
    }).join('');
    return `
      <div class="text-[12.5px] font-medium text-[#4A504C] dark:text-[#C8D0CA] truncate pr-2" title="${escapeHTML(cat)}">${escapeHTML(cat)}</div>
      ${cells}
    `;
  }).join('');
  const heatmapDayHeadersHTML = hmDays.map(d => `
    <div class="text-center text-[11.5px] pt-1 ${d.isToday ? 'font-bold text-[#2D6A4F] dark:text-[#74C69D]' : 'text-[#5F6560] dark:text-[#9FA8A2]'}">${d.dayShort}</div>
  `).join('');

  const recentRowsHTML = latest5.map(s => `
    <tr class="cursor-pointer" onclick="showReceiptModal('${s.id}')">
      <td class="font-semibold tabular-nums whitespace-nowrap">${escapeHTML(s.id)}</td>
      <td class="truncate max-w-[180px]">${escapeHTML(s.customer)}</td>
      <td>${getMethodPillHTML(s.paymentMethod)}</td>
      <td class="text-[#5F6560] dark:text-[#9FA8A2] tabular-nums whitespace-nowrap">${formatDayMonth(s.date)}</td>
      <td class="text-right font-bold tabular-nums whitespace-nowrap">${formatRp(s.total)}</td>
    </tr>
  `).join('');

  if (currentUser && currentUser.role === 'inventaris') {
    const activeSuppliers = DB.suppliers.filter(s => s.active);
    const pendingPOs = DB.purchaseOrders.filter(p => p.status !== 'Diterima');
    const lowRowsHTML = lowItems.slice(0, 8).map(it => `
      <tr>
        <td>
          <div class="font-semibold leading-snug">${escapeHTML(it.name)}</div>
          <div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2] tabular-nums mt-0.5">${escapeHTML(it.code)}</div>
        </td>
        <td class="whitespace-nowrap"><span class="role-tag">${escapeHTML(it.category)}</span></td>
        <td class="text-right whitespace-nowrap tabular-nums">
          <span class="font-bold ${it.stock <= 0 ? 'text-[#C22B2B] dark:text-[#FCA5A5]' : 'text-[#B54708] dark:text-[#FDBA74]'}">${it.stock}</span>
          <span class="text-[12px] text-[#5F6560] dark:text-[#9FA8A2]">/ ${it.minStock}</span>
        </td>
        <td class="text-right whitespace-nowrap">${it.stock <= 0 ? '<span class="status-pill pill-red">Habis</span>' : '<span class="status-pill pill-cream">Menipis</span>'}</td>
      </tr>
    `).join('');
    const poRowsHTML = DB.purchaseOrders.slice().reverse().slice(0, 6).map(po => `
      <tr class="cursor-pointer" onclick="navigateTo('receiving')">
        <td>
          <div class="font-bold tabular-nums whitespace-nowrap leading-snug">${escapeHTML(po.id)}</div>
          <div class="text-[12px] text-[#5F6560] dark:text-[#9FA8A2] truncate max-w-[190px] sm:max-w-[210px] mt-0.5" title="${escapeHTML(po.supplierName)}">${escapeHTML(po.supplierName)}</div>
        </td>
        <td class="whitespace-nowrap">
          <div class="tabular-nums text-[12.5px] font-medium leading-snug">${formatShortDate(po.date)}</div>
          <div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2] tabular-nums mt-0.5">${po.items.length} item</div>
        </td>
        <td class="text-right whitespace-nowrap">${po.status === 'Diterima' ? '<span class="status-pill pill-green">Diterima</span>' : (po.status === 'Komplain' ? '<span class="status-pill pill-red">Komplain</span>' : '<span class="status-pill pill-purple">Dikirim</span>')}</td>
      </tr>
    `).join('');
    return `
      <div class="space-y-4 sm:space-y-5">
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <button type="button" onclick="navigateTo('items')" class="kpi-card riq-card-dark p-5 text-left cursor-pointer" style="animation-delay:0ms">
            <div class="text-[12.5px] font-medium text-white/75">Total SKU aktif</div>
            <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight">${activeItems.length} item</div>
            <div class="mt-2 text-[12px] font-medium text-[#74C69D] tabular-nums">Total ${activeItems.reduce((a, b) => a + b.stock, 0)} unit tersedia</div>
          </button>
          <button type="button" onclick="navigateTo('minstock')" class="kpi-card riq-card-cream p-5 text-left cursor-pointer" style="animation-delay:60ms">
            <div class="text-[12.5px] font-medium opacity-80">Perlu restock</div>
            <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight">${lowItems.length} item</div>
            <div class="mt-2 text-[12px] font-medium opacity-80 tabular-nums">${outCount} habis · ${thinCount} menipis</div>
          </button>
          <button type="button" onclick="navigateTo('receiving')" class="kpi-card riq-card p-5 text-left cursor-pointer" style="animation-delay:120ms">
            <div class="text-[12.5px] font-medium text-[#5F6560] dark:text-[#9FA8A2]">PO menunggu verifikasi</div>
            <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight text-[#2D6A4F] dark:text-[#74C69D]">${pendingPOs.length} PO</div>
            <div class="mt-2 text-[12px] text-[#5F6560] dark:text-[#9FA8A2] tabular-nums">Dari total ${DB.purchaseOrders.length} PO tercatat</div>
          </button>
          <button type="button" onclick="navigateTo('suppliers')" class="kpi-card riq-card p-5 text-left cursor-pointer" style="animation-delay:180ms">
            <div class="text-[12.5px] font-medium text-[#5F6560] dark:text-[#9FA8A2]">Supplier aktif</div>
            <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight">${activeSuppliers.length} mitra</div>
            <div class="mt-2 text-[12px] text-[#5F6560] dark:text-[#9FA8A2]">Siap untuk pengadaan barang</div>
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          <section class="lg:col-span-7 riq-card overflow-hidden">
            <div class="px-6 pt-6 pb-4 flex items-center justify-between gap-3">
              <div>
                <h2 class="text-[17px] font-bold tracking-tight">Peringatan stok minimum</h2>
                <p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">Barang dengan stok di bawah atau sama dengan ambang batas</p>
              </div>
              <button type="button" onclick="navigateTo('po')" class="tbl-btn tbl-btn-primary">Buat PO</button>
            </div>
            <div class="overflow-x-auto px-2 pb-3">
              <table class="erp-table">
                <thead><tr><th>Barang</th><th>Kategori</th><th class="text-right">Stok / Min.</th><th class="text-right">Status</th></tr></thead>
                <tbody>${lowRowsHTML || '<tr><td colspan="4" class="text-center py-8 text-[#5F6560]">Semua stok dalam kondisi aman.</td></tr>'}</tbody>
              </table>
            </div>
          </section>

          <section class="lg:col-span-5 riq-card overflow-hidden">
            <div class="px-6 pt-6 pb-4 flex items-center justify-between gap-3">
              <div>
                <h2 class="text-[17px] font-bold tracking-tight">Purchase Order terbaru</h2>
                <p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">Pantau pengiriman & verifikasi fisik</p>
              </div>
              <button type="button" onclick="navigateTo('receiving')" class="tbl-btn tbl-btn-primary">Verifikasi</button>
            </div>
            <div class="overflow-x-auto px-2 pb-3">
              <table class="erp-table">
                <thead><tr><th>Purchase Order</th><th>Tanggal</th><th class="text-right">Status</th></tr></thead>
                <tbody>${poRowsHTML || '<tr><td colspan="3" class="text-center py-8 text-[#5F6560]">Belum ada Purchase Order.</td></tr>'}</tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  return `
    <div class="space-y-4 sm:space-y-5">
      <!-- Baris 4 Kartu KPI -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div class="kpi-card riq-card-dark p-5" style="animation-delay:0ms">
          <div class="text-[12.5px] font-medium text-white/75">Penjualan hari ini</div>
          <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight">${formatRp(revToday)}</div>
          <div class="mt-2 text-[12px] font-medium text-[#74C69D] tabular-nums">
            ${deltaUp ? '▲' : '▼'} ${Math.abs(deltaPct)}% dari kemarin · ${todaySales.length} transaksi
          </div>
        </div>

        <div class="kpi-card riq-card p-5" style="animation-delay:60ms">
          <div class="text-[12.5px] font-medium text-[#5F6560] dark:text-[#9FA8A2]">Estimasi laba kotor</div>
          <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight text-[#2D6A4F] dark:text-[#74C69D]">${formatRp(profitToday)}</div>
          <div class="mt-2 text-[12px] text-[#5F6560] dark:text-[#9FA8A2] tabular-nums">Margin ±${marginPct}% · HPP ${formatRp(costToday)}</div>
        </div>

        <div class="kpi-card riq-card p-5" style="animation-delay:120ms">
          <div class="text-[12.5px] font-medium text-[#5F6560] dark:text-[#9FA8A2]">Nilai aset persediaan</div>
          <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight">${formatRp(assetVal)}</div>
          <div class="mt-2 text-[12px] text-[#5F6560] dark:text-[#9FA8A2] tabular-nums">${activeItems.length} SKU aktif tersedia</div>
        </div>

        <button type="button" onclick="handleStockCardClick()" class="kpi-card riq-card-cream p-5 text-left cursor-pointer" style="animation-delay:180ms">
          <div class="text-[12.5px] font-medium opacity-80">Perlu restock</div>
          <div class="mt-2 text-[28px] font-extrabold tracking-tight tabular-nums leading-tight">${lowItems.length} item</div>
          <div class="mt-2 text-[12px] font-medium opacity-80 tabular-nums">${outCount} habis · ${thinCount} menipis</div>
        </button>
      </div>

      <!-- Baris Tengah: Grafik 7 Hari + Pelanggan Teratas -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        <section class="lg:col-span-8 riq-card p-6">
          <div class="flex flex-wrap items-start justify-between gap-3 mb-6">
            <div>
              <h2 class="text-[17px] font-bold tracking-tight">Penjualan 7 hari terakhir</h2>
              <p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">Akumulasi nominal transaksi harian dari kasir</p>
            </div>
            <div class="text-right">
              <div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2]">Total 7 hari</div>
              <div class="text-[17px] font-extrabold tabular-nums">${formatRp(total7Days)}</div>
            </div>
          </div>
          <div class="h-[240px] flex items-end gap-2.5 sm:gap-4 pt-6">
            ${barsHTML}
          </div>
        </section>

        <section class="lg:col-span-4 riq-card p-6 flex flex-col">
          <h2 class="text-[17px] font-bold tracking-tight">Pelanggan teratas</h2>
          <p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5 mb-5 tabular-nums">Dari ${latest5.length} transaksi terbaru (${formatRp(latest5Total)})</p>
          <div class="space-y-4 flex-1 flex flex-col justify-center">
            ${topCustHTML || '<p class="text-xs text-[#5F6560] text-center py-6">Belum ada transaksi.</p>'}
          </div>
        </section>
      </div>

      <!-- Heatmap Total Pendapatan per Kategori (7 Hari) -->
      <section class="riq-card p-6">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <div class="text-[13px] font-semibold text-[#5F6560] dark:text-[#9FA8A2]">Total Pendapatan (7 Hari)</div>
            <div class="mt-1 text-[26px] font-extrabold tracking-tight tabular-nums leading-tight">${formatRp(total7Days)}</div>
          </div>
          <div class="flex flex-wrap items-center gap-3 text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2]">
            <span class="inline-flex items-center gap-1.5"><span>Rp 0</span><span class="rev-hm-swatch rev-hm-lvl-0"></span></span>
            <span class="inline-flex items-center gap-1.5"><span>&lt; 50rb</span><span class="rev-hm-swatch rev-hm-lvl-1"></span></span>
            <span class="inline-flex items-center gap-1.5"><span>50–100rb</span><span class="rev-hm-swatch rev-hm-lvl-2"></span></span>
            <span class="inline-flex items-center gap-1.5"><span>&gt; 100rb</span><span class="rev-hm-swatch rev-hm-lvl-3"></span></span>
          </div>
        </div>
        <div class="overflow-x-auto pb-1">
          <div class="rev-hm-grid min-w-[540px]">
            ${heatmapRowsHTML}
            <div></div>
            ${heatmapDayHeadersHTML}
          </div>
        </div>
      </section>

      <!-- Baris Bawah: Transaksi Terbaru + Waffle Chart Metode Pembayaran -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        <section class="lg:col-span-8 riq-card overflow-hidden">
          <div class="px-6 pt-6 pb-4 flex items-center justify-between gap-3">
            <h2 class="text-[17px] font-bold tracking-tight">Transaksi terbaru</h2>
            <span class="text-[12px] font-medium text-[#5F6560] dark:text-[#9FA8A2] tabular-nums">${DB.sales.length} total</span>
          </div>
          <div class="overflow-x-auto px-2 pb-3">
            <table class="erp-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Pelanggan</th>
                  <th>Metode</th>
                  <th>Tanggal</th>
                  <th class="text-right">Total</th>
                </tr>
              </thead>
              <tbody>${recentRowsHTML || '<tr><td colspan="5" class="text-center py-8 text-[#5F6560]">Belum ada transaksi.</td></tr>'}</tbody>
            </table>
          </div>
        </section>

        <section class="lg:col-span-4 riq-card p-6 flex flex-col justify-between">
          <div>
            <h2 class="text-[17px] font-bold tracking-tight">Metode pembayaran</h2>
            <p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5 mb-5">Dari ${latest5.length} transaksi terbaru · 1 kotak = 1%</p>
            <div class="waffle-grid">${waffleCells.join('')}</div>
          </div>
          <div class="mt-6 space-y-2.5 text-[12.5px]">
            <div class="flex items-center justify-between gap-2 pb-2 border-b border-black/[0.06] dark:border-white/[0.07]">
              <span class="flex items-center gap-2 font-medium"><span class="w-2.5 h-2.5 rounded-[3px] waffle-qris inline-block"></span>QRIS</span>
              <span class="flex items-center gap-3 tabular-nums"><span class="text-[#5F6560] dark:text-[#9FA8A2]">${formatRp(qrisSum)}</span><strong class="w-9 text-right">${pQris}%</strong></span>
            </div>
            <div class="flex items-center justify-between gap-2 pb-2 border-b border-black/[0.06] dark:border-white/[0.07]">
              <span class="flex items-center gap-2 font-medium"><span class="w-2.5 h-2.5 rounded-[3px] waffle-tunai inline-block"></span>Tunai</span>
              <span class="flex items-center gap-3 tabular-nums"><span class="text-[#5F6560] dark:text-[#9FA8A2]">${formatRp(tunaiSum)}</span><strong class="w-9 text-right">${pTunai}%</strong></span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="flex items-center gap-2 font-medium"><span class="w-2.5 h-2.5 rounded-[3px] waffle-transfer inline-block"></span>Transfer Bank</span>
              <span class="flex items-center gap-3 tabular-nums"><span class="text-[#5F6560] dark:text-[#9FA8A2]">${formatRp(tfSum)}</span><strong class="w-9 text-right">${pTf}%</strong></span>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

// -----------------------------------------------------------------------
// 10. HALAMAN KASIR (POS) — GRID 3 KOLOM GAYA RETAILIQ V2
// -----------------------------------------------------------------------
let posSearchTerm = '';
let posCategoryFilter = 'Semua';
let posCustomerName = 'Pelanggan Umum';
let posPaymentMethod = 'Tunai';
let posCashInput = '';

function getFilteredPOSItems() {
  const q = posSearchTerm.trim().toLowerCase();
  return DB.items.filter(i => {
    if (!i.active) return false;
    if (posCategoryFilter !== 'Semua' && i.category !== posCategoryFilter) return false;
    if (!q) return true;
    return i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
  });
}

function positionPosGlider(gliderId, chipEl, animate = true) {
  const glider = document.getElementById(gliderId);
  if (!glider) return;
  if (!chipEl) {
    glider.style.opacity = '0';
    return;
  }
  const x = chipEl.offsetLeft;
  const y = chipEl.offsetTop;
  const w = chipEl.offsetWidth;
  const h = chipEl.offsetHeight;
  if (!w || !h) return;
  if (!animate) glider.classList.add('no-anim');
  else glider.classList.remove('no-anim');
  glider.style.width = `${w}px`;
  glider.style.height = `${h}px`;
  glider.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  glider.style.opacity = '1';
  if (!animate) {
    void glider.offsetWidth;
    glider.classList.remove('no-anim');
  }
}

function scrollPOSCatBar(dir) {
  const bar = document.getElementById('pos-cat-bar');
  if (!bar) return;
  bar.scrollBy({ left: dir * Math.max(180, Math.round(bar.clientWidth * 0.55)), behavior: 'smooth' });
}

function updatePOSCatScrollHints() {
  const bar = document.getElementById('pos-cat-bar');
  const prev = document.getElementById('pos-cat-prev');
  const next = document.getElementById('pos-cat-next');
  if (!bar || !prev || !next) return;
  const maxScroll = bar.scrollWidth - bar.clientWidth;
  prev.classList.toggle('is-visible', maxScroll > 4 && bar.scrollLeft > 4);
  next.classList.toggle('is-visible', maxScroll > 4 && bar.scrollLeft < maxScroll - 4);
}

function syncPOSGliders(animate = false) {
  const activeCat = document.querySelector('#pos-cat-bar .pos-cat-chip.is-active');
  const activePay = document.querySelector('#pos-pay-bar .pos-pay-chip.is-active');
  if (activeCat) positionPosGlider('pos-cat-glider', activeCat, animate);
  if (activePay) positionPosGlider('pos-pay-glider', activePay, animate);
  updatePOSCatScrollHints();
}

function setPOSCategory(cat) {
  posCategoryFilter = cat;
  const bar = document.getElementById('pos-cat-bar');
  if (!bar) { renderApp(); return; }
  let activeBtn = null;
  bar.querySelectorAll('.pos-cat-chip').forEach(btn => {
    const isMatch = btn.dataset.cat === cat;
    btn.classList.remove('is-popping');
    btn.classList.toggle('is-active', isMatch);
    if (isMatch) {
      activeBtn = btn;
      void btn.offsetWidth;
      btn.classList.add('is-popping');
    }
  });
  if (activeBtn) {
    positionPosGlider('pos-cat-glider', activeBtn, true);
    activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
  }
  renderPOSCatalogOnly();
}

function setPOSPaymentMethod(method) {
  posPaymentMethod = method;
  const bar = document.getElementById('pos-pay-bar');
  if (!bar) { renderApp(); return; }
  let activeBtn = null;
  bar.querySelectorAll('.pos-pay-chip').forEach(btn => {
    const isMatch = btn.dataset.pay === method;
    btn.classList.remove('is-popping');
    btn.classList.toggle('is-active', isMatch);
    if (isMatch) {
      activeBtn = btn;
      void btn.offsetWidth;
      btn.classList.add('is-popping');
    }
  });
  if (activeBtn) positionPosGlider('pos-pay-glider', activeBtn, true);
  const cashWrap = document.getElementById('pos-cash-section');
  if (cashWrap) {
    cashWrap.classList.toggle('is-open', method === 'Tunai');
  }
}

function buildPOSGridMarkup(items) {
  if (!items.length) {
    return `<div class="riq-card p-10 text-center text-[13.5px] text-[#5F6560] dark:text-[#9FA8A2]">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</div>`;
  }
  const cards = items.map(i => {
    const out = i.stock <= 0;
    const inCart = posCart.find(c => c.itemId === i.id);
    const illusSVG = getProductIllustrationSVG(i.name, i.code, i.category);
    const stockBadge = out
      ? `<span class="status-pill pill-gray">Habis</span>`
      : i.stock <= i.minStock
        ? `<span class="status-pill pill-amber tabular-nums">Menipis · ${i.stock}</span>`
        : `<span class="status-pill pill-green tabular-nums">Stok ${i.stock}</span>`;

    return `
      <div class="pos-card ${inCart ? 'is-in-cart' : ''} ${out ? 'is-out' : ''} flex flex-col justify-between">
        <div>
          <div class="${out ? 'hatch-gray opacity-70' : 'hatch-purple'} h-[96px] rounded-2xl flex items-center justify-center select-none overflow-hidden">
            ${illusSVG}
          </div>
          <div class="mt-3 px-1">
            <div class="text-[13.5px] font-bold leading-snug line-clamp-2 min-h-[20px]">${escapeHTML(i.name)}</div>
            <div class="mt-2.5 flex flex-wrap items-center gap-1.5">
              ${stockBadge}
              ${inCart ? `<span class="status-pill bg-[#2D6A4F] text-white tabular-nums">${inCart.qty} di keranjang</span>` : ''}
            </div>
          </div>
        </div>
        <div class="mt-4 px-1 flex items-center justify-between gap-2">
          <div class="text-[15.5px] font-extrabold tabular-nums">${formatRp(i.sellPrice)}</div>
          <button type="button" ${out ? 'disabled' : `onclick="addToPOSCart('${i.id}')"`}
            class="w-9 h-9 rounded-xl flex items-center justify-center text-[18px] font-bold transition-transform active:scale-95 ${out ? 'bg-black/15 text-black/40 cursor-not-allowed dark:bg-white/10 dark:text-white/30' : 'btn-obsidian !rounded-xl'}"
            aria-label="Tambah ${escapeHTML(i.name)}">+</button>
        </div>
      </div>
    `;
  }).join('');

  return `<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">${cards}</div>`;
}

function renderPOSHTML() {
  const categories = ['Semua', ...Array.from(new Set(DB.items.filter(i => i.active).map(i => i.category)))];
  const filteredItems = getFilteredPOSItems();
  const cartTotal = posCart.reduce((s, c) => s + c.qty * c.sellPrice, 0);
  const totalItemCount = posCart.reduce((s, c) => s + c.qty, 0);
  const paidVal = posPaymentMethod === 'Tunai' ? Number(posCashInput || 0) : cartTotal;
  const changeVal = paidVal - cartTotal;
  const nextTrxId = `TRX-${getTodayISO().replace(/-/g, '').slice(0, 6)}-${String(DB.sales.length + 1).padStart(3, '0')}`;

  const catPillsHTML = categories.map(cat => {
    const active = posCategoryFilter === cat;
    return `
      <button type="button" data-cat="${escapeHTML(cat)}" onclick="setPOSCategory(this.dataset.cat)"
        class="pos-cat-chip relative z-10 px-3.5 py-2 rounded-full text-[12px] font-semibold whitespace-nowrap cursor-pointer ${active ? 'is-active' : ''}">
        ${escapeHTML(cat)}
      </button>
    `;
  }).join('');

  const presetCustomers = Array.from(new Set([
    'Pelanggan Umum',
    'Teknisi AC Sejahtera',
    'Teknisi Audio Bulakamba',
    'Servis Elektronik Maju',
    ...DB.sales.map(s => s.customer)
  ])).slice(0, 8);

  const custOptions = presetCustomers.map(c => `
    <button type="button" onclick="selectPOSCustomer(this.dataset.name)" data-name="${escapeHTML(c)}"
      class="w-full text-left px-3 py-1.5 rounded-xl text-[12.5px] hover:bg-[#DFF0E6]/60 dark:hover:bg-white/10 transition-colors cursor-pointer ${posCustomerName === c ? 'font-bold text-[#2D6A4F] dark:text-[#74C69D]' : ''}">
      ${escapeHTML(c)}
    </button>
  `).join('');

  const cartRows = posCart.map((c, idx) => `
    <div class="py-3.5 border-b border-black/[0.06] dark:border-white/[0.08] last:border-none flex items-center justify-between gap-2.5">
      <div class="min-w-0 flex-1">
        <div class="text-[13px] font-bold truncate">${escapeHTML(c.name)}</div>
        <div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2] tabular-nums">${formatRp(c.sellPrice)} / pcs</div>
      </div>
      <div class="inline-flex items-center gap-1 p-1 rounded-xl glass-surface-soft flex-shrink-0">
        <button type="button" onclick="changePOSQty(${idx}, -1)" class="w-7 h-7 rounded-lg hover:bg-white/75 dark:hover:bg-white/15 font-bold text-sm cursor-pointer">−</button>
        <span class="w-6 text-center text-[12.5px] font-bold tabular-nums">${c.qty}</span>
        <button type="button" onclick="changePOSQty(${idx}, 1)" class="w-7 h-7 rounded-lg hover:bg-white/75 dark:hover:bg-white/15 font-bold text-sm cursor-pointer">+</button>
      </div>
      <div class="w-[74px] text-right text-[13px] font-bold tabular-nums flex-shrink-0">${formatRp(c.qty * c.sellPrice)}</div>
    </div>
  `).join('');

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Kiri: Pencarian, Kategori, & Grid Produk 3 Kolom -->
      <div class="lg:col-span-8 space-y-4">
        <div class="relative">
          <svg class="w-4 h-4 text-[#5F6560] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M21 21l-4.35-4.35"/></svg>
          <input id="pos-search-input" type="text" value="${escapeHTML(posSearchTerm)}"
            oninput="posSearchTerm = this.value; renderPOSCatalogOnly();"
            onkeydown="handlePOSSearchKeydown(event)"
            placeholder="Cari produk atau scan barcode..."
            class="w-full pl-11 pr-10 py-3.5 rounded-2xl glass-surface-soft text-[13.5px] font-medium outline-none focus:bg-white/90 dark:focus:bg-[#1A211E]/90 focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/15 transition-all" />
          <button id="pos-search-clear" type="button" onclick="posSearchTerm=''; const el=document.getElementById('pos-search-input'); if(el){el.value=''; el.focus();} renderPOSCatalogOnly();" class="${posSearchTerm ? '' : 'hidden'} absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#6C706C] hover:bg-white/60 dark:hover:bg-white/10 cursor-pointer" aria-label="Bersihkan pencarian">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="pos-cat-shell">
          <button id="pos-cat-prev" type="button" onclick="scrollPOSCatBar(-1)" class="pos-cat-nav pos-cat-nav-prev" aria-label="Geser kategori ke kiri">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <div id="pos-cat-bar" onscroll="updatePOSCatScrollHints()" class="pos-cat-bar relative no-scrollbar">
            <span id="pos-cat-glider" class="pos-pill-glider" aria-hidden="true"></span>
            ${catPillsHTML}
          </div>
          <button id="pos-cat-next" type="button" onclick="scrollPOSCatBar(1)" class="pos-cat-nav pos-cat-nav-next" aria-label="Geser kategori ke kanan">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

        <div id="pos-catalog-container">
          ${buildPOSGridMarkup(filteredItems)}
        </div>
      </div>

      <!-- Kanan: Panel Pesanan Baru (Sticky) -->
      <aside class="lg:col-span-4 riq-card p-6 lg:sticky lg:top-24 space-y-4">
        <div class="flex items-start justify-between gap-2 pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div>
            <h2 class="text-[18px] font-extrabold tracking-tight leading-tight">Pesanan baru</h2>
            <div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2] tabular-nums mt-0.5">${escapeHTML(nextTrxId)}</div>
          </div>
          <div class="relative flex-shrink-0">
            <button type="button" onclick="toggleCustomerPopover(event)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold glass-surface-soft hover:bg-white/80 dark:hover:bg-white/15 transition-colors cursor-pointer max-w-[165px]">
              <span id="pos-cust-label" class="truncate">${escapeHTML(posCustomerName)}</span>
              <span class="text-[9px]">▾</span>
            </button>
            <div id="pos-cust-popover" class="hidden riq-popover riq-card absolute right-0 top-9 w-64 p-2 z-40" onclick="event.stopPropagation()">
              <div class="p-1.5 pb-2 border-b border-black/[0.06] dark:border-white/[0.08]">
                <input type="text" placeholder="Ketik nama pelanggan baru..." value="${escapeHTML(posCustomerName === 'Pelanggan Umum' ? '' : posCustomerName)}"
                  onkeydown="if(event.key==='Enter'){ event.preventDefault(); selectPOSCustomer(this.value); }"
                  oninput="posCustomerName = this.value.trim() || 'Pelanggan Umum'; const l=document.getElementById('pos-cust-label'); if(l) l.textContent=posCustomerName;"
                  class="erp-input py-2 text-xs" />
              </div>
              <div class="pt-1 max-h-48 overflow-y-auto space-y-0.5">${custOptions}</div>
            </div>
          </div>
        </div>

        <div class="max-h-[270px] overflow-y-auto pr-1">
          ${cartRows || '<p class="text-[13px] text-[#5F6560] dark:text-[#9FA8A2] text-center py-8">Belum ada item. Klik tombol + pada produk di sebelah kiri.</p>'}
        </div>

        <div class="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] space-y-1.5">
          <div class="flex justify-between text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2]">
            <span>Subtotal (${totalItemCount} item)</span>
            <span class="tabular-nums font-medium">${formatRp(cartTotal)}</span>
          </div>
          <div class="flex justify-between items-baseline">
            <span class="text-[16px] font-bold">Total</span>
            <span class="text-[20px] font-extrabold tabular-nums">${formatRp(cartTotal)}</span>
          </div>
        </div>

        <!-- Metode Pembayaran -->
        <div class="space-y-2 pt-1">
          <div class="text-[12px] font-semibold">Metode pembayaran</div>
          <div id="pos-pay-bar" class="relative grid grid-cols-3 gap-2">
            <span id="pos-pay-glider" class="pos-pill-glider pos-pay-glider" aria-hidden="true"></span>
            ${[
              { val: 'QRIS', label: 'QRIS' },
              { val: 'Tunai', label: 'Tunai' },
              { val: 'Transfer Bank', label: 'Transfer Bank' }
            ].map(m => `
              <button type="button" data-pay="${m.val}" onclick="setPOSPaymentMethod(this.dataset.pay)"
                class="pos-pay-chip relative z-10 py-2.5 px-2 rounded-xl text-[12.5px] font-semibold cursor-pointer ${posPaymentMethod === m.val ? 'is-active' : ''}">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Input Uang Diterima + Uang Pas (Tunai) -->
        <div id="pos-cash-section" class="pos-cash-wrap ${posPaymentMethod === 'Tunai' ? 'is-open' : ''}">
          <div class="space-y-2 pt-1">
            <div class="flex items-center justify-between">
              <label for="pos-cash-input" class="text-[12px] font-semibold">Uang diterima</label>
              <button type="button" onclick="setExactCash(${cartTotal})" class="px-3 py-1 rounded-full text-[11px] font-semibold glass-surface-soft hover:bg-[#DFF0E6] hover:text-[#1E543C] transition-colors cursor-pointer">Uang pas</button>
            </div>
            <div class="flex items-center rounded-2xl border-[1.8px] border-[#2D6A4F] bg-white/80 dark:bg-[#101412]/75 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-none">
              <span class="text-[14px] font-semibold text-[#5F6560] mr-2">Rp</span>
              <input id="pos-cash-input" type="text" inputmode="numeric"
                value="${posCashInput ? formatNumberID(posCashInput) : ''}"
                oninput="handlePOSCashFormatted(this)"
                placeholder="${formatNumberID(cartTotal)}"
                class="w-full text-right text-[20px] font-extrabold tabular-nums bg-transparent outline-none" />
            </div>
            <div class="flex justify-between items-center text-[12.5px]">
              <span class="text-[#5F6560] dark:text-[#9FA8A2]">Kembalian</span>
              <span id="pos-change-val" class="font-bold tabular-nums ${posCashInput && changeVal < 0 ? 'text-[#C22B2B]' : 'text-[#2D6A4F] dark:text-[#74C69D]'}">
                ${posCashInput ? formatRp(changeVal) : 'Rp 0'}
              </span>
            </div>
          </div>
        </div>

        <button type="button" onclick="checkoutPOS()" class="w-full py-4 px-5 btn-forest flex items-center justify-between text-[14.5px]">
          <span>Bayar sekarang</span>
          <span class="tabular-nums font-extrabold">${formatRp(cartTotal)}</span>
        </button>
      </aside>
    </div>
  `;
}

function renderPOSCatalogOnly() {
  const container = document.getElementById('pos-catalog-container');
  if (container) container.innerHTML = buildPOSGridMarkup(getFilteredPOSItems());
  const clearBtn = document.getElementById('pos-search-clear');
  if (clearBtn) clearBtn.classList.toggle('hidden', !posSearchTerm);
}

function handlePOSSearchKeydown(e) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const q = posSearchTerm.trim().toLowerCase();
  if (!q) return;
  const exact = DB.items.find(i => i.active && i.code.toLowerCase() === q);
  const list = getFilteredPOSItems();
  const pick = exact || (list.length === 1 ? list[0] : null);
  if (pick && pick.stock > 0) addToPOSCart(pick.id);
}

function toggleCustomerPopover(e) {
  e.stopPropagation();
  closeAvatarMenu(false);
  closeAllCustomSelects(false);
  const cp = document.getElementById('pos-cust-popover');
  if (!cp) return;
  const willOpen = cp.classList.contains('hidden') || cp.classList.contains('is-closing');
  if (willOpen) openAnimatedPopover(cp);
  else closeAnimatedPopover(cp, false);
}

function selectPOSCustomer(name) {
  posCustomerName = String(name || '').trim() || 'Pelanggan Umum';
  const label = document.getElementById('pos-cust-label');
  if (label) label.textContent = posCustomerName;
  closeAnimatedPopover(document.getElementById('pos-cust-popover'), false);
}

function handlePOSCashFormatted(input) {
  const rawDigits = input.value.replace(/[^\d]/g, '');
  posCashInput = rawDigits;
  input.value = rawDigits ? Number(rawDigits).toLocaleString('id-ID') : '';
  const total = posCart.reduce((s, c) => s + c.qty * c.sellPrice, 0);
  const diff = Number(rawDigits || 0) - total;
  const el = document.getElementById('pos-change-val');
  if (el) {
    el.textContent = rawDigits ? formatRp(diff) : 'Rp 0';
    el.className = `font-bold tabular-nums ${rawDigits && diff < 0 ? 'text-[#C22B2B]' : 'text-[#2D6A4F] dark:text-[#74C69D]'}`;
  }
}

function setExactCash(amount) {
  posCashInput = String(amount || 0);
  renderApp();
}

function addToPOSCart(itemId) {
  const item = DB.items.find(i => i.id === itemId);
  if (!item || !item.active || item.stock <= 0) {
    showToast('Stok barang sedang habis.', 'warning');
    return;
  }
  const existing = posCart.find(c => c.itemId === itemId);
  if (existing) {
    if (existing.qty + 1 > item.stock) {
      showToast(`Stok ${item.name} hanya tersisa ${item.stock} unit.`, 'warning');
      return;
    }
    existing.qty += 1;
  } else {
    posCart.push({ itemId: item.id, code: item.code, name: item.name, qty: 1, sellPrice: item.sellPrice, buyPrice: item.buyPrice });
  }
  renderApp();
}

function changePOSQty(idx, delta) {
  const c = posCart[idx];
  if (!c) return;
  const item = DB.items.find(i => i.id === c.itemId);
  const next = c.qty + delta;
  if (next <= 0) posCart.splice(idx, 1);
  else if (item && next > item.stock) { showToast(`Stok tersisa ${item.stock} unit.`, 'warning'); return; }
  else c.qty = next;
  renderApp();
}

async function checkoutPOS() {
  if (!posCart.length) {
    showToast('Keranjang masih kosong. Pilih barang dulu ya!', 'warning');
    return;
  }
  const total = posCart.reduce((s, c) => s + c.qty * c.sellPrice, 0);
  const paid = posPaymentMethod === 'Tunai' ? (posCashInput === '' ? total : Number(posCashInput)) : total;
  if (paid < total) {
    showToast('Uang diterima kurang dari total tagihan.', 'error');
    return;
  }

  if (API_MODE) {
    try {
      const res = await apiRequest('/api/sales', 'POST', {
        customer: posCustomerName.trim() || 'Pelanggan Umum',
        paymentMethod: posPaymentMethod,
        paidAmount: paid,
        items: posCart,
        actor: getActorPayload()
      });
      posCart = [];
      posCashInput = '';
      posCustomerName = 'Pelanggan Umum';
      await refreshFromBackend();
      renderApp();
      showToast(`Transaksi ${res.id} tersimpan di MySQL!`, 'success');
      showReceiptModal(res.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  for (const c of posCart) {
    const it = DB.items.find(i => i.id === c.itemId);
    if (!it || it.stock < c.qty) {
      showToast(`Stok ${c.name} tidak cukup.`, 'error');
      return;
    }
  }
  const totalCost = posCart.reduce((s, c) => s + c.qty * c.buyPrice, 0);
  posCart.forEach(c => {
    const it = DB.items.find(i => i.id === c.itemId);
    if (it) it.stock -= c.qty;
  });

  const now = new Date();
  const trx = {
    id: `TRX-${getTodayISO().replace(/-/g, '').slice(0, 6)}-${String(DB.sales.length + 1).padStart(3, '0')}`,
    date: getTodayISO(),
    time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    customer: posCustomerName.trim() || 'Pelanggan Umum',
    cashier: currentUser.name,
    paymentMethod: posPaymentMethod,
    paidAmount: paid,
    changeAmount: paid - total,
    items: posCart.map(c => ({ ...c })),
    total,
    totalCost
  };
  DB.sales.push(trx);
  saveDB();
  addAuditLog('Penjualan (POS)', 'Transaksi Selesai', `${trx.id} senilai ${formatRp(trx.total)} (${trx.paymentMethod}).`);

  posCart = [];
  posCashInput = '';
  posCustomerName = 'Pelanggan Umum';
  renderApp();
  showToast(`Transaksi ${trx.id} berhasil disimpan!`, 'success');
  showReceiptModal(trx.id);
}

// -----------------------------------------------------------------------
// 11. CETAK NOTA 2 RANGKAP & PREVIEW PDF
// -----------------------------------------------------------------------
function showReceiptModal(trxId) {
  const trx = DB.sales.find(s => s.id === trxId);
  if (!trx) return;
  const itemsHTML = trx.items.map(it => `
    <div class="flex justify-between text-xs py-1">
      <div class="pr-2">${escapeHTML(it.name)} <span class="opacity-60">x${it.qty}</span></div>
      <div class="font-semibold tabular-nums">${formatRp(it.qty * it.sellPrice)}</div>
    </div>
  `).join('');

  const body = `
    <div class="font-mono text-xs glass-surface-soft rounded-2xl p-4 space-y-2.5">
      <div class="text-center border-b border-dashed border-black/20 dark:border-white/20 pb-2.5">
        <div class="font-bold text-sm">TOKO BERKAH</div>
        <div class="text-[11px] opacity-70">Suku Cadang Elektronik, Bulakamba</div>
      </div>
      <div class="text-[11px] space-y-0.5 opacity-80">
        <div class="flex justify-between"><span>No. Nota</span><span class="font-bold">${escapeHTML(trx.id)}</span></div>
        <div class="flex justify-between"><span>Waktu</span><span>${formatShortDate(trx.date)} ${escapeHTML(trx.time)}</span></div>
        <div class="flex justify-between"><span>Kasir</span><span>${escapeHTML(trx.cashier)}</span></div>
        <div class="flex justify-between"><span>Pelanggan</span><span>${escapeHTML(trx.customer)}</span></div>
      </div>
      <div class="border-t border-b border-dashed border-black/20 dark:border-white/20 py-2">${itemsHTML}</div>
      <div class="space-y-1">
        <div class="flex justify-between font-bold text-sm"><span>TOTAL</span><span>${formatRp(trx.total)}</span></div>
        <div class="flex justify-between text-[11px] opacity-75"><span>Bayar (${escapeHTML(trx.paymentMethod)})</span><span>${formatRp(trx.paidAmount)}</span></div>
        <div class="flex justify-between text-[11px] opacity-75"><span>Kembali</span><span>${formatRp(trx.changeAmount)}</span></div>
      </div>
    </div>
  `;
  const footer = `
    <button type="button" onclick="closeModal()" class="px-4 py-2 text-xs font-semibold btn-ghost">Tutup</button>
    <button type="button" onclick="printReceipt('${trx.id}')" class="px-4 py-2 text-xs font-semibold btn-ghost">Cetak</button>
    <button type="button" onclick="downloadReceiptPDF('${trx.id}')" class="px-4 py-2 text-xs font-semibold btn-forest">Unduh PDF (2 Rangkap)</button>
  `;
  openModal(`Nota Penjualan — ${trx.id}`, body, footer, 'max-w-md');
}

function printReceipt(trxId) {
  const trx = DB.sales.find(s => s.id === trxId);
  if (!trx) return;
  const makeCopy = (copyLabel) => `
    <div style="font-family:'IBM Plex Mono',monospace;width:76mm;margin:0 auto 24px;padding:10px;border:1px dashed #666;font-size:11px;color:#000;background:#fff;">
      <div style="text-align:center;border-bottom:1px dashed #000;padding-bottom:6px;margin-bottom:6px;">
        <div style="font-weight:700;font-size:13px;">TOKO BERKAH</div>
        <div>Suku Cadang Elektronik, Bulakamba</div>
        <div style="font-size:10px;margin-top:2px;">[${copyLabel}]</div>
      </div>
      <div>No: ${escapeHTML(trx.id)}</div>
      <div>Tgl: ${formatShortDate(trx.date)} ${escapeHTML(trx.time)}</div>
      <div>Kasir: ${escapeHTML(trx.cashier)}</div>
      <div>Plg: ${escapeHTML(trx.customer)}</div>
      <div style="border-top:1px dashed #000;border-bottom:1px dashed #000;margin:6px 0;padding:4px 0;">
        ${trx.items.map(it => `<div style="margin-bottom:3px;"><div>${escapeHTML(it.name)}</div><div style="display:flex;justify-content:space-between;"><span>${it.qty} x ${formatRp(it.sellPrice)}</span><span>${formatRp(it.qty * it.sellPrice)}</span></div></div>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:12px;"><span>TOTAL</span><span>${formatRp(trx.total)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span>${escapeHTML(trx.paymentMethod)}</span><span>${formatRp(trx.paidAmount)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span>KEMBALI</span><span>${formatRp(trx.changeAmount)}</span></div>
      <div style="text-align:center;margin-top:8px;font-size:10px;">Terima kasih atas kunjungan Anda</div>
    </div>
  `;
  triggerNativePrint(makeCopy('LEMBAR 1 — PELANGGAN') + makeCopy('LEMBAR 2 — ARSIP HARIAN TOKO'));
}

function downloadReceiptPDF(trxId) {
  const trx = DB.sales.find(s => s.id === trxId);
  if (!trx || !window.jspdf || !window.jspdf.jsPDF) {
    showToast('Library PDF belum siap. Pastikan koneksi internet aktif.', 'warning');
    return;
  }
  try {
    const { jsPDF } = window.jspdf;
    const h = Math.max(105, 68 + trx.items.length * 11);
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [80, h] });
    const drawPage = (label) => {
      let y = 10;
      doc.setFont('courier', 'bold'); doc.setFontSize(11);
      doc.text('TOKO BERKAH', 40, y, { align: 'center' }); y += 4.5;
      doc.setFont('courier', 'normal'); doc.setFontSize(7.5);
      doc.text('Suku Cadang Elektronik, Bulakamba', 40, y, { align: 'center' }); y += 4;
      doc.setFont('courier', 'bold'); doc.text(`[${label}]`, 40, y, { align: 'center' }); y += 4;
      doc.setLineDashPattern([1, 1], 0); doc.line(5, y, 75, y); y += 4.5;
      doc.setFont('courier', 'normal'); doc.setFontSize(8);
      doc.text(`No   : ${trx.id}`, 5, y); y += 4;
      doc.text(`Tgl  : ${formatShortDate(trx.date)} ${trx.time}`, 5, y); y += 4;
      doc.text(`Kasir: ${trx.cashier}`, 5, y); y += 4;
      doc.text(`Plg  : ${trx.customer}`, 5, y); y += 4;
      doc.line(5, y, 75, y); y += 4.5;
      trx.items.forEach(it => {
        const lines = doc.splitTextToSize(it.name, 70);
        doc.text(lines, 5, y); y += lines.length * 3.6;
        doc.text(`${it.qty} x ${formatRp(it.sellPrice)}`, 5, y);
        doc.text(formatRp(it.qty * it.sellPrice), 75, y, { align: 'right' }); y += 4.5;
      });
      doc.line(5, y, 75, y); y += 5;
      doc.setFont('courier', 'bold'); doc.setFontSize(9);
      doc.text('TOTAL', 5, y); doc.text(formatRp(trx.total), 75, y, { align: 'right' }); y += 4.5;
      doc.setFont('courier', 'normal'); doc.setFontSize(8);
      doc.text(trx.paymentMethod, 5, y); doc.text(formatRp(trx.paidAmount), 75, y, { align: 'right' }); y += 4;
      doc.text('KEMBALI', 5, y); doc.text(formatRp(trx.changeAmount), 75, y, { align: 'right' }); y += 8;
      doc.setFontSize(7.5); doc.text('Terima kasih atas kunjungan Anda', 40, y, { align: 'center' });
      doc.setLineDashPattern([], 0);
    };
    drawPage('LEMBAR 1 — PELANGGAN');
    doc.addPage([80, h], 'portrait');
    drawPage('LEMBAR 2 — ARSIP HARIAN TOKO');
    doc.save(`nota_${trx.id}.pdf`);
    showToast(`PDF nota ${trx.id} (2 rangkap) berhasil diunduh.`, 'success');
  } catch (err) {
    showToast('Gagal membuat PDF nota.', 'error');
  }
}

let currentPreviewPrintHTML = '';
let currentPreviewPDFHandler = null;

function triggerNativePrint(htmlContent) {
  const area = document.getElementById('print-area');
  if (!area) return;
  area.innerHTML = htmlContent;
  setTimeout(() => { try { window.print(); } catch (e) { showToast('Gunakan Unduh PDF jika cetak diblokir.', 'warning'); } }, 120);
}

function openPrintPreviewModal(title, htmlDoc, onDownloadPDF) {
  currentPreviewPrintHTML = htmlDoc;
  currentPreviewPDFHandler = typeof onDownloadPDF === 'function' ? onDownloadPDF : null;
  openModal(
    title,
    `<div class="rounded-xl border border-black/10 bg-white text-black overflow-x-auto">${htmlDoc}</div>`,
    `<button type="button" onclick="closeModal()" class="px-4 py-2 text-xs font-semibold btn-ghost">Tutup</button>
     <button type="button" onclick="triggerNativePrint(currentPreviewPrintHTML)" class="px-4 py-2 text-xs font-semibold btn-ghost">Cetak Printer</button>
     ${currentPreviewPDFHandler ? `<button type="button" onclick="if(currentPreviewPDFHandler) currentPreviewPDFHandler();" class="px-4 py-2 text-xs font-semibold btn-forest">Unduh PDF</button>` : ''}`,
    'max-w-3xl'
  );
}

// -----------------------------------------------------------------------
// 12. MODUL PENGGUNA, BARANG, SUPPLIER, & STOK MINIMUM
// -----------------------------------------------------------------------
function renderUsersHTML() {
  const rows = DB.users.map(u => {
    const isSelf = currentUser && u.id === currentUser.id;
    return `
      <tr>
        <td class="text-[#5F6560] dark:text-[#9FA8A2] tabular-nums font-semibold">${escapeHTML(u.id)}</td>
        <td>
          <div class="flex items-center gap-2.5">
            ${getPersonAvatarBadgeHTML('sm')}
            <span class="font-bold">${escapeHTML(u.name)}</span>
          </div>
        </td>
        <td>${escapeHTML(u.username)}</td>
        <td><span class="role-tag">${escapeHTML(ROLE_META[u.role]?.label || u.role)}</span></td>
        <td>${u.active ? `<span class="status-pill pill-green"><span class="status-dot"></span>Aktif</span>` : `<span class="status-pill pill-red"><span class="status-dot"></span>Nonaktif</span>`}</td>
        <td class="text-right">
          <div class="tbl-actions">
            <button type="button" onclick="openUserModal('${u.id}')" class="tbl-btn tbl-btn-neutral">Ubah</button>
            ${isSelf ? `<span class="tbl-muted-slot">Sesi Aktif</span>` : u.active ? `<button type="button" onclick="toggleUserStatus('${u.id}')" class="tbl-btn tbl-btn-danger">Nonaktifkan</button>` : `<button type="button" onclick="toggleUserStatus('${u.id}')" class="tbl-btn tbl-btn-success">Aktifkan</button>`}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="riq-card overflow-hidden">
      <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-[18px] font-bold tracking-tight">Manajemen Pengguna</h2>
          <p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">Pengaturan akun petugas & hak akses berbasis peran.</p>
        </div>
        <button type="button" onclick="openUserModal(null)" class="px-4 py-2.5 text-[12.5px] btn-obsidian">+ Tambah Pengguna</button>
      </div>
      <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>ID</th><th>Nama</th><th>Username</th><th>Peran</th><th>Status</th><th class="text-right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>
  `;
}

function openUserModal(userId) {
  const user = userId ? DB.users.find(u => u.id === userId) : null;
  openModal(
    user ? `Ubah Akun — ${user.username}` : 'Tambah Pengguna Baru',
    `<form id="user-form" class="space-y-3.5" onsubmit="saveUserForm(event, '${user ? user.id : ''}')">
      <div><label class="block text-xs font-semibold mb-1.5">Nama Lengkap</label><input id="uf-name" type="text" value="${escapeHTML(user ? user.name : '')}" class="erp-input" required /></div>
      <div><label class="block text-xs font-semibold mb-1.5">Username</label><input id="uf-username" type="text" value="${escapeHTML(user ? user.username : '')}" class="erp-input" required /></div>
      <div><label class="block text-xs font-semibold mb-1.5">Kata Sandi ${user ? '<span class="opacity-60 font-normal">(kosongkan jika tidak diubah)</span>' : ''}</label><input id="uf-password" type="password" class="erp-input" ${user ? '' : 'required minlength="4"'} placeholder="Min. 4 karakter" /></div>
      <div><label class="block text-xs font-semibold mb-1.5">Peran</label>
        <select id="uf-role" class="erp-input">
          <option value="pemilik" ${user && user.role === 'pemilik' ? 'selected' : ''}>Pemilik Toko</option>
          <option value="inventaris" ${user && user.role === 'inventaris' ? 'selected' : ''}>Bagian Inventaris</option>
          <option value="kasir" ${!user || user.role === 'kasir' ? 'selected' : ''}>Kasir</option>
          <option value="keuangan" ${user && user.role === 'keuangan' ? 'selected' : ''}>Adm. & Keuangan</option>
        </select>
      </div>
    </form>`,
    `<button type="button" onclick="closeModal()" class="px-4 py-2 text-xs font-semibold btn-ghost">Batal</button>
     <button type="submit" form="user-form" class="px-4 py-2 text-xs font-semibold btn-forest">${user ? 'Simpan' : 'Buat Akun'}</button>`,
    'max-w-md'
  );
}

async function saveUserForm(e, userId) {
  e.preventDefault();
  const name = document.getElementById('uf-name').value.trim();
  const username = document.getElementById('uf-username').value.trim();
  const password = document.getElementById('uf-password').value;
  const role = document.getElementById('uf-role').value;
  if (API_MODE) {
    try {
      if (userId) await apiRequest(`/api/users/${userId}`, 'PUT', { name, username, password, role, actor: getActorPayload() });
      else await apiRequest('/api/users', 'POST', { name, username, password, role, actor: getActorPayload() });
      await refreshFromBackend(); closeModal(); renderApp(); showToast('Data akun disimpan.', 'success');
    } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  if (DB.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.id !== userId)) {
    showToast('Username sudah dipakai.', 'error'); return;
  }
  if (userId) {
    const u = DB.users.find(x => x.id === userId);
    if (u) { u.name = name; u.username = username; if (password.length >= 4) u.password = password; u.role = role; }
    addAuditLog('Manajemen User', 'Ubah Akun', `Memperbarui akun ${username}.`);
  } else {
    DB.users.push({ id: 'USR-' + String(DB.users.length + 1).padStart(2, '0'), name, username, password, role, active: true });
    addAuditLog('Manajemen User', 'Tambah Akun', `Menambahkan akun ${username}.`);
  }
  saveDB(); closeModal(); renderApp(); showToast('Data pengguna tersimpan.', 'success');
}

async function toggleUserStatus(userId) {
  if (API_MODE) {
    try {
      await apiRequest(`/api/users/${userId}/toggle`, 'PATCH', { actor: getActorPayload() });
      await refreshFromBackend(); renderApp(); showToast('Status akun diperbarui.', 'info');
    } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  u.active = !u.active;
  saveDB(); addAuditLog('Manajemen User', u.active ? 'Aktifkan' : 'Nonaktifkan', `Status ${u.username} -> ${u.active ? 'Aktif' : 'Nonaktif'}.`);
  renderApp(); showToast(`Akun ${u.username} kini ${u.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
}

let itemSearchTerm = '';
let itemStatusFilter = 'all';

function renderItemsHTML() {
  const q = itemSearchTerm.trim().toLowerCase();
  const filtered = DB.items.filter(i => {
    const mq = !q || i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
    const ms = itemStatusFilter === 'all' || (itemStatusFilter === 'active' && i.active) || (itemStatusFilter === 'inactive' && !i.active);
    return mq && ms;
  });
  const rows = filtered.map(i => `
    <tr>
      <td class="text-[#5F6560] dark:text-[#9FA8A2] tabular-nums font-semibold">${escapeHTML(i.code)}</td>
      <td><div class="font-bold">${escapeHTML(i.name)}</div><div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2]">${escapeHTML(i.category)}</div></td>
      <td class="text-right tabular-nums">${formatRp(i.buyPrice)}</td>
      <td class="text-right tabular-nums font-bold">${formatRp(i.sellPrice)}</td>
      <td>${!i.active ? `<span class="status-pill pill-gray">Nonaktif</span>` : i.stock <= 0 ? `<span class="status-pill pill-red">Habis</span>` : i.stock <= i.minStock ? `<span class="status-pill pill-amber tabular-nums">${i.stock} / Min ${i.minStock}</span>` : `<span class="status-pill pill-green tabular-nums">${i.stock} unit</span>`}</td>
      <td class="text-right"><div class="tbl-actions"><button type="button" onclick="openItemModal('${i.id}')" class="tbl-btn tbl-btn-neutral">Ubah</button>${i.active ? `<button type="button" onclick="toggleItemStatus('${i.id}')" class="tbl-btn tbl-btn-danger">Nonaktifkan</button>` : `<button type="button" onclick="toggleItemStatus('${i.id}')" class="tbl-btn tbl-btn-success">Aktifkan</button>`}</div></td>
    </tr>
  `).join('');
  return `
    <div class="riq-card overflow-hidden">
      <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <input type="text" value="${escapeHTML(itemSearchTerm)}" oninput="itemSearchTerm=this.value; renderApp();" placeholder="Cari nama, kode, kategori..." class="erp-input max-w-xs" />
          <select onchange="itemStatusFilter=this.value; renderApp();" class="erp-input w-auto">
            <option value="all" ${itemStatusFilter === 'all' ? 'selected' : ''}>Semua Status</option>
            <option value="active" ${itemStatusFilter === 'active' ? 'selected' : ''}>Aktif</option>
            <option value="inactive" ${itemStatusFilter === 'inactive' ? 'selected' : ''}>Nonaktif</option>
          </select>
        </div>
        <button type="button" onclick="openItemModal(null)" class="px-4 py-2.5 text-[12.5px] btn-obsidian">+ Tambah Barang</button>
      </div>
      <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>SKU</th><th>Nama & Kategori</th><th class="text-right">Harga Beli</th><th class="text-right">Harga Jual</th><th>Stok</th><th class="text-right">Aksi</th></tr></thead><tbody>${rows || '<tr><td colspan="6" class="text-center py-8 text-[#5F6560]">Tidak ada data.</td></tr>'}</tbody></table></div>
    </div>
  `;
}

function openItemModal(itemId) {
  const it = itemId ? DB.items.find(i => i.id === itemId) : null;
  openModal(
    it ? `Ubah Barang — ${it.code}` : 'Tambah Barang Baru',
    `<form id="item-form" class="space-y-3.5" onsubmit="saveItemForm(event, '${it ? it.id : ''}')">
      <div class="grid grid-cols-2 gap-3">
        <div><label class="block text-xs font-semibold mb-1.5">Kode SKU</label><input id="if-code" type="text" value="${escapeHTML(it ? it.code : '')}" class="erp-input uppercase" required /></div>
        <div><label class="block text-xs font-semibold mb-1.5">Kategori</label><input id="if-cat" type="text" value="${escapeHTML(it ? it.category : 'Sparepart AC')}" class="erp-input" required /></div>
      </div>
      <div><label class="block text-xs font-semibold mb-1.5">Nama Barang</label><input id="if-name" type="text" value="${escapeHTML(it ? it.name : '')}" class="erp-input" required /></div>
      <div class="grid grid-cols-2 gap-3">
        <div><label class="block text-xs font-semibold mb-1.5">Harga Beli (Rp)</label><input id="if-buy" type="number" min="0" value="${it ? it.buyPrice : 0}" class="erp-input tabular-nums" required /></div>
        <div><label class="block text-xs font-semibold mb-1.5">Harga Jual (Rp)</label><input id="if-sell" type="number" min="0" value="${it ? it.sellPrice : 0}" class="erp-input tabular-nums" required /></div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div><label class="block text-xs font-semibold mb-1.5">Stok</label><input id="if-stock" type="number" min="0" value="${it ? it.stock : 0}" class="erp-input tabular-nums" required /></div>
        <div><label class="block text-xs font-semibold mb-1.5">Stok Min.</label><input id="if-min" type="number" min="0" value="${it ? it.minStock : 5}" class="erp-input tabular-nums" required /></div>
      </div>
    </form>`,
    `<button type="button" onclick="closeModal()" class="px-4 py-2 text-xs font-semibold btn-ghost">Batal</button>
     <button type="submit" form="item-form" class="px-4 py-2 text-xs font-semibold btn-forest">Simpan Barang</button>`,
    'max-w-lg'
  );
}

async function saveItemForm(e, itemId) {
  e.preventDefault();
  const payload = {
    code: document.getElementById('if-code').value.trim().toUpperCase(),
    category: document.getElementById('if-cat').value.trim(),
    name: document.getElementById('if-name').value.trim(),
    buyPrice: Number(document.getElementById('if-buy').value || 0),
    sellPrice: Number(document.getElementById('if-sell').value || 0),
    stock: Number(document.getElementById('if-stock').value || 0),
    minStock: Number(document.getElementById('if-min').value || 0)
  };
  if (API_MODE) {
    try {
      if (itemId) await apiRequest(`/api/items/${itemId}`, 'PUT', { ...payload, actor: getActorPayload() });
      else await apiRequest('/api/items', 'POST', { ...payload, actor: getActorPayload() });
      await refreshFromBackend(); closeModal(); renderApp(); showToast('Barang disimpan.', 'success');
    } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  if (DB.items.find(i => i.code.toUpperCase() === payload.code && i.id !== itemId)) {
    showToast('Kode SKU sudah terdaftar.', 'error'); return;
  }
  if (itemId) {
    const it = DB.items.find(i => i.id === itemId); if (it) Object.assign(it, payload);
    addAuditLog('Master Barang', 'Ubah Barang', `Memperbarui ${payload.code}.`);
  } else {
    DB.items.push({ id: 'BRG-' + String(DB.items.length + 1).padStart(3, '0'), ...payload, active: true });
    addAuditLog('Master Barang', 'Tambah Barang', `Menambahkan ${payload.code}.`);
  }
  saveDB(); closeModal(); renderApp(); showToast('Barang berhasil disimpan.', 'success');
}

async function toggleItemStatus(itemId) {
  if (API_MODE) {
    try { await apiRequest(`/api/items/${itemId}/toggle`, 'PATCH', { actor: getActorPayload() }); await refreshFromBackend(); renderApp(); } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  const it = DB.items.find(i => i.id === itemId); if (!it) return;
  it.active = !it.active; saveDB(); renderApp(); showToast(`${it.code} -> ${it.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
}

function renderSuppliersHTML() {
  const rows = DB.suppliers.map(s => `
    <tr>
      <td class="text-[#5F6560] dark:text-[#9FA8A2] tabular-nums font-semibold">${escapeHTML(s.id)}</td>
      <td><div class="font-bold">${escapeHTML(s.name)}</div><div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2]">${escapeHTML(s.category || 'Umum')}</div></td>
      <td class="tabular-nums">${escapeHTML(s.contact)}</td>
      <td class="text-xs text-[#5F6560] dark:text-[#9FA8A2] max-w-xs">${escapeHTML(s.address)}</td>
      <td>${s.active ? `<span class="status-pill pill-green"><span class="status-dot"></span>Aktif</span>` : `<span class="status-pill pill-gray">Nonaktif</span>`}</td>
      <td class="text-right"><div class="tbl-actions"><button type="button" onclick="openSupplierModal('${s.id}')" class="tbl-btn tbl-btn-neutral">Ubah</button>${s.active ? `<button type="button" onclick="toggleSupplierStatus('${s.id}')" class="tbl-btn tbl-btn-danger">Nonaktifkan</button>` : `<button type="button" onclick="toggleSupplierStatus('${s.id}')" class="tbl-btn tbl-btn-success">Aktifkan</button>`}</div></td>
    </tr>
  `).join('');
  return `
    <div class="riq-card overflow-hidden">
      <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div><h2 class="text-[18px] font-bold tracking-tight">Data Supplier</h2><p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">Distributor suku cadang resmi Toko Berkah.</p></div>
        <button type="button" onclick="openSupplierModal(null)" class="px-4 py-2.5 text-[12.5px] btn-obsidian">+ Tambah Supplier</button>
      </div>
      <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>ID</th><th>Nama</th><th>Kontak</th><th>Alamat</th><th>Status</th><th class="text-right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>
  `;
}

function openSupplierModal(supId) {
  const s = supId ? DB.suppliers.find(x => x.id === supId) : null;
  openModal(
    s ? `Ubah Supplier — ${s.id}` : 'Tambah Supplier Baru',
    `<form id="sup-form" class="space-y-3.5" onsubmit="saveSupplierForm(event, '${s ? s.id : ''}')">
      <div><label class="block text-xs font-semibold mb-1.5">Nama Perusahaan</label><input id="sf-name" type="text" value="${escapeHTML(s ? s.name : '')}" class="erp-input" required /></div>
      <div><label class="block text-xs font-semibold mb-1.5">Kontak</label><input id="sf-contact" type="text" value="${escapeHTML(s ? s.contact : '')}" class="erp-input" required /></div>
      <div><label class="block text-xs font-semibold mb-1.5">Spesialisasi</label><input id="sf-cat" type="text" value="${escapeHTML(s ? s.category : '')}" class="erp-input" /></div>
      <div><label class="block text-xs font-semibold mb-1.5">Alamat</label><textarea id="sf-addr" rows="2" class="erp-input" required>${escapeHTML(s ? s.address : '')}</textarea></div>
    </form>`,
    `<button type="button" onclick="closeModal()" class="px-4 py-2 text-xs font-semibold btn-ghost">Batal</button>
     <button type="submit" form="sup-form" class="px-4 py-2 text-xs font-semibold btn-forest">Simpan Supplier</button>`,
    'max-w-md'
  );
}

async function saveSupplierForm(e, supId) {
  e.preventDefault();
  const payload = {
    name: document.getElementById('sf-name').value.trim(),
    contact: document.getElementById('sf-contact').value.trim(),
    category: document.getElementById('sf-cat').value.trim() || 'Umum',
    address: document.getElementById('sf-addr').value.trim()
  };
  if (API_MODE) {
    try {
      if (supId) await apiRequest(`/api/suppliers/${supId}`, 'PUT', { ...payload, actor: getActorPayload() });
      else await apiRequest('/api/suppliers', 'POST', { ...payload, actor: getActorPayload() });
      await refreshFromBackend(); closeModal(); renderApp(); showToast('Supplier disimpan.', 'success');
    } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  if (supId) { const s = DB.suppliers.find(x => x.id === supId); if (s) Object.assign(s, payload); }
  else DB.suppliers.push({ id: 'SUP-' + String(DB.suppliers.length + 1).padStart(2, '0'), ...payload, active: true });
  saveDB(); closeModal(); renderApp(); showToast('Data supplier tersimpan.', 'success');
}

async function toggleSupplierStatus(supId) {
  if (API_MODE) {
    try { await apiRequest(`/api/suppliers/${supId}/toggle`, 'PATCH', { actor: getActorPayload() }); await refreshFromBackend(); renderApp(); } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  const s = DB.suppliers.find(x => x.id === supId); if (!s) return;
  s.active = !s.active; saveDB(); renderApp(); showToast(`${s.name} -> ${s.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
}

function renderMinStockHTML() {
  const lowItems = getLowStockItems();
  const canPO = currentUser && currentUser.role === 'inventaris';
  const rows = lowItems.map(i => {
    const deficit = Math.max(i.minStock * 2 - i.stock, 5);
    return `
      <tr>
        <td class="text-[#5F6560] dark:text-[#9FA8A2] tabular-nums font-semibold">${escapeHTML(i.code)}</td>
        <td><div class="font-bold">${escapeHTML(i.name)}</div><div class="text-[11.5px] text-[#5F6560] dark:text-[#9FA8A2]">${escapeHTML(i.category)}</div></td>
        <td class="text-right tabular-nums font-bold">${i.stock}</td>
        <td class="text-right tabular-nums text-[#5F6560] dark:text-[#9FA8A2]">${i.minStock}</td>
        <td>${i.stock <= 0 ? `<span class="status-pill pill-red">Habis</span>` : `<span class="status-pill pill-amber">Menipis</span>`}</td>
        ${canPO ? `<td class="text-right"><button type="button" onclick="quickRestockToPO('${i.id}', ${deficit})" class="tbl-btn tbl-btn-primary">Buat PO (+${deficit})</button></td>` : ''}
      </tr>
    `;
  }).join('');
  return `
    <div class="riq-card overflow-hidden">
      <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div><h2 class="text-[18px] font-bold tracking-tight">Pantau Stok Minimum</h2><p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">Daftar barang yang perlu segera di-restock.</p></div>
        <span class="status-pill ${lowItems.length > 0 ? 'pill-amber' : 'pill-green'}">${lowItems.length > 0 ? `${lowItems.length} item perlu restock` : 'Semua stok aman'}</span>
      </div>
      <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>SKU</th><th>Nama Barang</th><th class="text-right">Stok</th><th class="text-right">Min.</th><th>Status</th>${canPO ? '<th class="text-right">Aksi</th>' : ''}</tr></thead><tbody>${rows || '<tr><td colspan="6" class="text-center py-8 text-[#2D6A4F] font-semibold">Semua stok aman di atas batas minimum!</td></tr>'}</tbody></table></div>
    </div>
  `;
}

function quickRestockToPO(itemId, suggestedQty) {
  const it = DB.items.find(i => i.id === itemId); if (!it) return;
  const ex = poDraftItems.find(d => d.itemId === itemId);
  if (ex) ex.qty += suggestedQty;
  else poDraftItems.push({ itemId: it.id, code: it.code, name: it.name, qty: suggestedQty, buyPrice: it.buyPrice });
  navigateTo('po');
  showToast(`${it.code} (+${suggestedQty}) masuk draf PO.`, 'info');
}

// -----------------------------------------------------------------------
// 13. MODUL PURCHASE ORDER & PENERIMAAN BARANG
// -----------------------------------------------------------------------
function renderPOHTML() {
  const activeSuppliers = DB.suppliers.filter(s => s.active);
  const activeItems = DB.items.filter(i => i.active);
  const draftTotal = poDraftItems.reduce((s, d) => s + d.qty * d.buyPrice, 0);

  const draftRows = poDraftItems.map((d, idx) => `
    <div class="py-2.5 flex items-center justify-between gap-2 border-b border-black/[0.06] dark:border-white/[0.08] last:border-none text-xs">
      <div class="min-w-0 flex-1"><div class="font-bold truncate">${escapeHTML(d.name)}</div><div class="opacity-65 tabular-nums">${escapeHTML(d.code)} · ${formatRp(d.buyPrice)}</div></div>
      <input type="number" min="1" value="${d.qty}" onchange="poDraftItems[${idx}].qty=Math.max(1,Number(this.value||1)); renderApp();" class="erp-input w-16 py-1 px-2 text-center tabular-nums text-xs" />
      <span class="w-24 text-right font-bold tabular-nums">${formatRp(d.qty * d.buyPrice)}</span>
      <button type="button" onclick="poDraftItems.splice(${idx},1); renderApp();" class="text-[#C22B2B] font-bold px-1.5 cursor-pointer">&times;</button>
    </div>
  `).join('');

  const poRows = DB.purchaseOrders.slice().reverse().map(po => `
    <tr>
      <td class="font-bold tabular-nums">${escapeHTML(po.id)}</td>
      <td class="tabular-nums text-[#5F6560] dark:text-[#9FA8A2]">${formatShortDate(po.date)}</td>
      <td>${escapeHTML(po.supplierName)}</td>
      <td class="text-right tabular-nums">${po.items.length} jenis</td>
      <td class="text-right font-bold tabular-nums">${formatRp(po.total)}</td>
      <td>${po.status === 'Diterima' ? `<span class="status-pill pill-green">Diterima</span>` : po.status === 'Komplain' ? `<span class="status-pill pill-red">Komplain</span>` : `<span class="status-pill pill-purple">Dikirim</span>`}</td>
      <td class="text-right"><button type="button" onclick="previewPODocument('${po.id}')" class="tbl-btn tbl-btn-primary">Cetak PO</button></td>
    </tr>
  `).join('');

  return `
    <div class="space-y-5">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-5 riq-card p-6 space-y-4">
          <h2 class="text-[17px] font-bold">Buat Purchase Order</h2>
          <div><label class="block text-xs font-semibold mb-1.5">Supplier</label><select id="po-supplier" class="erp-input">${activeSuppliers.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('')}</select></div>
          <div class="grid grid-cols-12 gap-2 items-end">
            <div class="col-span-7"><label class="block text-xs font-semibold mb-1.5">Barang</label><select id="po-item-select" class="erp-input">${activeItems.map(i => `<option value="${i.id}">${escapeHTML(i.code)} — ${escapeHTML(i.name)}</option>`).join('')}</select></div>
            <div class="col-span-2"><label class="block text-xs font-semibold mb-1.5">Qty</label><input id="po-item-qty" type="number" min="1" value="10" class="erp-input px-2 text-center tabular-nums" /></div>
            <div class="col-span-3"><button type="button" onclick="addPODraftItem()" class="w-full py-2.5 text-xs btn-obsidian">Tambah</button></div>
          </div>
          <div><label class="block text-xs font-semibold mb-1.5">Catatan</label><input id="po-note" type="text" class="erp-input" placeholder="Opsional..." /></div>
        </div>
        <div class="lg:col-span-7 riq-card p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
              <h2 class="text-[17px] font-bold">Rincian Draf PO</h2>
              ${poDraftItems.length ? `<button type="button" onclick="poDraftItems=[]; renderApp();" class="text-xs font-semibold text-[#C22B2B] cursor-pointer">Bersihkan</button>` : ''}
            </div>
            <div class="my-2 max-h-[200px] overflow-y-auto">${draftRows || '<p class="text-xs text-[#5F6560] text-center py-8">Belum ada item di draf PO.</p>'}</div>
          </div>
          <div class="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div><div class="text-xs text-[#5F6560]">Estimasi Total</div><div class="text-xl font-extrabold tabular-nums">${formatRp(draftTotal)}</div></div>
            <button type="button" onclick="submitPurchaseOrder()" class="px-5 py-3 text-xs btn-forest">Terbitkan PO</button>
          </div>
        </div>
      </div>
      <div class="riq-card overflow-hidden">
        <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08]"><h2 class="text-[17px] font-bold">Riwayat Purchase Order</h2></div>
        <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>No. PO</th><th>Tanggal</th><th>Supplier</th><th class="text-right">Item</th><th class="text-right">Total</th><th>Status</th><th class="text-right">Aksi</th></tr></thead><tbody>${poRows}</tbody></table></div>
      </div>
    </div>
  `;
}

function addPODraftItem() {
  const id = document.getElementById('po-item-select')?.value;
  const qty = Math.max(1, Number(document.getElementById('po-item-qty')?.value || 1));
  const it = DB.items.find(i => i.id === id); if (!it) return;
  const ex = poDraftItems.find(d => d.itemId === id);
  if (ex) ex.qty += qty;
  else poDraftItems.push({ itemId: it.id, code: it.code, name: it.name, qty, buyPrice: it.buyPrice });
  renderApp();
}

async function submitPurchaseOrder() {
  if (!poDraftItems.length) { showToast('Tambahkan minimal 1 barang.', 'warning'); return; }
  const supId = document.getElementById('po-supplier')?.value;
  const sup = DB.suppliers.find(s => s.id === supId);
  const note = document.getElementById('po-note')?.value.trim() || '';
  if (!sup) return;
  if (API_MODE) {
    try {
      const res = await apiRequest('/api/purchase-orders', 'POST', { supplierId: sup.id, supplierName: sup.name, note, items: poDraftItems, actor: getActorPayload() });
      poDraftItems = []; await refreshFromBackend(); renderApp(); showToast(`${res.id} diterbitkan.`, 'success');
    } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  const total = poDraftItems.reduce((s, d) => s + d.qty * d.buyPrice, 0);
  const id = `PO-${getTodayISO().replace(/-/g, '').slice(0, 6)}-${String(DB.purchaseOrders.length + 1).padStart(3, '0')}`;
  DB.purchaseOrders.push({ id, date: getTodayISO(), supplierId: sup.id, supplierName: sup.name, createdBy: currentUser.name, status: 'Dikirim', note, receivedDate: null, receivedNote: '', items: poDraftItems.map(d => ({ ...d })), total });
  poDraftItems = []; saveDB(); addAuditLog('Pengadaan', 'Buat PO', `${id} ke ${sup.name}.`);
  renderApp(); showToast(`${id} berhasil diterbitkan.`, 'success');
}

function previewPODocument(poId) {
  const po = DB.purchaseOrders.find(p => p.id === poId); if (!po) return;
  const rows = po.items.map((it, idx) => `<tr style="border-bottom:1px solid #ddd;"><td style="padding:7px;">${idx + 1}</td><td style="padding:7px;">${escapeHTML(it.code)}</td><td style="padding:7px;">${escapeHTML(it.name)}</td><td style="padding:7px;text-align:right;">${it.qty}</td><td style="padding:7px;text-align:right;">${formatRp(it.buyPrice)}</td><td style="padding:7px;text-align:right;font-weight:700;">${formatRp(it.qty * it.buyPrice)}</td></tr>`).join('');
  const htmlDoc = `<div style="font-family:Inter,sans-serif;padding:24px;background:#fff;color:#111;"><h2 style="margin:0;">TOKO BERKAH — PURCHASE ORDER</h2><p style="font-size:12px;color:#555;">${escapeHTML(po.id)} · ${formatShortDate(po.date)} · ${escapeHTML(po.supplierName)}</p><table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:14px;"><thead><tr style="background:#f3f4f6;"><th style="padding:7px;text-align:left;">No</th><th style="padding:7px;text-align:left;">Kode</th><th style="padding:7px;text-align:left;">Nama</th><th style="padding:7px;text-align:right;">Qty</th><th style="padding:7px;text-align:right;">Harga</th><th style="padding:7px;text-align:right;">Subtotal</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="5" style="padding:8px;text-align:right;font-weight:700;">TOTAL</td><td style="padding:8px;text-align:right;font-weight:700;">${formatRp(po.total)}</td></tr></tfoot></table></div>`;
  openPrintPreviewModal(`Dokumen ${po.id}`, htmlDoc, () => {
    if (!window.jspdf || !window.jspdf.jsPDF) return;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    doc.setFont('helvetica', 'bold'); doc.setFontSize(14); doc.text('TOKO BERKAH — PURCHASE ORDER', 14, 16);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text(`${po.id} | ${formatShortDate(po.date)} | ${po.supplierName}`, 14, 23);
    doc.autoTable({ startY: 29, head: [['No', 'Kode', 'Nama', 'Qty', 'Harga', 'Subtotal']], body: po.items.map((it, idx) => [idx + 1, it.code, it.name, it.qty, formatRp(it.buyPrice), formatRp(it.qty * it.buyPrice)]), foot: [['', '', '', '', 'TOTAL', formatRp(po.total)]], theme: 'grid', headStyles: { fillColor: [45, 106, 79] } });
    doc.save(`${po.id}.pdf`);
  });
}

function renderReceivingHTML() {
  const pending = DB.purchaseOrders.filter(p => p.status !== 'Diterima');
  const done = DB.purchaseOrders.filter(p => p.status === 'Diterima');
  return `
    <div class="space-y-5">
      <div class="riq-card overflow-hidden">
        <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08]"><h2 class="text-[17px] font-bold">PO Menunggu Verifikasi Fisik</h2></div>
        <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>No. PO</th><th>Tanggal</th><th>Supplier</th><th class="text-right">Jenis</th><th>Status</th><th class="text-right">Aksi</th></tr></thead><tbody>
          ${pending.map(po => `<tr><td class="font-bold tabular-nums">${escapeHTML(po.id)}</td><td class="tabular-nums">${formatShortDate(po.date)}</td><td>${escapeHTML(po.supplierName)}</td><td class="text-right tabular-nums">${po.items.length}</td><td>${po.status === 'Komplain' ? `<span class="status-pill pill-red">Komplain</span>` : `<span class="status-pill pill-purple">Menunggu</span>`}</td><td class="text-right"><button type="button" onclick="openVerifyPOModal('${po.id}')" class="tbl-btn tbl-btn-primary">Verifikasi</button></td></tr>`).join('') || '<tr><td colspan="6" class="text-center py-8 text-[#5F6560]">Tidak ada PO menunggu verifikasi.</td></tr>'}
        </tbody></table></div>
      </div>
      <div class="riq-card overflow-hidden">
        <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08]"><h2 class="text-[17px] font-bold">Riwayat Penerimaan Selesai</h2></div>
        <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>No. PO</th><th>Tgl. Diterima</th><th>Supplier</th><th class="text-right">Total</th><th>Catatan</th></tr></thead><tbody>
          ${done.slice().reverse().map(po => `<tr><td class="font-bold tabular-nums">${escapeHTML(po.id)}</td><td class="tabular-nums">${formatShortDate(po.receivedDate || po.date)}</td><td>${escapeHTML(po.supplierName)}</td><td class="text-right font-bold tabular-nums">${formatRp(po.total)}</td><td class="text-xs text-[#5F6560] dark:text-[#B5BFB8]">${escapeHTML(po.receivedNote || 'Sesuai PO')}</td></tr>`).join('') || '<tr><td colspan="5" class="text-center py-8 text-[#5F6560]">Belum ada riwayat.</td></tr>'}
        </tbody></table></div>
      </div>
    </div>
  `;
}

function openVerifyPOModal(poId) {
  const po = DB.purchaseOrders.find(p => p.id === poId); if (!po) return;
  openModal(
    `Verifikasi ${po.id}`,
    `<form id="verify-po-form" class="space-y-4" onsubmit="submitVerifyPO(event, '${po.id}')">
      <div class="space-y-2">${po.items.map((it, idx) => `<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl glass-surface-soft"><div class="min-w-0 flex-1"><div class="text-xs font-bold truncate">${escapeHTML(it.name)}</div><div class="text-[11px] opacity-65">Dipesan: ${it.qty}</div></div><input id="vpo-qty-${idx}" type="number" min="0" value="${it.qty}" class="erp-input w-20 py-1.5 text-center tabular-nums text-xs" /></div>`).join('')}</div>
      <div><label class="block text-xs font-semibold mb-1.5">Catatan Faktur</label><input id="vpo-note" type="text" class="erp-input" placeholder="Sesuai faktur..." /></div>
    </form>`,
    `<button type="button" onclick="closeModal()" class="px-4 py-2 text-xs font-semibold btn-ghost">Batal</button>
     <button type="submit" form="verify-po-form" class="px-4 py-2 text-xs font-semibold btn-forest">Konfirmasi</button>`,
    'max-w-lg'
  );
}

async function submitVerifyPO(e, poId) {
  e.preventDefault();
  const po = DB.purchaseOrders.find(p => p.id === poId); if (!po) return;
  const receivedQtys = po.items.map((_, idx) => Number(document.getElementById(`vpo-qty-${idx}`)?.value ?? 0));
  const note = document.getElementById('vpo-note')?.value.trim() || '';
  if (API_MODE) {
    try {
      const res = await apiRequest(`/api/purchase-orders/${poId}/verify`, 'POST', { receivedQtys, note, actor: getActorPayload() });
      await refreshFromBackend(); closeModal(); renderApp();
      showToast(res.status === 'Diterima' ? 'PO diverifikasi, stok bertambah!' : 'PO ditunda (Komplain).', res.status === 'Diterima' ? 'success' : 'warning');
    } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  const mismatch = po.items.filter((it, idx) => receivedQtys[idx] !== it.qty);
  if (mismatch.length) {
    po.status = 'Komplain'; po.receivedNote = `Selisih jumlah fisik. ${note}`;
    saveDB(); closeModal(); renderApp(); showToast('Selisih ditemukan, PO ditunda.', 'warning'); return;
  }
  po.items.forEach(it => { const m = DB.items.find(x => x.id === it.itemId); if (m) m.stock += it.qty; });
  po.status = 'Diterima'; po.receivedDate = getTodayISO(); po.receivedNote = note || 'Lengkap sesuai PO.';
  saveDB(); addAuditLog('Penerimaan', 'Verifikasi PO', `${po.id} diterima lengkap.`);
  closeModal(); renderApp(); showToast('Stok berhasil ditambah otomatis!', 'success');
}

// -----------------------------------------------------------------------
// 14. RIWAYAT NOTA, LAPORAN (PDF/CSV), AUDIT TRAIL, & REKONSILIASI
// -----------------------------------------------------------------------
let salesHistorySearch = '';
let salesHistoryStart = '';
let salesHistoryEnd = '';

function renderSalesHistoryHTML() {
  const q = salesHistorySearch.trim().toLowerCase();
  const filtered = DB.sales.slice().reverse().filter(s => {
    if (salesHistoryStart && s.date < salesHistoryStart) return false;
    if (salesHistoryEnd && s.date > salesHistoryEnd) return false;
    if (!q) return true;
    return s.id.toLowerCase().includes(q)
      || s.customer.toLowerCase().includes(q)
      || s.paymentMethod.toLowerCase().includes(q);
  });
  const rows = filtered.map(s => `
    <tr>
      <td class="font-bold tabular-nums">${escapeHTML(s.id)}</td>
      <td class="tabular-nums text-[#5F6560] dark:text-[#9FA8A2]">${formatShortDate(s.date)} ${escapeHTML(s.time)}</td>
      <td>${escapeHTML(s.customer)}</td>
      <td>${getMethodPillHTML(s.paymentMethod)}</td>
      <td class="text-right tabular-nums">${s.items.reduce((a, b) => a + b.qty, 0)} item</td>
      <td class="text-right font-bold tabular-nums">${formatRp(s.total)}</td>
      <td class="text-right"><button type="button" onclick="showReceiptModal('${s.id}')" class="tbl-btn tbl-btn-primary">Lihat & Cetak</button></td>
    </tr>
  `).join('') || '<tr><td colspan="7" class="text-center py-8 text-[#5F6560]">Tidak ada nota yang sesuai filter.</td></tr>';
  return `
    <div class="riq-card overflow-hidden">
      <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08] space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div><h2 class="text-[18px] font-bold">Riwayat Nota Kasir</h2><p class="text-[12.5px] text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">Cari nota berdasarkan nomor nota, pelanggan, atau tanggal, lalu cetak ulang / unduh PDF.</p></div>
          <span class="text-xs font-semibold tabular-nums text-[#5F6560]">${filtered.length} dari ${DB.sales.length} nota</span>
        </div>
        <div class="flex flex-wrap items-center gap-2.5">
          <input type="text" value="${escapeHTML(salesHistorySearch)}" oninput="salesHistorySearch=this.value; renderApp();" placeholder="Cari nomor nota (TRX-...) atau pelanggan..." class="erp-input max-w-xs" />
          <input type="date" value="${escapeHTML(salesHistoryStart)}" onchange="salesHistoryStart=this.value; renderApp();" class="erp-input w-auto tabular-nums" title="Tanggal mulai" />
          <span class="text-xs text-[#5F6560]">s.d.</span>
          <input type="date" value="${escapeHTML(salesHistoryEnd)}" onchange="salesHistoryEnd=this.value; renderApp();" class="erp-input w-auto tabular-nums" title="Tanggal akhir" />
          ${(salesHistorySearch || salesHistoryStart || salesHistoryEnd) ? `<button type="button" onclick="salesHistorySearch=''; salesHistoryStart=''; salesHistoryEnd=''; renderApp();" class="px-3 py-2 text-xs font-semibold btn-ghost">Reset</button>` : ''}
        </div>
      </div>
      <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>No. Nota</th><th>Waktu</th><th>Pelanggan</th><th>Metode</th><th class="text-right">Qty</th><th class="text-right">Total</th><th class="text-right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>
  `;
}

let reportType = 'sales';
let reportStart = getOffsetDateISO(30);
let reportEnd = getTodayISO();

function getReportDataset() {
  if (reportType === 'sales') {
    const list = DB.sales.filter(s => (!reportStart || s.date >= reportStart) && (!reportEnd || s.date <= reportEnd));
    const rev = list.reduce((a, s) => a + s.total, 0);
    const hpp = list.reduce((a, s) => a + s.totalCost, 0);
    return {
      title: 'Laporan Penjualan & Laba Rugi',
      period: `${formatShortDate(reportStart)} s.d. ${formatShortDate(reportEnd)}`,
      summary: [
        { label: 'Total Transaksi', value: `${list.length} nota`, tone: 'dark' },
        { label: 'Total Pendapatan', value: formatRp(rev), tone: 'normal' },
        { label: 'Total HPP', value: formatRp(hpp), tone: 'normal' },
        { label: 'Laba Kotor', value: formatRp(rev - hpp), tone: 'green' }
      ],
      headers: ['No. Nota', 'Tanggal', 'Pelanggan', 'Metode', 'Pendapatan', 'HPP', 'Laba'],
      rightCols: [4, 5, 6],
      rows: list.map(s => [s.id, `${formatShortDate(s.date)} ${s.time}`, s.customer, s.paymentMethod, formatRp(s.total), formatRp(s.totalCost), formatRp(s.total - s.totalCost)]),
      rawRows: list.map(s => [s.id, `${s.date} ${s.time}`, s.customer, s.paymentMethod, s.total, s.totalCost, s.total - s.totalCost]),
      foot: ['TOTAL', '', '', `${list.length} nota`, formatRp(rev), formatRp(hpp), formatRp(rev - hpp)]
    };
  }
  if (reportType === 'po') {
    const list = DB.purchaseOrders.filter(p => (!reportStart || p.date >= reportStart) && (!reportEnd || p.date <= reportEnd));
    const tot = list.reduce((a, p) => a + p.total, 0);
    return {
      title: 'Laporan Pengadaan (PO)',
      period: `${formatShortDate(reportStart)} s.d. ${formatShortDate(reportEnd)}`,
      summary: [
        { label: 'Total PO', value: `${list.length} PO`, tone: 'dark' },
        { label: 'Diterima', value: `${list.filter(p => p.status === 'Diterima').length} PO`, tone: 'green' },
        { label: 'Menunggu/Komplain', value: `${list.filter(p => p.status !== 'Diterima').length} PO`, tone: 'cream' },
        { label: 'Total Nilai', value: formatRp(tot), tone: 'normal' }
      ],
      headers: ['Nomor PO', 'Tanggal', 'Supplier', 'Item', 'Status', 'Total'],
      rightCols: [3, 5],
      rows: list.map(p => [p.id, formatShortDate(p.date), p.supplierName, `${p.items.length}`, p.status, formatRp(p.total)]),
      rawRows: list.map(p => [p.id, p.date, p.supplierName, p.items.length, p.status, p.total]),
      foot: ['TOTAL', '', '', `${list.length}`, '', formatRp(tot)]
    };
  }
  const list = DB.items.filter(i => i.active);
  const unit = list.reduce((a, i) => a + i.stock, 0);
  const aset = list.reduce((a, i) => a + i.stock * i.buyPrice, 0);
  const low = list.filter(i => i.stock <= i.minStock).length;
  return {
    title: 'Laporan Persediaan & Aset',
    period: `Per ${formatShortDate(getTodayISO())}`,
    summary: [
      { label: 'SKU Aktif', value: `${list.length} SKU`, tone: 'dark' },
      { label: 'Total Unit', value: `${unit} unit`, tone: 'normal' },
      { label: 'Perlu Restock', value: `${low} SKU`, tone: 'cream' },
      { label: 'Nilai Aset', value: formatRp(aset), tone: 'green' }
    ],
    headers: ['SKU', 'Nama Barang', 'Kategori', 'Stok', 'Min.', 'Harga Beli', 'Nilai Aset'],
    rightCols: [3, 4, 5, 6],
    rows: list.map(i => [i.code, i.name, i.category, String(i.stock), String(i.minStock), formatRp(i.buyPrice), formatRp(i.stock * i.buyPrice)]),
    rawRows: list.map(i => [i.code, i.name, i.category, i.stock, i.minStock, i.buyPrice, i.stock * i.buyPrice]),
    foot: ['TOTAL', `${list.length} SKU`, '', `${unit}`, '', '', formatRp(aset)]
  };
}

function renderReportsHTML() {
  const ds = getReportDataset();
  return `
    <div class="space-y-5">
      <div class="riq-card p-6 flex flex-wrap items-end justify-between gap-4">
        <div class="flex flex-wrap items-end gap-3 flex-1">
          <div class="min-w-[210px]">
            <label class="block text-xs font-semibold mb-1.5">Jenis Laporan</label>
            <select onchange="reportType=this.value; renderApp();" class="erp-input">
              <option value="sales" ${reportType === 'sales' ? 'selected' : ''}>Penjualan & Laba Rugi</option>
              <option value="po" ${reportType === 'po' ? 'selected' : ''}>Pengadaan (PO)</option>
              <option value="inventory" ${reportType === 'inventory' ? 'selected' : ''}>Persediaan & Aset</option>
            </select>
          </div>
          ${reportType !== 'inventory' ? `
            <div><label class="block text-xs font-semibold mb-1.5">Dari</label><input type="date" value="${escapeHTML(reportStart)}" onchange="reportStart=this.value; renderApp();" class="erp-input tabular-nums" /></div>
            <div><label class="block text-xs font-semibold mb-1.5">Sampai</label><input type="date" value="${escapeHTML(reportEnd)}" onchange="reportEnd=this.value; renderApp();" class="erp-input tabular-nums" /></div>
          ` : ''}
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="exportReportCSV()" class="px-4 py-2.5 text-xs btn-ghost">Ekspor CSV</button>
          <button type="button" onclick="exportReportPDF()" class="px-4 py-2.5 text-xs btn-obsidian">Unduh PDF</button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        ${ds.summary.map(c => `<div class="${c.tone === 'dark' ? 'riq-card-dark' : c.tone === 'cream' ? 'riq-card-cream' : 'riq-card'} p-5"><div class="text-xs opacity-75">${escapeHTML(c.label)}</div><div class="mt-2 text-2xl font-extrabold tabular-nums ${c.tone === 'green' ? 'text-[#2D6A4F] dark:text-[#74C69D]' : ''}">${escapeHTML(c.value)}</div></div>`).join('')}
      </div>

      <div class="riq-card overflow-hidden">
        <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
          <div><h2 class="text-[17px] font-bold">${escapeHTML(ds.title)}</h2><p class="text-xs text-[#5F6560] dark:text-[#9FA8A2] mt-0.5">${escapeHTML(ds.period)}</p></div>
          <span class="text-xs font-semibold tabular-nums text-[#5F6560]">${ds.rows.length} baris</span>
        </div>
        <div class="overflow-x-auto"><table class="erp-table">
          <thead><tr>${ds.headers.map((h, i) => `<th class="${ds.rightCols.includes(i) ? 'text-right' : ''}">${escapeHTML(h)}</th>`).join('')}</tr></thead>
          <tbody>${ds.rows.map(r => `<tr>${r.map((cell, i) => `<td class="${ds.rightCols.includes(i) ? 'text-right tabular-nums' : ''} ${i === 0 ? 'font-bold' : ''}">${escapeHTML(cell)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${ds.headers.length}" class="text-center py-8 text-[#5F6560]">Tidak ada data.</td></tr>`}</tbody>
          ${ds.rows.length ? `<tfoot><tr class="font-bold border-t border-black/[0.10] dark:border-white/[0.12]">${ds.foot.map((c, i) => `<td class="px-4 py-3 ${ds.rightCols.includes(i) ? 'text-right tabular-nums' : ''}">${escapeHTML(c)}</td>`).join('')}</tr></tfoot>` : ''}
        </table></div>
      </div>
    </div>
  `;
}

function exportReportCSV() {
  const ds = getReportDataset();
  if (!ds.rawRows.length) { showToast('Tidak ada data untuk diekspor.', 'warning'); return; }
  const esc = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
  const csv = [ds.headers.map(esc).join(','), ...ds.rawRows.map(r => r.map(esc).join(','))].join('\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a'); a.href = url; a.download = `laporan_${reportType}_${getTodayISO()}.csv`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast('CSV berhasil diunduh.', 'success');
}

function exportReportPDF() {
  const ds = getReportDataset();
  if (!window.jspdf || !window.jspdf.jsPDF) { showToast('Library PDF belum siap.', 'warning'); return; }
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text('TOKO BERKAH', 14, 16);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text('Suku Cadang Elektronik, Bulakamba', 14, 21.5);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text(ds.title, 283, 16, { align: 'right' });
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text(ds.period, 283, 21.5, { align: 'right' });
    const colStyles = {}; ds.rightCols.forEach(idx => { colStyles[idx] = { halign: 'right' }; });
    doc.autoTable({ startY: 28, head: [ds.headers], body: ds.rows.length ? ds.rows : [['Tidak ada data.']], foot: ds.rows.length ? [ds.foot] : undefined, theme: 'grid', headStyles: { fillColor: [45, 106, 79] }, columnStyles: colStyles });
    doc.save(`laporan_${reportType}_${getTodayISO()}.pdf`);
    showToast('PDF laporan berhasil diunduh.', 'success');
  } catch (err) { showToast('Gagal membuat PDF.', 'error'); }
}

let auditSearchTerm = '';
let auditModuleFilter = 'Semua';

function renderAuditHTML() {
  const modules = ['Semua', ...Array.from(new Set(DB.auditLogs.map(l => l.module)))];
  const q = auditSearchTerm.trim().toLowerCase();
  const filtered = DB.auditLogs.filter(l => (auditModuleFilter === 'Semua' || l.module === auditModuleFilter) && (!q || l.user.toLowerCase().includes(q) || l.action.toLowerCase().includes(q) || l.detail.toLowerCase().includes(q))).slice().sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)));
  return `
    <div class="riq-card overflow-hidden">
      <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <input type="text" value="${escapeHTML(auditSearchTerm)}" oninput="auditSearchTerm=this.value; renderApp();" placeholder="Cari petugas, aksi, detail..." class="erp-input max-w-xs" />
          <select onchange="auditModuleFilter=this.value; renderApp();" class="erp-input w-auto">${modules.map(m => `<option value="${escapeHTML(m)}" ${auditModuleFilter === m ? 'selected' : ''}>${m === 'Semua' ? 'Semua Modul' : escapeHTML(m)}</option>`).join('')}</select>
        </div>
        <span class="text-xs font-semibold tabular-nums text-[#5F6560] dark:text-[#B5BFB8]">${filtered.length} log (Read-Only)</span>
      </div>
      <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>ID</th><th>Waktu</th><th>Petugas</th><th>Modul</th><th>Aksi</th><th>Rincian</th></tr></thead><tbody>
        ${filtered.map(l => `<tr><td class="tabular-nums font-semibold text-[#5F6560] dark:text-[#B5BFB8]">${escapeHTML(l.id)}</td><td class="tabular-nums whitespace-nowrap">${escapeHTML(l.timestamp)}</td><td><div class="flex items-center gap-2.5">${getPersonAvatarBadgeHTML('sm')}<div class="min-w-0"><div class="font-bold">${escapeHTML(l.user)}</div><div class="text-[11px] opacity-65">${escapeHTML(l.role)}</div></div></div></td><td><span class="role-tag">${escapeHTML(l.module)}</span></td><td class="font-semibold whitespace-nowrap">${escapeHTML(l.action)}</td><td class="text-xs text-[#4A504C] dark:text-[#C8D0CA]">${escapeHTML(l.detail)}</td></tr>`).join('') || '<tr><td colspan="6" class="text-center py-8 text-[#5F6560]">Tidak ada log.</td></tr>'}
      </tbody></table></div>
    </div>
  `;
}

let reconDate = getTodayISO();

function renderReconciliationHTML() {
  const daySales = DB.sales.filter(s => s.date === reconDate);
  const sysCash = daySales.filter(s => s.paymentMethod === 'Tunai').reduce((a, s) => a + s.total, 0);
  const sysNonCash = daySales.filter(s => s.paymentMethod !== 'Tunai').reduce((a, s) => a + s.total, 0);
  const sysTotal = sysCash + sysNonCash;
  return `
    <div class="space-y-5">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div class="lg:col-span-2 riq-card p-6 space-y-4">
          <h2 class="text-[17px] font-bold">Ringkasan Sistem</h2>
          <div><label class="block text-xs font-semibold mb-1.5">Tanggal</label><input type="date" value="${escapeHTML(reconDate)}" onchange="reconDate=this.value; renderApp();" class="erp-input tabular-nums" /></div>
          <div class="space-y-2 text-[13px] pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
            <div class="flex justify-between"><span class="opacity-70">Nota Tercatat</span><strong class="tabular-nums">${daySales.length}</strong></div>
            <div class="flex justify-between"><span class="opacity-70">Tunai</span><strong class="tabular-nums">${formatRp(sysCash)}</strong></div>
            <div class="flex justify-between"><span class="opacity-70">Non-Tunai</span><strong class="tabular-nums">${formatRp(sysNonCash)}</strong></div>
            <div class="flex justify-between pt-2 border-t border-black/[0.06] dark:border-white/[0.08] text-base"><strong>Total Sistem</strong><strong class="text-[#2D6A4F] dark:text-[#74C69D] tabular-nums">${formatRp(sysTotal)}</strong></div>
          </div>
        </div>
        <div class="lg:col-span-3 riq-card p-6 space-y-4">
          <h2 class="text-[17px] font-bold">Verifikasi Kas Fisik</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div><label class="block text-xs font-semibold mb-1.5">Tunai Fisik (Rp)</label><input id="rek-cash" type="number" min="0" value="${sysCash}" oninput="updateReconDiff(${sysTotal})" class="erp-input tabular-nums" /></div>
            <div><label class="block text-xs font-semibold mb-1.5">QRIS / Transfer Bank Masuk (Rp)</label><input id="rek-noncash" type="number" min="0" value="${sysNonCash}" oninput="updateReconDiff(${sysTotal})" class="erp-input tabular-nums" /></div>
          </div>
          <div><label class="block text-xs font-semibold mb-1.5">Catatan</label><input id="rek-note" type="text" class="erp-input" placeholder="Catatan pemeriksaan..." /></div>
          <div class="rounded-2xl glass-surface-soft p-4 flex flex-wrap items-center justify-between gap-3">
            <div><div class="text-[11px] opacity-70">Selisih (Fisik - Sistem)</div><div id="rek-diff-preview" class="text-lg font-extrabold text-[#2D6A4F] dark:text-[#74C69D] tabular-nums">Rp 0 (Sesuai)</div></div>
            <button type="button" onclick="saveReconciliation(${sysCash}, ${sysNonCash})" class="px-5 py-3 text-xs btn-forest">Sahkan Rekonsiliasi</button>
          </div>
        </div>
      </div>
      <div class="riq-card overflow-hidden">
        <div class="p-6 border-b border-black/[0.06] dark:border-white/[0.08]"><h2 class="text-[17px] font-bold">Arsip Rekonsiliasi</h2></div>
        <div class="overflow-x-auto"><table class="erp-table"><thead><tr><th>ID</th><th>Tanggal</th><th>Petugas</th><th class="text-right">Sistem</th><th class="text-right">Fisik</th><th>Status</th><th>Catatan</th></tr></thead><tbody>
          ${DB.reconciliations.slice().reverse().map(r => `<tr><td class="font-bold tabular-nums">${escapeHTML(r.id)}</td><td class="tabular-nums">${formatShortDate(r.date)}</td><td>${escapeHTML(r.officer)}</td><td class="text-right tabular-nums">${formatRp(r.systemCash + r.systemNonCash)}</td><td class="text-right font-bold tabular-nums">${formatRp(r.actualCash + r.actualNonCash)}</td><td>${r.status === 'Sesuai' ? `<span class="status-pill pill-green">Sesuai</span>` : `<span class="status-pill pill-red">Selisih ${formatRp(r.diff)}</span>`}</td><td class="text-xs opacity-75">${escapeHTML(r.note || '-')}</td></tr>`).join('') || '<tr><td colspan="7" class="text-center py-8 text-[#5F6560]">Belum ada arsip.</td></tr>'}
        </tbody></table></div>
      </div>
    </div>
  `;
}

function updateReconDiff(sysTotal) {
  const c = Number(document.getElementById('rek-cash')?.value || 0);
  const nc = Number(document.getElementById('rek-noncash')?.value || 0);
  const diff = (c + nc) - sysTotal;
  const el = document.getElementById('rek-diff-preview');
  if (el) {
    el.textContent = diff === 0 ? 'Rp 0 (Sesuai)' : `${formatRp(diff)} (${diff > 0 ? 'Lebih' : 'Kurang'})`;
    el.className = `text-lg font-extrabold tabular-nums ${diff === 0 ? 'text-[#2D6A4F] dark:text-[#74C69D]' : 'text-[#C22B2B]'}`;
  }
}

async function saveReconciliation(sysCash, sysNonCash) {
  const actualCash = Number(document.getElementById('rek-cash').value || 0);
  const actualNonCash = Number(document.getElementById('rek-noncash').value || 0);
  const note = document.getElementById('rek-note').value.trim();
  if (API_MODE) {
    try {
      const res = await apiRequest('/api/reconciliations', 'POST', { date: reconDate, systemCash: sysCash, systemNonCash: sysNonCash, actualCash, actualNonCash, note, actor: getActorPayload() });
      await refreshFromBackend(); renderApp();
      showToast(res.diff === 0 ? 'Rekonsiliasi sesuai!' : `Selisih ${formatRp(res.diff)} dicatat.`, res.diff === 0 ? 'success' : 'warning');
    } catch (err) { showToast(err.message, 'error'); }
    return;
  }
  const diff = (actualCash + actualNonCash) - (sysCash + sysNonCash);
  const status = diff === 0 ? 'Sesuai' : 'Selisih';
  const id = `REK-${getTodayISO().replace(/-/g, '').slice(0, 6)}-${String(DB.reconciliations.length + 1).padStart(3, '0')}`;
  DB.reconciliations.push({ id, date: reconDate, recordedAt: `${getTodayISO()}`, officer: currentUser.name, systemCash: sysCash, systemNonCash: sysNonCash, actualCash, actualNonCash, diff, status, note: note || (diff === 0 ? 'Cocok.' : 'Selisih dicatat.') });
  saveDB(); addAuditLog('Rekonsiliasi', 'Sahkan', `${id} berstatus ${status}.`);
  renderApp(); showToast(diff === 0 ? `${id} disahkan (Sesuai)!` : `Selisih ${formatRp(diff)} dicatat.`, diff === 0 ? 'success' : 'warning');
}

// -----------------------------------------------------------------------
// 15. INISIALISASI AMAN (LANGSUNG TAMPIL TANPA LAYAR KOSONG)
// -----------------------------------------------------------------------
function bootApp() {
  try {
    updateThemeUI();
    loadDB();
    initInteractiveMascot();

    let restored = null;
    try {
      const sid = sessionStorage.getItem(SESSION_KEY);
      if (sid) restored = DB.users.find(u => u.id === sid && u.active) || null;
    } catch (e) {}

    if (restored) {
      currentUser = restored;
      activePage = ROLE_META[restored.role].defaultPage;
      document.getElementById('login-view').classList.add('hidden');
      document.getElementById('app-view').classList.remove('hidden');
      renderApp();
    } else {
      document.getElementById('login-view').classList.remove('hidden');
      document.getElementById('app-view').classList.add('hidden');
      requestAnimationFrame(() => {
        positionDemoGlider(document.querySelector('#demo-chips .demo-chip.is-active'), false);
      });
    }

    // Cek backend MySQL secara asynchronous di background (tidak pernah memblok layar!)
    detectAndSyncBackend().then(online => {
      if (online && currentUser) renderApp();
    }).catch(() => {});
  } catch (err) {
    console.error('Boot error:', err);
    const lv = document.getElementById('login-view');
    if (lv) lv.classList.remove('hidden');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootApp);
} else {
  bootApp();
}