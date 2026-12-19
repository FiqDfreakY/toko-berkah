'use strict';

const STORAGE_KEY = 'toko_berkah_erp_v5';
const SESSION_KEY = 'toko_berkah_session_v5';

// -------------------------------------------------------------------------
// 1. DATA DEMO AWAL (Mewakili Suku Cadang Elektronik Toko Berkah, Bulakamba)
// -------------------------------------------------------------------------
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
        changeAmount: 20000,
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
        paidAmount: 98500,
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
      { id: 'LOG-001', timestamp: `${d3} 09:00`, user: 'Budi Santoso', role: 'Bagian Inventaris', module: 'Pengadaan', action: 'Buat PO', detail: 'Menerbitkan PO-202612-001 ke CV Mitra Elektronika Semarang (Rp 370.000).' },
      { id: 'LOG-002', timestamp: `${d2} 13:10`, user: 'Budi Santoso', role: 'Bagian Inventaris', module: 'Penerimaan', action: 'Verifikasi PO', detail: 'PO-202612-001 diterima sesuai faktur #FKT-8821; stok diperbarui otomatis.' },
      { id: 'LOG-003', timestamp: `${d1} 17:15`, user: 'Rina Wulandari', role: 'Adm. & Keuangan', module: 'Rekonsiliasi', action: 'Sahkan Rekonsiliasi', detail: `Rekonsiliasi harian ${d1} berstatus Sesuai (Selisih Rp 0).` },
      { id: 'LOG-004', timestamp: `${d0} 08:30`, user: 'H. Ahmad Berkah', role: 'Pemilik Toko', module: 'Manajemen User', action: 'Nonaktifkan Akun', detail: 'Menonaktifkan akun kasir_lama (Dedi Pratama).' },
      { id: 'LOG-005', timestamp: `${d0} 11:28`, user: 'Siti Aminah', role: 'Kasir', module: 'Penjualan (POS)', action: 'Transaksi Selesai', detail: 'TRX-202612-006 sebesar Rp 98.000 (QRIS); stok terpotong otomatis.' }
    ]
  };
}

// State Global
let DB = null;
let currentUser = null;
let activePage = 'dashboard';
let posCart = [];
let poDraftItems = [];
let API_MODE = false; // Otomatis true saat dijalankan lewat server.js (MySQL)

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
  if (window.location.protocol === 'file:') return false;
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

// -------------------------------------------------------------------------
// 2. KONFIGURASI RBAC & UTILITAS FORMAT
// -------------------------------------------------------------------------
const ROLE_META = {
  pemilik: {
    label: 'Pemilik Toko',
    defaultPage: 'dashboard',
    menus: [
      { id: 'dashboard', label: 'Dashboard Ringkasan', icon: 'grid' },
      { id: 'users', label: 'Manajemen Pengguna', icon: 'users' },
      { id: 'reports', label: 'Laporan & Ekspor', icon: 'chart' },
      { id: 'audit', label: 'Riwayat Aktivitas', icon: 'clock' }
    ]
  },
  inventaris: {
    label: 'Bagian Inventaris',
    defaultPage: 'dashboard',
    menus: [
      { id: 'dashboard', label: 'Dashboard Ringkasan', icon: 'grid' },
      { id: 'items', label: 'Master Data Barang', icon: 'box' },
      { id: 'suppliers', label: 'Data Supplier', icon: 'truck' },
      { id: 'minstock', label: 'Pantau Stok Minimum', icon: 'alert' },
      { id: 'po', label: 'Purchase Order (PO)', icon: 'file' },
      { id: 'receiving', label: 'Penerimaan Barang', icon: 'check-box' }
    ]
  },
  kasir: {
    label: 'Kasir',
    defaultPage: 'pos',
    menus: [
      { id: 'pos', label: 'Kasir (Point of Sale)', icon: 'cart' },
      { id: 'sales-history', label: 'Riwayat Nota Kasir', icon: 'receipt' }
    ]
  },
  keuangan: {
    label: 'Adm. & Keuangan',
    defaultPage: 'dashboard',
    menus: [
      { id: 'dashboard', label: 'Dashboard Ringkasan', icon: 'grid' },
      { id: 'reports', label: 'Laporan & Ekspor', icon: 'chart' },
      { id: 'reconciliation', label: 'Rekonsiliasi Transaksi', icon: 'scale' }
    ]
  }
};

const PAGE_META = {
  dashboard: { title: 'Dashboard Ringkasan', subtitle: 'Pantauan kinerja penjualan, persediaan, dan aktivitas operasional' },
  users: { title: 'Manajemen Pengguna', subtitle: 'Pengaturan akun petugas dan pembagian hak akses berbasis peran (UC-02)' },
  items: { title: 'Master Data Barang', subtitle: 'Katalog suku cadang terpusat yang tersinkronisasi ke kasir & pengadaan (UC-03)' },
  suppliers: { title: 'Data Supplier', subtitle: 'Daftar distributor dan pemasok suku cadang Toko Berkah (UC-04)' },
  minstock: { title: 'Pantau Stok Minimum', subtitle: 'Deteksi otomatis suku cadang yang mencapai ambang batas restock (UC-05)' },
  po: { title: 'Purchase Order (PO)', subtitle: 'Penerbitan dokumen pemesanan barang kepada supplier (UC-06)' },
  receiving: { title: 'Penerimaan & Verifikasi Barang', subtitle: 'Pencocokan fisik kiriman dengan PO untuk pembaruan stok otomatis (UC-07)' },
  pos: { title: 'Kasir (Point of Sale)', subtitle: 'Pencarian stok real-time, transaksi penjualan, dan cetak nota 2 rangkap (UC-08 & UC-09)' },
  'sales-history': { title: 'Riwayat Nota Kasir', subtitle: 'Daftar transaksi penjualan tercatat dan cetak ulang struk rangkap 2' },
  reports: { title: 'Laporan & Ekspor', subtitle: 'Laporan penjualan, laba rugi, pengadaan, dan persediaan otomatis (UC-10)' },
  audit: { title: 'Riwayat Aktivitas (Audit Trail)', subtitle: 'Rekam jejak seluruh perubahan data dan aktivitas pengguna (UC-11)' },
  reconciliation: { title: 'Rekonsiliasi Transaksi', subtitle: 'Pencocokan penerimaan kas fisik & non-tunai terhadap data sistem (UC-12)' }
};

function formatRp(num) {
  const n = Number(num) || 0;
  const sign = n < 0 ? '-' : '';
  return sign + 'Rp ' + Math.abs(Math.round(n)).toLocaleString('id-ID');
}

function formatShortDate(iso) {
  if (!iso) return '-';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
}

function formatDayMonth(iso) {
  const parts = iso.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1]}`;
}

function getInitials(name) {
  return String(name || 'TB').split(' ').filter(Boolean).slice(0, 2).map(s => s[0].toUpperCase()).join('');
}

function getRoleAvatar(role) {
  const cls = 'w-4 h-4';
  const personIcon = `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 20a7 7 0 0114 0"/></svg>`;
  const map = {
    pemilik: { bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200', icon: personIcon },
    inventaris: { bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200', icon: personIcon },
    kasir: { bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200', icon: personIcon },
    keuangan: { bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200', icon: personIcon }
  };
  return map[role] || { bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200', icon: personIcon };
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

function getNavIcon(name) {
  const cls = 'w-[18px] h-[18px] flex-shrink-0';
  const icons = {
    grid: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    users: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1"/><circle cx="10" cy="7" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 20v-1a3.5 3.5 0 00-2.6-3.4M16.5 3.6a3.5 3.5 0 010 6.8"/></svg>`,
    box: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.3 8.2L12 13l8.7-4.8M12 22V13"/></svg>`,
    truck: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6h11v10H3zM14 9h4l3 3v4h-7V9z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
    alert: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.3 3.9L2.8 17a2 2 0 001.7 3h15a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>`,
    file: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h4M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"/></svg>`,
    'check-box': `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 11l3 3L21 5"/><path stroke-linecap="round" stroke-linejoin="round" d="M20 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h10"/></svg>`,
    cart: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4h2l2.4 11h11.2l2-8H6.5"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/></svg>`,
    receipt: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zm3 5h6m-6 4h6m-6 4h4"/></svg>`,
    chart: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19h16M7 15v-4m5 4V7m5 8v-6"/></svg>`,
    clock: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3 2"/></svg>`,
    scale: `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18m-7-4h14M6 7l-3 6h6L6 7zm12 0l-3 6h6l-3-6zM5 7h14"/></svg>`
  };
  return icons[name] || icons.grid;
}

// -------------------------------------------------------------------------
// 3. SISTEM TEMA (DARK MODE) & NOTIFIKASI TOAST
// -------------------------------------------------------------------------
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
    <span class="toast-icon toast-icon-${type}">${iconMap[type] || iconMap.info}</span>
    <span class="toast-msg">${escapeHTML(message)}</span>
    <button type="button" class="toast-close" aria-label="Tutup notifikasi">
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

  toast.querySelector('.toast-close').addEventListener('click', dismiss);
  toast.addEventListener('mouseenter', () => clearTimeout(timer));
  toast.addEventListener('mouseleave', () => startTimer(1600));

  container.appendChild(toast);
  startTimer(3200);
}

// -------------------------------------------------------------------------
// 4. MODAL UTILITY & CUSTOM ANIMATED DROPDOWN ENHANCER
// -------------------------------------------------------------------------
function openModal(title, bodyHTML, footerHTML, maxWidthClass = 'max-w-lg') {
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  box.className = `modal-panel bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl w-full ${maxWidthClass} overflow-hidden my-auto`;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHTML;
  document.getElementById('modal-footer').innerHTML = footerHTML || '';
  overlay.classList.remove('hidden');
  enhanceCustomSelects(document.getElementById('modal-body'));
}

function closeModal() {
  closeAllCustomSelects(true);
  document.getElementById('modal-overlay').classList.add('hidden');
}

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
      }, 130);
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
        menu.classList.add('open-up');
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

document.addEventListener('click', () => closeAllCustomSelects(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllCustomSelects(false);
});
window.addEventListener('resize', () => closeAllCustomSelects(true));
window.addEventListener('scroll', (e) => {
  if (activeCustomSelect && activeCustomSelect.menu && !activeCustomSelect.menu.contains(e.target)) {
    closeAllCustomSelects(true);
  }
}, true);

document.getElementById('modal-overlay').addEventListener('click', (e) => {
  if (e.target.id === 'modal-overlay') closeModal();
});

function confirmResetDemo() {
  openModal(
    'Reset Data Demo',
    `<p class="text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">Seluruh data barang, transaksi kasir, purchase order, pengguna, dan riwayat aktivitas akan dikembalikan ke data awal demo. Lanjutkan?</p>`,
    `<button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Batal</button>
     <button type="button" onclick="executeResetDemo()" class="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white">Ya, Reset Data</button>`,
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

// -------------------------------------------------------------------------
// 5. OTENTIKASI (UC-01 LOGIN & LOGOUT)
// -------------------------------------------------------------------------
let openingTimer = null;

function playAppOpening({ title = 'TOKO BERKAH', subtitle = 'Suku Cadang Elektronik, Bulakamba', duration = 880, onMid = null, onDone = null } = {}) {
  const el = document.getElementById('app-opening');
  if (!el) {
    if (onMid) onMid();
    if (onDone) onDone();
    return;
  }

  clearTimeout(openingTimer);
  const titleEl = document.getElementById('opening-title');
  const subEl = document.getElementById('opening-subtitle');
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = subtitle;

  el.classList.remove('is-hidden', 'is-leaving', 'is-active');
  void el.offsetWidth;
  el.classList.add('is-active');

  setTimeout(() => {
    if (typeof onMid === 'function') onMid();
  }, 140);

  openingTimer = setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => {
      el.classList.add('is-hidden');
      el.classList.remove('is-active', 'is-leaving');
      if (typeof onDone === 'function') onDone();
    }, 350);
  }, duration);
}

function togglePasswordVisibility() {
  const input = document.getElementById('login-password');
  const btn = document.getElementById('pwd-toggle-btn');
  if (!input || !btn) return;
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
  btn.setAttribute('aria-label', isPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
  btn.innerHTML = isPassword
    ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18"/></svg>`
    : `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/><circle cx="12" cy="12" r="3"/></svg>`;
}

function fillDemo(username, password, chipEl) {
  document.getElementById('login-username').value = username;
  document.getElementById('login-password').value = password;
  document.getElementById('login-error').classList.add('hidden');

  document.querySelectorAll('.demo-chip').forEach(el => {
    el.classList.remove('bg-blue-600', 'text-white', 'dark:bg-blue-600', 'dark:text-white');
    el.classList.add('bg-slate-100', 'dark:bg-slate-800/80', 'text-slate-700', 'dark:text-slate-300');
  });
  if (chipEl) {
    chipEl.classList.remove('bg-slate-100', 'dark:bg-slate-800/80', 'text-slate-700', 'dark:text-slate-300');
    chipEl.classList.add('bg-blue-600', 'text-white', 'dark:bg-blue-600', 'dark:text-white');
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const errBox = document.getElementById('login-error');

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
      errBox.textContent = 'Username atau kata sandi tidak sesuai. Silakan periksa kembali.';
      errBox.classList.remove('hidden');
      showToast('Login gagal: kredensial tidak valid.', 'error');
      return;
    }
    if (!found.active) {
      errBox.textContent = `Akses ditolak. Akun "${found.username}" berstatus Nonaktif. Hubungi Pemilik Toko.`;
      errBox.classList.remove('hidden');
      showToast('Akses ditolak: akun pengguna sedang dinonaktifkan.', 'warning');
      return;
    }
    addAuditLog('Otentikasi', 'Login Berhasil', `${found.name} (${ROLE_META[found.role].label}) masuk ke sistem.`);
  }

  errBox.classList.add('hidden');
  currentUser = found;
  try { sessionStorage.setItem(SESSION_KEY, found.id); } catch (e) {}

  activePage = ROLE_META[found.role].defaultPage;
  playAppOpening({
    title: `Halo, ${found.name}`,
    subtitle: ROLE_META[found.role].label,
    duration: 900,
    onMid: () => {
      stopLogin3D();
      document.getElementById('login-view').classList.add('hidden');
      document.getElementById('app-view').classList.remove('hidden');
      renderApp();
    }
  });
}

function handleLogout() {
  if (currentUser && !API_MODE) {
    addAuditLog('Otentikasi', 'Logout', `${currentUser.name} keluar dari sistem.`);
  }
  currentUser = null;
  posCart = [];
  poDraftItems = [];
  try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  document.getElementById('app-view').classList.add('hidden');
  document.getElementById('login-view').classList.remove('hidden');
  document.getElementById('login-password').value = '';
  startLogin3D();
  showToast('Anda telah keluar dari sistem.', 'info');
}

function toggleMobileSidebar(open) {
  const sidebar = document.getElementById('app-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (!sidebar || !backdrop) return;
  if (open) {
    sidebar.classList.remove('-translate-x-full');
    backdrop.classList.remove('hidden');
  } else {
    sidebar.classList.add('-translate-x-full');
    backdrop.classList.add('hidden');
  }
}

function navigateTo(pageId) {
  const allowed = ROLE_META[currentUser.role].menus.map(m => m.id);
  if (!allowed.includes(pageId)) {
    showToast('Anda tidak memiliki hak akses ke modul tersebut.', 'warning');
    return;
  }
  activePage = pageId;
  toggleMobileSidebar(false);
  renderApp();
}

function handleStockPillClick() {
  if (!currentUser) return;
  if (currentUser.role === 'inventaris') {
    navigateTo('minstock');
  } else if (currentUser.role === 'pemilik' || currentUser.role === 'keuangan') {
    reportType = 'inventory';
    navigateTo('reports');
  }
}

// -------------------------------------------------------------------------
// 6. RENDER UTAMA WORKSPACE & NAVIGASI
// -------------------------------------------------------------------------
function renderApp() {
  if (!currentUser) return;
  closeAllCustomSelects(true);

  const roleInfo = ROLE_META[currentUser.role];
  const avatarInfo = getRoleAvatar(currentUser.role);
  const avatarEl = document.getElementById('user-avatar');
  avatarEl.className = `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${avatarInfo.bg}`;
  avatarEl.innerHTML = avatarInfo.icon;
  document.getElementById('user-fullname').textContent = currentUser.name;
  document.getElementById('user-role-label').textContent = roleInfo.label;

  const now = new Date();
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  document.getElementById('topbar-date').textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

  const lowItems = getLowStockItems();
  const pill = document.getElementById('topbar-stock-pill');
  const pillText = document.getElementById('topbar-stock-text');
  if (lowItems.length > 0 && currentUser.role !== 'kasir') {
    pill.classList.remove('hidden');
    pill.classList.add('inline-flex');
    pillText.textContent = `${lowItems.length} stok menipis`;
  } else {
    pill.classList.add('hidden');
    pill.classList.remove('inline-flex');
  }

  const navEl = document.getElementById('sidebar-nav');
  navEl.innerHTML = roleInfo.menus.map(m => {
    const isActive = activePage === m.id;
    const badge = m.id === 'minstock' && lowItems.length > 0
      ? `<span class="ml-auto px-1.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 tabular-nums">${lowItems.length}</span>`
      : '';
    return `
      <button type="button" onclick="navigateTo('${m.id}')" class="nav-item ${isActive ? 'active' : ''}">
        ${getNavIcon(m.icon)}
        <span class="truncate">${escapeHTML(m.label)}</span>
        ${badge}
      </button>
    `;
  }).join('');

  const meta = PAGE_META[activePage] || PAGE_META.dashboard;
  document.getElementById('page-title').textContent = meta.title;
  document.getElementById('page-subtitle').textContent = meta.subtitle;

  const main = document.getElementById('main-content');
  let html = '';
  if (activePage === 'dashboard') html = renderDashboardHTML();
  else if (activePage === 'users') html = renderUsersHTML();
  else if (activePage === 'items') html = renderItemsHTML();
  else if (activePage === 'suppliers') html = renderSuppliersHTML();
  else if (activePage === 'minstock') html = renderMinStockHTML();
  else if (activePage === 'po') html = renderPOHTML();
  else if (activePage === 'receiving') html = renderReceivingHTML();
  else if (activePage === 'pos') html = renderPOSHTML();
  else if (activePage === 'sales-history') html = renderSalesHistoryHTML();
  else if (activePage === 'reports') html = renderReportsHTML();
  else if (activePage === 'audit') html = renderAuditHTML();
  else if (activePage === 'reconciliation') html = renderReconciliationHTML();

  main.innerHTML = `<div class="page-enter">${html}</div>`;
  enhanceCustomSelects(main);
}

// -------------------------------------------------------------------------
// 7. MODUL DASHBOARD RINGKASAN (GRAFIK 7 HARI + KPI)
// -------------------------------------------------------------------------
function renderDashboardHTML() {
  const today = getTodayISO();
  const todaySales = DB.sales.filter(s => s.date === today);
  const revToday = todaySales.reduce((a, s) => a + s.total, 0);
  const costToday = todaySales.reduce((a, s) => a + s.totalCost, 0);
  const profitToday = revToday - costToday;

  const activeItems = DB.items.filter(i => i.active);
  const assetVal = activeItems.reduce((a, i) => a + i.stock * i.buyPrice, 0);
  const lowItems = getLowStockItems();
  const outCount = lowItems.filter(i => i.stock <= 0).length;
  const thinCount = lowItems.length - outCount;

  const days7 = [];
  for (let k = 6; k >= 0; k--) {
    const iso = getOffsetDateISO(k);
    const total = DB.sales.filter(s => s.date === iso).reduce((a, s) => a + s.total, 0);
    days7.push({ iso, label: formatDayMonth(iso), total });
  }
  const maxDay = Math.max(...days7.map(d => d.total), 100000);
  const total7Days = days7.reduce((a, d) => a + d.total, 0);

  const barsHTML = days7.map((d, idx) => {
    const pct = d.total > 0 ? Math.max(10, Math.round((d.total / maxDay) * 100)) : 3;
    const shortVal = d.total > 0 ? `${Math.round(d.total / 1000)}rb` : '—';
    const isZero = d.total === 0;
    return `
      <div class="chart-col relative flex-1 flex flex-col items-center h-full justify-end group">
        <div class="chart-tooltip absolute -top-9 left-1/2 z-20 px-2.5 py-1 rounded-md bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-medium whitespace-nowrap shadow-lg tabular-nums">
          ${d.label}: ${formatRp(d.total)}
        </div>
        <div class="text-[11px] font-medium mb-1.5 px-1 rounded bg-white/90 dark:bg-[#111827]/90 relative z-10 tabular-nums ${isZero ? 'text-slate-400' : 'text-slate-600 dark:text-slate-300'}">${shortVal}</div>
        <div class="w-full max-w-[34px] flex-1 flex items-end">
          <div class="chart-bar-fill w-full rounded-t-md ${isZero ? 'bg-slate-200 dark:bg-slate-800' : 'bg-blue-600 dark:bg-blue-500'}"
               style="height:${pct}%; animation-delay:${idx * 55}ms;"></div>
        </div>
        <div class="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">${d.label}</div>
      </div>
    `;
  }).join('');

  const recentSales = DB.sales.slice().reverse().slice(0, 5).map(s => `
    <div class="py-3 flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 last:border-none">
      <div class="min-w-0">
        <div class="text-[13px] font-semibold text-slate-900 dark:text-slate-100 tabular-nums truncate">${escapeHTML(s.id)}</div>
        <div class="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">${escapeHTML(s.customer)} — ${escapeHTML(s.paymentMethod)}</div>
      </div>
      <div class="text-right flex-shrink-0">
        <div class="text-[13px] font-semibold text-slate-900 dark:text-white tabular-nums">${formatRp(s.total)}</div>
        <div class="text-[11px] text-slate-400 tabular-nums">${formatShortDate(s.date)}</div>
      </div>
    </div>
  `).join('');

  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
      <div class="kpi-card bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5" style="animation-delay:0ms">
        <div class="text-xs font-medium text-slate-500 dark:text-slate-400">Penjualan Hari Ini</div>
        <div class="mt-2 text-2xl font-bold text-slate-900 dark:text-white tabular-nums tracking-tight">${formatRp(revToday)}</div>
        <div class="mt-1.5 text-[12px] text-slate-500 dark:text-slate-400 tabular-nums">${todaySales.length} transaksi tercatat hari ini</div>
      </div>

      <div class="kpi-card bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5" style="animation-delay:60ms">
        <div class="text-xs font-medium text-slate-500 dark:text-slate-400">Estimasi Laba Kotor</div>
        <div class="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums tracking-tight">${formatRp(profitToday)}</div>
        <div class="mt-1.5 text-[12px] text-slate-500 dark:text-slate-400 tabular-nums">HPP hari ini: ${formatRp(costToday)}</div>
      </div>

      <div class="kpi-card bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5" style="animation-delay:120ms">
        <div class="text-xs font-medium text-slate-500 dark:text-slate-400">Nilai Aset Persediaan</div>
        <div class="mt-2 text-2xl font-bold text-slate-900 dark:text-white tabular-nums tracking-tight">${formatRp(assetVal)}</div>
        <div class="mt-1.5 text-[12px] text-slate-500 dark:text-slate-400 tabular-nums">${activeItems.length} SKU aktif tersedia</div>
      </div>

      <div class="kpi-card bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5" style="animation-delay:180ms">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-500 dark:text-slate-400">Item Perlu Restock</span>
          ${lowItems.length > 0 ? `<button type="button" onclick="handleStockPillClick()" class="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline">Detail</button>` : ''}
        </div>
        <div class="mt-2 text-2xl font-bold tabular-nums tracking-tight ${lowItems.length > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}">${lowItems.length} Item</div>
        <div class="mt-1.5 text-[12px] text-slate-500 dark:text-slate-400 tabular-nums">${outCount} habis, ${thinCount} menipis</div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-8 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5">
        <div class="flex flex-wrap items-start justify-between gap-3 mb-6">
          <div>
            <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Tren Penjualan 7 Hari Terakhir</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Akumulasi nominal transaksi harian dari kasir</p>
          </div>
          <div class="text-right">
            <div class="text-[11px] text-slate-500 dark:text-slate-400">Total 7 Hari</div>
            <div class="text-[15px] font-bold text-slate-900 dark:text-white tabular-nums">${formatRp(total7Days)}</div>
          </div>
        </div>
        <div class="relative h-[230px] pt-6">
          <div class="absolute inset-x-0 top-6 bottom-7 flex flex-col justify-between pointer-events-none">
            <div class="chart-gridline w-full"></div>
            <div class="chart-gridline w-full"></div>
            <div class="chart-gridline w-full"></div>
            <div class="border-t border-slate-200 dark:border-slate-800 w-full"></div>
          </div>
          <div class="relative z-10 h-full flex items-end gap-2 sm:gap-4 px-1 sm:px-3">
            ${barsHTML}
          </div>
        </div>
      </div>

      <div class="lg:col-span-4 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 flex flex-col">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Transaksi Terbaru</h2>
          <span class="text-xs text-slate-400 tabular-nums">${DB.sales.length} total</span>
        </div>
        <div class="flex-1 divide-y divide-slate-100 dark:divide-slate-800/80">
          ${recentSales || '<p class="text-xs text-slate-400 py-8 text-center">Belum ada transaksi.</p>'}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------------------
// 8. MODUL MANAJEMEN PENGGUNA (UC-02)
// -------------------------------------------------------------------------
function renderUsersHTML() {
  const rows = DB.users.map(u => {
    const isSelf = currentUser && u.id === currentUser.id;
    const av = getRoleAvatar(u.role);
    const statusPill = u.active
      ? `<span class="status-pill pill-green"><span class="status-dot"></span>Aktif</span>`
      : `<span class="status-pill pill-red"><span class="status-dot"></span>Nonaktif</span>`;
    const statusAction = isSelf
      ? `<span class="tbl-muted-slot">Sesi Aktif</span>`
      : u.active
        ? `<button type="button" onclick="toggleUserStatus('${u.id}')" class="tbl-btn tbl-btn-danger">Nonaktifkan</button>`
        : `<button type="button" onclick="toggleUserStatus('${u.id}')" class="tbl-btn tbl-btn-success">Aktifkan</button>`;

    return `
      <tr>
        <td class="text-slate-500 dark:text-slate-400 tabular-nums font-medium">${escapeHTML(u.id)}</td>
        <td>
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${av.bg}">${av.icon}</span>
            <span class="font-medium text-slate-900 dark:text-slate-100">${escapeHTML(u.name)}</span>
          </div>
        </td>
        <td class="text-slate-600 dark:text-slate-300">${escapeHTML(u.username)}</td>
        <td><span class="role-tag">${escapeHTML(ROLE_META[u.role]?.label || u.role)}</span></td>
        <td>${statusPill}</td>
        <td class="text-right">
          <div class="tbl-actions">
            <button type="button" onclick="openUserModal('${u.id}')" class="tbl-btn tbl-btn-neutral">Ubah</button>
            ${statusAction}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Daftar Akun Petugas</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Setiap perubahan hak akses tercatat otomatis pada riwayat aktivitas.</p>
        </div>
        <button type="button" onclick="openUserModal(null)" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
          + Tambah Pengguna
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Lengkap</th>
              <th>Username</th>
              <th>Peran</th>
              <th>Status</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openUserModal(userId) {
  const user = userId ? DB.users.find(u => u.id === userId) : null;
  const body = `
    <form id="user-form" class="space-y-3.5" onsubmit="saveUserForm(event, '${user ? user.id : ''}')">
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nama Lengkap</label>
        <input id="uf-name" type="text" value="${escapeHTML(user ? user.name : '')}" class="erp-input" required />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Username</label>
        <input id="uf-username" type="text" value="${escapeHTML(user ? user.username : '')}" class="erp-input" required />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Kata Sandi ${user ? '<span class="text-slate-400 font-normal">(kosongkan jika tidak diubah)</span>' : ''}</label>
        <input id="uf-password" type="password" class="erp-input" ${user ? '' : 'required minlength="4"'} placeholder="Minimal 4 karakter" />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Peran & Hak Akses</label>
        <select id="uf-role" class="erp-input">
          <option value="pemilik" ${user && user.role === 'pemilik' ? 'selected' : ''}>Pemilik Toko</option>
          <option value="inventaris" ${user && user.role === 'inventaris' ? 'selected' : ''}>Bagian Inventaris</option>
          <option value="kasir" ${!user || user.role === 'kasir' ? 'selected' : ''}>Kasir</option>
          <option value="keuangan" ${user && user.role === 'keuangan' ? 'selected' : ''}>Adm. & Keuangan</option>
        </select>
      </div>
    </form>
  `;
  const footer = `
    <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Batal</button>
    <button type="submit" form="user-form" class="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white">${user ? 'Simpan Perubahan' : 'Buat Akun'}</button>
  `;
  openModal(user ? `Ubah Akun — ${user.username}` : 'Tambah Pengguna Baru', body, footer, 'max-w-md');
}

async function saveUserForm(event, userId) {
  event.preventDefault();
  const name = document.getElementById('uf-name').value.trim();
  const username = document.getElementById('uf-username').value.trim();
  const password = document.getElementById('uf-password').value;
  const role = document.getElementById('uf-role').value;
  if (!name || !username) return;

  if (API_MODE) {
    try {
      if (userId) {
        await apiRequest(`/api/users/${userId}`, 'PUT', { name, username, password, role, actor: getActorPayload() });
      } else {
        await apiRequest('/api/users', 'POST', { name, username, password, role, actor: getActorPayload() });
      }
      await refreshFromBackend();
      closeModal();
      renderApp();
      showToast(userId ? 'Data akun berhasil diperbarui.' : 'Akun petugas baru berhasil dibuat.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const dup = DB.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.id !== userId);
  if (dup) {
    showToast('Username sudah digunakan oleh petugas lain.', 'error');
    return;
  }

  if (userId) {
    const u = DB.users.find(x => x.id === userId);
    if (!u) return;
    u.name = name;
    u.username = username;
    if (password && password.length >= 4) u.password = password;
    u.role = role;
    saveDB();
    addAuditLog('Manajemen User', 'Ubah Akun', `Memperbarui akun ${username} (${ROLE_META[role].label}).`);
    showToast(`Akun ${username} berhasil diperbarui.`, 'success');
  } else {
    const id = 'USR-' + String(DB.users.length + 1).padStart(2, '0');
    DB.users.push({ id, name, username, password, role, active: true });
    saveDB();
    addAuditLog('Manajemen User', 'Tambah Akun', `Menambahkan akun ${username} (${ROLE_META[role].label}).`);
    showToast(`Akun ${username} berhasil ditambahkan.`, 'success');
  }
  closeModal();
  renderApp();
}

async function toggleUserStatus(userId) {
  if (API_MODE) {
    try {
      const res = await apiRequest(`/api/users/${userId}/toggle`, 'PATCH', { actor: getActorPayload() });
      await refreshFromBackend();
      renderApp();
      showToast(`Status akun diperbarui menjadi ${res.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  u.active = !u.active;
  saveDB();
  addAuditLog('Manajemen User', u.active ? 'Aktifkan Akun' : 'Nonaktifkan Akun', `Status akun ${u.username} diubah menjadi ${u.active ? 'Aktif' : 'Nonaktif'}.`);
  renderApp();
  showToast(`Akun ${u.username} kini berstatus ${u.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
}

// -------------------------------------------------------------------------
// 9. MODUL MASTER DATA BARANG (UC-03)
// -------------------------------------------------------------------------
let itemSearchTerm = '';
let itemStatusFilter = 'all';

function renderItemsHTML() {
  const q = itemSearchTerm.trim().toLowerCase();
  const filtered = DB.items.filter(i => {
    const matchQ = !q || i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
    const matchS = itemStatusFilter === 'all' || (itemStatusFilter === 'active' && i.active) || (itemStatusFilter === 'inactive' && !i.active);
    return matchQ && matchS;
  });

  const rows = filtered.map(i => {
    const stockBadge = !i.active
      ? `<span class="status-pill pill-red"><span class="status-dot"></span>Nonaktif</span>`
      : i.stock <= 0
        ? `<span class="status-pill pill-red tabular-nums"><span class="status-dot"></span>Habis (0)</span>`
        : i.stock <= i.minStock
          ? `<span class="status-pill pill-amber tabular-nums"><span class="status-dot"></span>${i.stock} / Min ${i.minStock}</span>`
          : `<span class="status-pill pill-green tabular-nums"><span class="status-dot"></span>${i.stock} unit</span>`;

    const statusAction = i.active
      ? `<button type="button" onclick="toggleItemStatus('${i.id}')" class="tbl-btn tbl-btn-danger">Nonaktifkan</button>`
      : `<button type="button" onclick="toggleItemStatus('${i.id}')" class="tbl-btn tbl-btn-success">Aktifkan</button>`;

    return `
      <tr>
        <td class="text-slate-500 dark:text-slate-400 tabular-nums font-medium">${escapeHTML(i.code)}</td>
        <td>
          <div class="font-medium text-slate-900 dark:text-slate-100">${escapeHTML(i.name)}</div>
          <div class="text-[11.5px] text-slate-400">${escapeHTML(i.category)}</div>
        </td>
        <td class="text-right tabular-nums text-slate-600 dark:text-slate-300">${formatRp(i.buyPrice)}</td>
        <td class="text-right tabular-nums font-semibold text-slate-900 dark:text-white">${formatRp(i.sellPrice)}</td>
        <td>${stockBadge}</td>
        <td class="text-right">
          <div class="tbl-actions">
            <button type="button" onclick="openItemModal('${i.id}')" class="tbl-btn tbl-btn-neutral">Ubah</button>
            ${statusAction}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <input type="text" value="${escapeHTML(itemSearchTerm)}" oninput="itemSearchTerm = this.value; renderApp();" placeholder="Cari nama, kode SKU, atau kategori..." class="erp-input max-w-xs" />
          <select onchange="itemStatusFilter = this.value; renderApp();" class="erp-input w-auto">
            <option value="all" ${itemStatusFilter === 'all' ? 'selected' : ''}>Semua Status</option>
            <option value="active" ${itemStatusFilter === 'active' ? 'selected' : ''}>Aktif</option>
            <option value="inactive" ${itemStatusFilter === 'inactive' ? 'selected' : ''}>Nonaktif</option>
          </select>
        </div>
        <button type="button" onclick="openItemModal(null)" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
          + Tambah Barang
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>Kode SKU</th>
              <th>Nama Barang & Kategori</th>
              <th class="text-right">Harga Beli</th>
              <th class="text-right">Harga Jual</th>
              <th>Status Stok</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="6" class="text-center py-8 text-slate-400">Tidak ada barang yang sesuai filter.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openItemModal(itemId) {
  const item = itemId ? DB.items.find(i => i.id === itemId) : null;
  const body = `
    <form id="item-form" class="space-y-3.5" onsubmit="saveItemForm(event, '${item ? item.id : ''}')">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Kode Barang (SKU)</label>
          <input id="if-code" type="text" value="${escapeHTML(item ? item.code : '')}" class="erp-input uppercase" placeholder="Misal: IC-NE555" required />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Kategori</label>
          <input id="if-cat" type="text" value="${escapeHTML(item ? item.category : 'Komponen Pasif')}" class="erp-input" required />
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nama Suku Cadang</label>
        <input id="if-name" type="text" value="${escapeHTML(item ? item.name : '')}" class="erp-input" required />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Harga Beli (Rp)</label>
          <input id="if-buy" type="number" min="0" value="${item ? item.buyPrice : 0}" class="erp-input tabular-nums" required />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Harga Jual (Rp)</label>
          <input id="if-sell" type="number" min="0" value="${item ? item.sellPrice : 0}" class="erp-input tabular-nums" required />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Stok Saat Ini</label>
          <input id="if-stock" type="number" min="0" value="${item ? item.stock : 0}" class="erp-input tabular-nums" required />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Batas Stok Minimum</label>
          <input id="if-min" type="number" min="0" value="${item ? item.minStock : 5}" class="erp-input tabular-nums" required />
        </div>
      </div>
    </form>
  `;
  const footer = `
    <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Batal</button>
    <button type="submit" form="item-form" class="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white">${item ? 'Simpan & Sinkronkan' : 'Tambah Barang'}</button>
  `;
  openModal(item ? `Ubah Barang — ${item.code}` : 'Tambah Suku Cadang Baru', body, footer, 'max-w-lg');
}

async function saveItemForm(event, itemId) {
  event.preventDefault();
  const payload = {
    code: document.getElementById('if-code').value.trim().toUpperCase(),
    category: document.getElementById('if-cat').value.trim(),
    name: document.getElementById('if-name').value.trim(),
    buyPrice: Number(document.getElementById('if-buy').value || 0),
    sellPrice: Number(document.getElementById('if-sell').value || 0),
    stock: Number(document.getElementById('if-stock').value || 0),
    minStock: Number(document.getElementById('if-min').value || 0)
  };
  if (!payload.code || !payload.name) return;

  if (API_MODE) {
    try {
      if (itemId) {
        await apiRequest(`/api/items/${itemId}`, 'PUT', { ...payload, actor: getActorPayload() });
      } else {
        await apiRequest('/api/items', 'POST', { ...payload, actor: getActorPayload() });
      }
      await refreshFromBackend();
      closeModal();
      renderApp();
      showToast('Data barang tersimpan & tersinkronisasi.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const dup = DB.items.find(i => i.code.toUpperCase() === payload.code && i.id !== itemId);
  if (dup) {
    showToast(`Kode SKU ${payload.code} sudah digunakan.`, 'error');
    return;
  }

  if (itemId) {
    const it = DB.items.find(i => i.id === itemId);
    if (!it) return;
    Object.assign(it, payload);
    saveDB();
    addAuditLog('Master Barang', 'Ubah Barang', `Memperbarui ${payload.code} (${payload.name}); tersinkronisasi ke POS.`);
    showToast(`${payload.code} diperbarui & tersinkron ke kasir.`, 'success');
  } else {
    const id = 'BRG-' + String(DB.items.length + 1).padStart(3, '0');
    DB.items.push({ id, ...payload, active: true });
    saveDB();
    addAuditLog('Master Barang', 'Tambah Barang', `Menambahkan ${payload.code} (${payload.name}) stok awal ${payload.stock}.`);
    showToast(`${payload.code} berhasil ditambahkan.`, 'success');
  }
  closeModal();
  renderApp();
}

async function toggleItemStatus(itemId) {
  if (API_MODE) {
    try {
      const res = await apiRequest(`/api/items/${itemId}/toggle`, 'PATCH', { actor: getActorPayload() });
      await refreshFromBackend();
      renderApp();
      showToast(`Status barang diubah menjadi ${res.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const it = DB.items.find(i => i.id === itemId);
  if (!it) return;
  it.active = !it.active;
  saveDB();
  addAuditLog('Master Barang', it.active ? 'Aktifkan Barang' : 'Nonaktifkan Barang', `Status ${it.code} diubah menjadi ${it.active ? 'Aktif' : 'Nonaktif'}.`);
  renderApp();
  showToast(`${it.code} kini berstatus ${it.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
}

// -------------------------------------------------------------------------
// 10. MODUL DATA SUPPLIER (UC-04)
// -------------------------------------------------------------------------
function renderSuppliersHTML() {
  const rows = DB.suppliers.map(s => {
    const statusPill = s.active
      ? `<span class="status-pill pill-green"><span class="status-dot"></span>Aktif</span>`
      : `<span class="status-pill pill-red"><span class="status-dot"></span>Nonaktif</span>`;
    const statusAction = s.active
      ? `<button type="button" onclick="toggleSupplierStatus('${s.id}')" class="tbl-btn tbl-btn-danger">Nonaktifkan</button>`
      : `<button type="button" onclick="toggleSupplierStatus('${s.id}')" class="tbl-btn tbl-btn-success">Aktifkan</button>`;

    return `
      <tr>
        <td class="text-slate-500 dark:text-slate-400 tabular-nums font-medium">${escapeHTML(s.id)}</td>
        <td>
          <div class="font-medium text-slate-900 dark:text-slate-100">${escapeHTML(s.name)}</div>
          <div class="text-[11.5px] text-slate-400">${escapeHTML(s.category || 'Umum')}</div>
        </td>
        <td class="text-slate-600 dark:text-slate-300 tabular-nums">${escapeHTML(s.contact)}</td>
        <td class="text-slate-500 dark:text-slate-400 text-xs max-w-xs">${escapeHTML(s.address)}</td>
        <td>${statusPill}</td>
        <td class="text-right">
          <div class="tbl-actions">
            <button type="button" onclick="openSupplierModal('${s.id}')" class="tbl-btn tbl-btn-neutral">Ubah</button>
            ${statusAction}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Daftar Distributor & Supplier</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Referensi pemasok aktif untuk penerbitan Purchase Order.</p>
        </div>
        <button type="button" onclick="openSupplierModal(null)" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
          + Tambah Supplier
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Supplier</th>
              <th>Kontak</th>
              <th>Alamat</th>
              <th>Status</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openSupplierModal(supId) {
  const sup = supId ? DB.suppliers.find(s => s.id === supId) : null;
  const body = `
    <form id="sup-form" class="space-y-3.5" onsubmit="saveSupplierForm(event, '${sup ? sup.id : ''}')">
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nama Perusahaan / Supplier</label>
        <input id="sf-name" type="text" value="${escapeHTML(sup ? sup.name : '')}" class="erp-input" required />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Kontak / Telepon / WA</label>
        <input id="sf-contact" type="text" value="${escapeHTML(sup ? sup.contact : '')}" class="erp-input" required />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Spesialisasi Produk</label>
        <input id="sf-cat" type="text" value="${escapeHTML(sup ? sup.category : '')}" class="erp-input" placeholder="Misal: IC, Kapasitor & Modul" />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Alamat Lengkap</label>
        <textarea id="sf-addr" rows="2" class="erp-input" required>${escapeHTML(sup ? sup.address : '')}</textarea>
      </div>
    </form>
  `;
  const footer = `
    <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Batal</button>
    <button type="submit" form="sup-form" class="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white">${sup ? 'Simpan Perubahan' : 'Tambah Supplier'}</button>
  `;
  openModal(sup ? `Ubah Supplier — ${sup.id}` : 'Tambah Supplier Baru', body, footer, 'max-w-md');
}

async function saveSupplierForm(event, supId) {
  event.preventDefault();
  const payload = {
    name: document.getElementById('sf-name').value.trim(),
    contact: document.getElementById('sf-contact').value.trim(),
    category: document.getElementById('sf-cat').value.trim() || 'Umum',
    address: document.getElementById('sf-addr').value.trim()
  };
  if (!payload.name || !payload.contact) return;

  if (API_MODE) {
    try {
      if (supId) {
        await apiRequest(`/api/suppliers/${supId}`, 'PUT', { ...payload, actor: getActorPayload() });
      } else {
        await apiRequest('/api/suppliers', 'POST', { ...payload, actor: getActorPayload() });
      }
      await refreshFromBackend();
      closeModal();
      renderApp();
      showToast('Data supplier berhasil disimpan.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  if (supId) {
    const s = DB.suppliers.find(x => x.id === supId);
    if (!s) return;
    Object.assign(s, payload);
    saveDB();
    addAuditLog('Data Supplier', 'Ubah Supplier', `Memperbarui supplier ${payload.name}.`);
    showToast(`Supplier ${payload.name} diperbarui.`, 'success');
  } else {
    const id = 'SUP-' + String(DB.suppliers.length + 1).padStart(2, '0');
    DB.suppliers.push({ id, ...payload, active: true });
    saveDB();
    addAuditLog('Data Supplier', 'Tambah Supplier', `Menambahkan supplier baru ${payload.name}.`);
    showToast(`Supplier ${payload.name} berhasil ditambahkan.`, 'success');
  }
  closeModal();
  renderApp();
}

async function toggleSupplierStatus(supId) {
  if (API_MODE) {
    try {
      const res = await apiRequest(`/api/suppliers/${supId}/toggle`, 'PATCH', { actor: getActorPayload() });
      await refreshFromBackend();
      renderApp();
      showToast(`Status supplier diubah menjadi ${res.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const s = DB.suppliers.find(x => x.id === supId);
  if (!s) return;
  s.active = !s.active;
  saveDB();
  addAuditLog('Data Supplier', s.active ? 'Aktifkan Supplier' : 'Nonaktifkan Supplier', `Status supplier ${s.name} diubah menjadi ${s.active ? 'Aktif' : 'Nonaktif'}.`);
  renderApp();
  showToast(`${s.name} kini berstatus ${s.active ? 'Aktif' : 'Nonaktif'}.`, 'info');
}
// -------------------------------------------------------------------------
// 11. MODUL PANTAU STOK MINIMUM (UC-05)
// -------------------------------------------------------------------------
function renderMinStockHTML() {
  const lowItems = getLowStockItems();
  const rows = lowItems.map(i => {
    const deficit = Math.max(i.minStock * 2 - i.stock, 5);
    const pill = i.stock <= 0
      ? `<span class="status-pill pill-red"><span class="status-dot"></span>Stok Habis</span>`
      : `<span class="status-pill pill-amber"><span class="status-dot"></span>Menipis</span>`;
    return `
      <tr>
        <td class="text-slate-500 dark:text-slate-400 tabular-nums font-medium">${escapeHTML(i.code)}</td>
        <td>
          <div class="font-medium text-slate-900 dark:text-slate-100">${escapeHTML(i.name)}</div>
          <div class="text-[11.5px] text-slate-400">${escapeHTML(i.category)}</div>
        </td>
        <td class="text-right tabular-nums font-semibold ${i.stock <= 0 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'}">${i.stock}</td>
        <td class="text-right tabular-nums text-slate-500 dark:text-slate-400">${i.minStock}</td>
        <td>${pill}</td>
        <td class="text-right">
          <button type="button" onclick="quickRestockToPO('${i.id}', ${deficit})" class="tbl-btn tbl-btn-primary">Buat PO (+${deficit})</button>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Daftar Barang Mencapai Batas Minimum</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Klik "Buat PO" untuk langsung meneruskan item ke draf Purchase Order.</p>
        </div>
        <span class="status-pill ${lowItems.length > 0 ? 'pill-amber' : 'pill-green'}">
          <span class="status-dot"></span>${lowItems.length > 0 ? `${lowItems.length} item perlu restock` : 'Semua stok aman'}
        </span>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>Kode SKU</th>
              <th>Nama Suku Cadang</th>
              <th class="text-right">Stok Kini</th>
              <th class="text-right">Batas Min.</th>
              <th>Status</th>
              <th class="text-right">Tindak Lanjut</th>
            </tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="6" class="text-center py-10 text-emerald-600 dark:text-emerald-400 font-medium">Seluruh persediaan berada di atas batas minimum.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

function quickRestockToPO(itemId, suggestedQty) {
  const it = DB.items.find(i => i.id === itemId);
  if (!it) return;
  const existing = poDraftItems.find(d => d.itemId === itemId);
  if (existing) existing.qty += suggestedQty;
  else poDraftItems.push({ itemId: it.id, code: it.code, name: it.name, qty: suggestedQty, buyPrice: it.buyPrice });
  navigateTo('po');
  showToast(`${it.code} (${suggestedQty} unit) ditambahkan ke draf PO.`, 'info');
}

// -------------------------------------------------------------------------
// 12. MODUL PURCHASE ORDER (UC-06)
// -------------------------------------------------------------------------
function renderPOHTML() {
  const activeSuppliers = DB.suppliers.filter(s => s.active);
  const activeItems = DB.items.filter(i => i.active);
  const draftTotal = poDraftItems.reduce((s, d) => s + d.qty * d.buyPrice, 0);

  const draftRows = poDraftItems.map((d, idx) => `
    <div class="py-2.5 flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 last:border-none text-xs">
      <div class="min-w-0 flex-1">
        <div class="font-medium text-slate-900 dark:text-slate-100 truncate">${escapeHTML(d.name)}</div>
        <div class="text-slate-400 tabular-nums">${escapeHTML(d.code)} — ${formatRp(d.buyPrice)}</div>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0">
        <input type="number" min="1" value="${d.qty}" onchange="updatePODraftQty(${idx}, this.value)" class="erp-input w-16 py-1 px-2 text-center tabular-nums text-xs" />
        <span class="w-24 text-right font-semibold tabular-nums text-slate-900 dark:text-white">${formatRp(d.qty * d.buyPrice)}</span>
        <button type="button" onclick="removePODraftItem(${idx})" class="text-rose-500 hover:text-rose-600 p-1" aria-label="Hapus item">&times;</button>
      </div>
    </div>
  `).join('');

  const poRows = DB.purchaseOrders.slice().reverse().map(po => {
    const pill = po.status === 'Diterima'
      ? `<span class="status-pill pill-green"><span class="status-dot"></span>Diterima</span>`
      : po.status === 'Komplain'
        ? `<span class="status-pill pill-red"><span class="status-dot"></span>Komplain</span>`
        : `<span class="status-pill pill-blue"><span class="status-dot"></span>Dikirim</span>`;
    return `
      <tr>
        <td class="font-medium text-slate-900 dark:text-slate-100 tabular-nums">${escapeHTML(po.id)}</td>
        <td class="text-slate-500 dark:text-slate-400 tabular-nums">${formatShortDate(po.date)}</td>
        <td class="text-slate-800 dark:text-slate-200">${escapeHTML(po.supplierName)}</td>
        <td class="text-right tabular-nums">${po.items.length} jenis</td>
        <td class="text-right tabular-nums font-semibold text-slate-900 dark:text-white">${formatRp(po.total)}</td>
        <td>${pill}</td>
        <td class="text-right">
          <button type="button" onclick="previewPODocument('${po.id}')" class="tbl-btn tbl-btn-primary">Cetak PO</button>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
      <div class="lg:col-span-5 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Buat Purchase Order Baru</h2>
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Pilih Supplier</label>
          <select id="po-supplier" class="erp-input">
            ${activeSuppliers.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="grid grid-cols-12 gap-2 items-end">
          <div class="col-span-7">
            <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Pilih Suku Cadang</label>
            <select id="po-item-select" class="erp-input">
              ${activeItems.map(i => `<option value="${i.id}">${escapeHTML(i.code)} — ${escapeHTML(i.name)}</option>`).join('')}
            </select>
          </div>
          <div class="col-span-2">
            <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Qty</label>
            <input id="po-item-qty" type="number" min="1" value="10" class="erp-input tabular-nums px-2 text-center" />
          </div>
          <div class="col-span-3">
            <button type="button" onclick="addPODraftItem()" class="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-xs font-semibold transition-colors">Tambah</button>
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Catatan Pemesanan</label>
          <input id="po-note" type="text" class="erp-input" placeholder="Misal: Mohon kirim maksimal 2 hari kerja" />
        </div>
      </div>

      <div class="lg:col-span-7 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Rincian Draf PO</h2>
            ${poDraftItems.length > 0 ? `<button type="button" onclick="poDraftItems=[]; renderApp();" class="text-xs text-rose-500 hover:underline">Bersihkan</button>` : ''}
          </div>
          <div class="my-2 max-h-[210px] overflow-y-auto">
            ${draftRows || '<p class="text-xs text-slate-400 py-8 text-center">Belum ada barang di draf PO. Tambahkan dari panel kiri atau menu Pantau Stok Minimum.</p>'}
          </div>
        </div>
        <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">Estimasi Total Nilai PO</div>
            <div class="text-lg font-bold text-slate-900 dark:text-white tabular-nums">${formatRp(draftTotal)}</div>
          </div>
          <button type="button" onclick="submitPurchaseOrder()" class="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
            Terbitkan & Kirim PO
          </button>
        </div>
      </div>
    </div>

    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80">
        <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Riwayat Purchase Order</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>Nomor PO</th>
              <th>Tanggal</th>
              <th>Supplier</th>
              <th class="text-right">Item</th>
              <th class="text-right">Total Nilai</th>
              <th>Status</th>
              <th class="text-right">Dokumen</th>
            </tr>
          </thead>
          <tbody>${poRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function addPODraftItem() {
  const itemId = document.getElementById('po-item-select')?.value;
  const qty = Math.max(1, Number(document.getElementById('po-item-qty')?.value || 1));
  const it = DB.items.find(i => i.id === itemId);
  if (!it) return;
  const existing = poDraftItems.find(d => d.itemId === itemId);
  if (existing) existing.qty += qty;
  else poDraftItems.push({ itemId: it.id, code: it.code, name: it.name, qty, buyPrice: it.buyPrice });
  renderApp();
}

function updatePODraftQty(idx, val) {
  if (!poDraftItems[idx]) return;
  poDraftItems[idx].qty = Math.max(1, Number(val || 1));
  renderApp();
}

function removePODraftItem(idx) {
  poDraftItems.splice(idx, 1);
  renderApp();
}

async function submitPurchaseOrder() {
  if (poDraftItems.length === 0) {
    showToast('Tambahkan minimal satu barang ke draf PO.', 'warning');
    return;
  }
  const supId = document.getElementById('po-supplier')?.value;
  const sup = DB.suppliers.find(s => s.id === supId);
  const note = document.getElementById('po-note')?.value.trim() || '';
  if (!sup) {
    showToast('Pilih supplier yang valid.', 'error');
    return;
  }

  if (API_MODE) {
    try {
      const res = await apiRequest('/api/purchase-orders', 'POST', {
        supplierId: sup.id,
        supplierName: sup.name,
        note,
        items: poDraftItems,
        actor: getActorPayload()
      });
      poDraftItems = [];
      await refreshFromBackend();
      renderApp();
      showToast(`${res.id} berhasil diterbitkan ke ${sup.name}.`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const total = poDraftItems.reduce((s, d) => s + d.qty * d.buyPrice, 0);
  const id = `PO-${getTodayISO().replace(/-/g, '').slice(0, 6)}-${String(DB.purchaseOrders.length + 1).padStart(3, '0')}`;
  DB.purchaseOrders.push({
    id,
    date: getTodayISO(),
    supplierId: sup.id,
    supplierName: sup.name,
    createdBy: currentUser.name,
    status: 'Dikirim',
    note,
    receivedDate: null,
    receivedNote: '',
    items: poDraftItems.map(d => ({ ...d })),
    total
  });
  poDraftItems = [];
  saveDB();
  addAuditLog('Pengadaan', 'Buat PO', `Menerbitkan ${id} ke ${sup.name} senilai ${formatRp(total)}.`);
  renderApp();
  showToast(`${id} berhasil diterbitkan & dikirim ke supplier.`, 'success');
}

function previewPODocument(poId) {
  const po = DB.purchaseOrders.find(p => p.id === poId);
  if (!po) return;
  const rows = po.items.map((it, idx) => `
    <tr style="border-bottom:1px solid #e2e8f0;">
      <td style="padding:7px 8px;">${idx + 1}</td>
      <td style="padding:7px 8px;">${escapeHTML(it.code)}</td>
      <td style="padding:7px 8px;">${escapeHTML(it.name)}</td>
      <td style="padding:7px 8px;text-align:right;">${it.qty}</td>
      <td style="padding:7px 8px;text-align:right;">${formatRp(it.buyPrice)}</td>
      <td style="padding:7px 8px;text-align:right;font-weight:600;">${formatRp(it.qty * it.buyPrice)}</td>
    </tr>
  `).join('');

  const htmlDoc = `
    <div style="font-family:Inter,sans-serif;max-width:740px;margin:0 auto;padding:24px;background:#ffffff;color:#0f172a;">
      <div style="display:flex;justify-content:space-between;border-bottom:2px solid #0f172a;padding-bottom:12px;margin-bottom:16px;">
        <div>
          <h1 style="font-size:18px;font-weight:700;margin:0;">TOKO BERKAH</h1>
          <p style="font-size:12px;color:#475569;margin:4px 0 0;">Pusat Suku Cadang Elektronik — Bulakamba, Brebes</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:14px;font-weight:700;">PURCHASE ORDER</div>
          <div style="font-size:12px;color:#475569;">${escapeHTML(po.id)}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:16px;">
        <div><strong>Kepada Yth:</strong><br/>${escapeHTML(po.supplierName)}</div>
        <div style="text-align:right;"><strong>Tanggal:</strong> ${formatShortDate(po.date)}<br/><strong>Status:</strong> ${escapeHTML(po.status)}</div>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:16px;">
        <thead><tr style="background:#f1f5f9;border-top:1px solid #cbd5e1;border-bottom:1px solid #cbd5e1;">
          <th style="padding:8px;text-align:left;">No</th>
          <th style="padding:8px;text-align:left;">Kode</th>
          <th style="padding:8px;text-align:left;">Nama Barang</th>
          <th style="padding:8px;text-align:right;">Qty</th>
          <th style="padding:8px;text-align:right;">Harga Satuan</th>
          <th style="padding:8px;text-align:right;">Subtotal</th>
        </tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr style="background:#f8fafc;font-weight:700;">
          <td colspan="5" style="padding:8px;text-align:right;">TOTAL NILAI PO</td>
          <td style="padding:8px;text-align:right;">${formatRp(po.total)}</td>
        </tr></tfoot>
      </table>
      ${po.note ? `<p style="font-size:12px;color:#475569;"><strong>Catatan:</strong> ${escapeHTML(po.note)}</p>` : ''}
    </div>
  `;

  openPrintPreviewModal(`Dokumen ${po.id}`, htmlDoc, () => {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      showToast('Library PDF belum termuat.', 'error');
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('TOKO BERKAH — PURCHASE ORDER', 14, 16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(`No. PO: ${po.id}   |   Tanggal: ${formatShortDate(po.date)}   |   Supplier: ${po.supplierName}`, 14, 23);
    doc.autoTable({
      startY: 29,
      head: [['No', 'Kode', 'Nama Barang', 'Qty', 'Harga Beli', 'Subtotal']],
      body: po.items.map((it, idx) => [idx + 1, it.code, it.name, it.qty, formatRp(it.buyPrice), formatRp(it.qty * it.buyPrice)]),
      foot: [['', '', '', '', 'TOTAL', formatRp(po.total)]],
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42] }
    });
    doc.save(`${po.id}.pdf`);
    showToast(`PDF ${po.id} berhasil diunduh.`, 'success');
  });
}

// -------------------------------------------------------------------------
// 13. MODUL PENERIMAAN & VERIFIKASI BARANG (UC-07)
// -------------------------------------------------------------------------
function renderReceivingHTML() {
  const pending = DB.purchaseOrders.filter(p => p.status !== 'Diterima');
  const done = DB.purchaseOrders.filter(p => p.status === 'Diterima');

  const pendingRows = pending.map(po => {
    const pill = po.status === 'Komplain'
      ? `<span class="status-pill pill-red"><span class="status-dot"></span>Komplain / Ditunda</span>`
      : `<span class="status-pill pill-blue"><span class="status-dot"></span>Menunggu Verifikasi</span>`;
    return `
      <tr>
        <td class="font-medium text-slate-900 dark:text-slate-100 tabular-nums">${escapeHTML(po.id)}</td>
        <td class="text-slate-500 dark:text-slate-400 tabular-nums">${formatShortDate(po.date)}</td>
        <td class="text-slate-800 dark:text-slate-200">${escapeHTML(po.supplierName)}</td>
        <td class="text-right tabular-nums">${po.items.length} jenis</td>
        <td>${pill}</td>
        <td class="text-right">
          <button type="button" onclick="openVerifyPOModal('${po.id}')" class="tbl-btn tbl-btn-primary">Verifikasi Fisik</button>
        </td>
      </tr>
    `;
  }).join('');

  const doneRows = done.slice().reverse().map(po => `
    <tr>
      <td class="font-medium text-slate-900 dark:text-slate-100 tabular-nums">${escapeHTML(po.id)}</td>
      <td class="text-slate-500 dark:text-slate-400 tabular-nums">${formatShortDate(po.receivedDate || po.date)}</td>
      <td class="text-slate-800 dark:text-slate-200">${escapeHTML(po.supplierName)}</td>
      <td class="text-right tabular-nums font-semibold text-slate-900 dark:text-white">${formatRp(po.total)}</td>
      <td class="text-xs text-slate-500 dark:text-slate-400">${escapeHTML(po.receivedNote || 'Sesuai PO')}</td>
    </tr>
  `).join('');

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden mb-5">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80">
        <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">PO Menunggu Penerimaan & Verifikasi</h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Stok hanya bertambah otomatis jika jumlah fisik yang diterima cocok dengan PO.</p>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>Nomor PO</th>
              <th>Tanggal PO</th>
              <th>Supplier</th>
              <th class="text-right">Jenis Item</th>
              <th>Status</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>${pendingRows || '<tr><td colspan="6" class="text-center py-8 text-slate-400">Tidak ada PO yang menunggu penerimaan.</td></tr>'}</tbody>
        </table>
      </div>
    </div>

    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80">
        <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Riwayat Penerimaan Selesai</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>Nomor PO</th>
              <th>Tgl. Diterima</th>
              <th>Supplier</th>
              <th class="text-right">Total Nilai</th>
              <th>Catatan Verifikasi</th>
            </tr>
          </thead>
          <tbody>${doneRows || '<tr><td colspan="5" class="text-center py-8 text-slate-400">Belum ada riwayat penerimaan.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openVerifyPOModal(poId) {
  const po = DB.purchaseOrders.find(p => p.id === poId);
  if (!po) return;
  const itemsHTML = po.items.map((it, idx) => `
    <div class="py-2.5 flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 last:border-none">
      <div class="min-w-0 flex-1">
        <div class="text-xs font-medium text-slate-900 dark:text-slate-100">${escapeHTML(it.name)}</div>
        <div class="text-[11px] text-slate-400 tabular-nums">${escapeHTML(it.code)} — Dipesan: ${it.qty} unit</div>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-[11px] text-slate-500">Fisik:</span>
        <input id="vpo-qty-${idx}" type="number" min="0" value="${it.qty}" class="erp-input w-20 py-1.5 text-center tabular-nums text-xs" />
      </div>
    </div>
  `).join('');

  const body = `
    <form id="verify-po-form" class="space-y-4" onsubmit="submitVerifyPO(event, '${po.id}')">
      <div class="text-xs text-slate-500 dark:text-slate-400">
        Cocokkan jumlah barang fisik yang datang dari <strong class="text-slate-800 dark:text-slate-200">${escapeHTML(po.supplierName)}</strong>. Bila ada selisih, status PO akan ditunda sebagai <em>Komplain</em> dan stok tidak bertambah.
      </div>
      <div class="border border-slate-200 dark:border-slate-800 rounded-lg px-3.5">${itemsHTML}</div>
      <div>
        <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nomor Faktur / Catatan Verifikasi</label>
        <input id="vpo-note" type="text" class="erp-input" placeholder="Misal: Sesuai faktur #FKT-9021" />
      </div>
    </form>
  `;
  const footer = `
    <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Batal</button>
    <button type="submit" form="verify-po-form" class="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white">Konfirmasi Verifikasi</button>
  `;
  openModal(`Verifikasi Penerimaan — ${po.id}`, body, footer, 'max-w-lg');
}

async function submitVerifyPO(event, poId) {
  event.preventDefault();
  const po = DB.purchaseOrders.find(p => p.id === poId);
  if (!po) return;
  const receivedQtys = po.items.map((_, idx) => Number(document.getElementById(`vpo-qty-${idx}`)?.value ?? 0));
  const note = document.getElementById('vpo-note')?.value.trim() || '';

  if (API_MODE) {
    try {
      const res = await apiRequest(`/api/purchase-orders/${poId}/verify`, 'POST', { receivedQtys, note, actor: getActorPayload() });
      await refreshFromBackend();
      closeModal();
      renderApp();
      showToast(
        res.status === 'Diterima' ? `${poId} diterima. Stok diperbarui otomatis.` : `${poId} ditunda (Komplain) karena selisih fisik.`,
        res.status === 'Diterima' ? 'success' : 'warning'
      );
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const mismatch = [];
  po.items.forEach((it, idx) => {
    if (receivedQtys[idx] !== it.qty) mismatch.push(`${it.code} (PO ${it.qty}, fisik ${receivedQtys[idx]})`);
  });

  if (mismatch.length > 0) {
    po.status = 'Komplain';
    po.receivedNote = `Selisih ditemukan: ${mismatch.join('; ')}. ${note}`;
    saveDB();
    addAuditLog('Penerimaan', 'Tunda / Komplain PO', `${po.id} ditunda karena selisih: ${mismatch.join('; ')}.`);
    closeModal();
    renderApp();
    showToast(`Selisih ditemukan. ${po.id} ditunda dan stok belum ditambah.`, 'warning');
    return;
  }

  po.items.forEach(it => {
    const master = DB.items.find(m => m.id === it.itemId);
    if (master) master.stock += it.qty;
  });
  po.status = 'Diterima';
  po.receivedDate = getTodayISO();
  po.receivedNote = note || 'Barang diterima lengkap sesuai PO.';
  saveDB();
  addAuditLog('Penerimaan', 'Verifikasi PO', `${po.id} diverifikasi sesuai; stok gudang & kasir diperbarui otomatis.`);
  closeModal();
  renderApp();
  showToast(`${po.id} terverifikasi! Stok bertambah otomatis.`, 'success');
}

// -------------------------------------------------------------------------
// 14. MODUL KASIR / POINT OF SALE (UC-08 & UC-09)
// -------------------------------------------------------------------------
let posSearchTerm = '';
let posCategoryFilter = 'Semua';
let posHideOutOfStock = false;
let posViewMode = 'list';
let posCustomerName = 'Pelanggan Umum';
let posPaymentMethod = 'Tunai';
let posCashInput = '';
let lastFlashedCartItem = null;

function getFilteredPOSItems() {
  const q = posSearchTerm.trim().toLowerCase();
  return DB.items.filter(i => {
    if (!i.active) return false;
    if (posHideOutOfStock && i.stock <= 0) return false;
    if (posCategoryFilter !== 'Semua' && i.category !== posCategoryFilter) return false;
    if (!q) return true;
    return i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
  });
}

function buildPOSCatalogMarkup(items) {
  if (!items.length) {
    return `
      <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl py-12 px-4 text-center">
        <div class="text-sm font-medium text-slate-600 dark:text-slate-300">Barang tidak ditemukan</div>
        <p class="text-xs text-slate-400 mt-1">Coba kata kunci lain atau ubah filter kategori.</p>
      </div>
    `;
  }

  if (posViewMode === 'list') {
    const rows = items.map(i => {
      const out = i.stock <= 0;
      const inCart = posCart.find(c => c.itemId === i.id);
      const stockPill = out
        ? `<span class="status-pill pill-red"><span class="status-dot"></span>Habis</span>`
        : i.stock <= i.minStock
          ? `<span class="status-pill pill-amber tabular-nums"><span class="status-dot"></span>Sisa ${i.stock}</span>`
          : `<span class="status-pill pill-green tabular-nums"><span class="status-dot"></span>Stok ${i.stock}</span>`;

      return `
        <div ${out ? '' : `onclick="addToPOSCart('${i.id}')"`}
          class="group flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-800/80 last:border-none transition-colors ${out
            ? 'opacity-50 cursor-not-allowed bg-slate-50/50 dark:bg-slate-900/20'
            : inCart
              ? 'bg-blue-50/60 dark:bg-blue-500/10 hover:bg-blue-50 dark:hover:bg-blue-500/15 cursor-pointer'
              : 'hover:bg-slate-50 dark:hover:bg-slate-800/45 cursor-pointer'}">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <span class="text-[13.5px] font-medium text-slate-900 dark:text-slate-100 truncate">${escapeHTML(i.name)}</span>
            </div>
            <div class="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-slate-500 dark:text-slate-400">
              <span class="tabular-nums font-medium text-slate-500 dark:text-slate-400">${escapeHTML(i.code)}</span>
              <span class="text-slate-300 dark:text-slate-700">/</span>
              <span>${escapeHTML(i.category)}</span>
            </div>
          </div>

          <div class="flex items-center gap-3 sm:gap-4 flex-shrink-0">
            <div class="hidden sm:block">${stockPill}</div>
            <div class="text-right min-w-[84px]">
              <div class="text-[13.5px] font-semibold text-slate-900 dark:text-white tabular-nums">${formatRp(i.sellPrice)}</div>
              <div class="sm:hidden text-[11px] tabular-nums ${out ? 'text-rose-500' : i.stock <= i.minStock ? 'text-amber-500' : 'text-emerald-500'}">
                ${out ? 'Habis' : `Stok ${i.stock}`}
              </div>
            </div>
            <div class="w-8 flex justify-end">
              ${out
                ? `<span class="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-700">—</span>`
                : inCart
                  ? `<span class="min-w-[28px] h-7 px-2 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center justify-center tabular-nums">${inCart.qty}</span>`
                  : `<span class="w-7 h-7 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white inline-flex items-center justify-center transition-colors">
                       <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>
                     </span>`}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
        ${rows}
      </div>
    `;
  }

  const cards = items.map(i => {
    const out = i.stock <= 0;
    const inCart = posCart.find(c => c.itemId === i.id);
    return `
      <button type="button" ${out ? 'disabled' : `onclick="addToPOSCart('${i.id}')"`}
        class="text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between ${out
          ? 'border-slate-200/60 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/40 opacity-50 cursor-not-allowed'
          : inCart
            ? 'border-blue-500/70 bg-blue-50/40 dark:bg-blue-500/10 cursor-pointer'
            : 'border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-blue-400 dark:hover:border-blue-500/60 cursor-pointer'}">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[11px] font-medium text-slate-400 tabular-nums truncate">${escapeHTML(i.code)}</span>
            <span class="text-[11px] font-medium tabular-nums flex-shrink-0 ${out ? 'text-rose-500' : i.stock <= i.minStock ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}">
              ${out ? 'Habis' : `Stok ${i.stock}`}
            </span>
          </div>
          <div class="text-[13px] font-medium text-slate-900 dark:text-slate-100 line-clamp-2 leading-snug">${escapeHTML(i.name)}</div>
          <div class="text-[11px] text-slate-400 mt-1 truncate">${escapeHTML(i.category)}</div>
        </div>
        <div class="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <span class="text-[13.5px] font-semibold text-slate-900 dark:text-white tabular-nums">${formatRp(i.sellPrice)}</span>
          ${inCart
            ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-600 text-white tabular-nums">${inCart.qty}x</span>`
            : !out ? `<span class="text-xs font-medium text-blue-600 dark:text-blue-400">+ Tambah</span>` : ''}
        </div>
      </button>
    `;
  }).join('');

  return `<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">${cards}</div>`;
}

function renderPOSHTML() {
  const categories = ['Semua', ...Array.from(new Set(DB.items.filter(i => i.active).map(i => i.category)))];
  const filteredItems = getFilteredPOSItems();
  const totalActiveCount = DB.items.filter(i => i.active).length;

  const categoryPillsHTML = categories.map(cat => {
    const active = posCategoryFilter === cat;
    return `
      <button type="button" onclick="posCategoryFilter='${escapeHTML(cat)}'; renderApp();"
        class="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${active
          ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'}">
        ${escapeHTML(cat)}
      </button>
    `;
  }).join('');

  const cartTotal = posCart.reduce((sum, c) => sum + c.qty * c.sellPrice, 0);
  const paidVal = posPaymentMethod === 'Tunai' ? Number(posCashInput || 0) : cartTotal;
  const changeVal = paidVal - cartTotal;

  const cartRows = posCart.map((c, idx) => `
    <div class="py-3 border-b border-slate-100 dark:border-slate-800 last:border-none flex items-center justify-between gap-2 ${lastFlashedCartItem === c.itemId ? 'cart-item-flash rounded-lg px-1.5 -mx-1.5' : ''}">
      <div class="min-w-0 flex-1">
        <div class="text-[13px] font-medium text-slate-900 dark:text-slate-100 truncate">${escapeHTML(c.name)}</div>
        <div class="text-[11.5px] text-slate-500 tabular-nums">${formatRp(c.sellPrice)} &times; ${c.qty}</div>
      </div>
      <div class="flex items-center gap-1.5 flex-shrink-0">
        <button type="button" onclick="changePOSQty(${idx}, -1)" class="w-6 h-6 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold">-</button>
        <span class="w-6 text-center text-xs font-semibold tabular-nums text-slate-900 dark:text-white">${c.qty}</span>
        <button type="button" onclick="changePOSQty(${idx}, 1)" class="w-6 h-6 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold">+</button>
        <span class="w-20 text-right text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">${formatRp(c.qty * c.sellPrice)}</span>
      </div>
    </div>
  `).join('');

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-7 xl:col-span-8 space-y-3.5">
        <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <div class="relative flex-1 min-w-[200px]">
              <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M21 21l-4.35-4.35"/></svg>
              <input id="pos-search-input" type="text" value="${escapeHTML(posSearchTerm)}" oninput="posSearchTerm = this.value; renderPOSCatalogOnly();" placeholder="Cari nama, kode SKU, atau kategori barang..." class="erp-input pl-10 pr-9" />
              <button id="pos-search-clear" type="button" onclick="posSearchTerm=''; const el=document.getElementById('pos-search-input'); if(el){el.value=''; el.focus();} renderPOSCatalogOnly();" class="${posSearchTerm ? '' : 'hidden'} absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" aria-label="Hapus pencarian">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>

            <button type="button" onclick="posHideOutOfStock = !posHideOutOfStock; renderApp();"
              class="px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${posHideOutOfStock
                ? 'border-blue-500/60 bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}">
              Hanya Tersedia
            </button>

            <div class="inline-flex rounded-lg border border-slate-200 dark:border-slate-700/80 p-0.5 bg-slate-50 dark:bg-[#0F172A]">
              <button type="button" onclick="posViewMode='list'; renderApp();" title="Tampilan Daftar"
                class="p-1.5 rounded-md transition-colors ${posViewMode === 'list' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
              </button>
              <button type="button" onclick="posViewMode='grid'; renderApp();" title="Tampilan Kartu"
                class="p-1.5 rounded-md transition-colors ${posViewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between gap-3 pt-0.5">
            <div class="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              ${categoryPillsHTML}
            </div>
            <span id="pos-result-count" class="hidden sm:inline-block text-[11.5px] text-slate-400 whitespace-nowrap tabular-nums flex-shrink-0">
              ${filteredItems.length} / ${totalActiveCount} barang
            </span>
          </div>
        </div>

        <div id="pos-catalog-container">
          ${buildPOSCatalogMarkup(filteredItems)}
        </div>
      </div>

      <div class="lg:col-span-5 xl:col-span-4 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 lg:sticky lg:top-20 space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div class="flex items-center gap-2">
            <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Keranjang Belanja</h2>
            ${posCart.length > 0 ? `<span class="px-1.5 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 tabular-nums">${posCart.reduce((a, b) => a + b.qty, 0)}</span>` : ''}
          </div>
          ${posCart.length > 0 ? `<button type="button" onclick="posCart=[]; renderApp();" class="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline">Kosongkan</button>` : ''}
        </div>

        <div class="max-h-[260px] overflow-y-auto pr-1">
          ${cartRows || '<p class="text-xs text-slate-400 text-center py-8">Pilih barang di sebelah kiri untuk menambahkan ke transaksi.</p>'}
        </div>

        <div class="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Pelanggan / Teknisi</label>
            <input type="text" value="${escapeHTML(posCustomerName)}" oninput="posCustomerName = this.value" class="erp-input py-2" placeholder="Pelanggan Umum" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Metode Pembayaran</label>
            <div class="grid grid-cols-3 gap-1.5">
              ${[
                { val: 'Tunai', label: 'Tunai' },
                { val: 'QRIS', label: 'QRIS' },
                { val: 'Transfer Bank', label: 'Transfer' }
              ].map(m => `
                <button type="button" onclick="posPaymentMethod='${m.val}'; renderApp();" class="py-2 px-2 rounded-lg text-xs font-medium border whitespace-nowrap transition-colors ${posPaymentMethod === m.val ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}">${m.label}</button>
              `).join('')}
            </div>
          </div>

          ${posPaymentMethod === 'Tunai' ? `
            <div>
              <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Uang Diterima (Rp)</label>
              <input type="number" min="0" value="${escapeHTML(posCashInput)}" oninput="posCashInput = this.value; updatePOSChangeDisplay();" placeholder="${cartTotal}" class="erp-input tabular-nums py-2" />
            </div>
          ` : ''}

          <div class="bg-slate-50 dark:bg-[#0F172A] rounded-lg p-3.5 space-y-1.5">
            <div class="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
              <span>Total Tagihan</span>
              <span class="text-base font-bold text-slate-900 dark:text-white tabular-nums">${formatRp(cartTotal)}</span>
            </div>
            ${posPaymentMethod === 'Tunai' ? `
              <div class="flex justify-between text-xs">
                <span class="text-slate-500 dark:text-slate-400">Kembalian</span>
                <span id="pos-change-val" class="font-semibold tabular-nums ${changeVal < 0 ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}">${posCashInput ? formatRp(changeVal) : 'Rp 0'}</span>
              </div>
            ` : ''}
          </div>

          <button type="button" onclick="checkoutPOS()" class="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-sm">
            Bayar & Cetak Nota
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPOSCatalogOnly() {
  const container = document.getElementById('pos-catalog-container');
  if (!container) return;
  const filteredItems = getFilteredPOSItems();
  const totalActiveCount = DB.items.filter(i => i.active).length;

  container.innerHTML = buildPOSCatalogMarkup(filteredItems);

  const countEl = document.getElementById('pos-result-count');
  if (countEl) countEl.textContent = `${filteredItems.length} / ${totalActiveCount} barang`;

  const clearBtn = document.getElementById('pos-search-clear');
  if (clearBtn) clearBtn.classList.toggle('hidden', !posSearchTerm);
}

function updatePOSChangeDisplay() {
  const el = document.getElementById('pos-change-val');
  if (!el) return;
  const total = posCart.reduce((sum, c) => sum + c.qty * c.sellPrice, 0);
  const diff = Number(posCashInput || 0) - total;
  el.textContent = posCashInput ? formatRp(diff) : 'Rp 0';
  el.className = `font-semibold tabular-nums ${diff < 0 ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}`;
}

function addToPOSCart(itemId) {
  const item = DB.items.find(i => i.id === itemId);
  if (!item || !item.active || item.stock <= 0) {
    showToast('Stok barang tidak tersedia.', 'warning');
    return;
  }
  const existing = posCart.find(c => c.itemId === itemId);
  if (existing) {
    if (existing.qty + 1 > item.stock) {
      showToast(`Stok ${item.code} hanya tersisa ${item.stock} unit.`, 'warning');
      return;
    }
    existing.qty += 1;
  } else {
    posCart.push({ itemId: item.id, code: item.code, name: item.name, qty: 1, sellPrice: item.sellPrice, buyPrice: item.buyPrice });
  }
  lastFlashedCartItem = itemId;
  renderApp();
  setTimeout(() => { lastFlashedCartItem = null; }, 500);
}

function changePOSQty(idx, delta) {
  const c = posCart[idx];
  if (!c) return;
  const item = DB.items.find(i => i.id === c.itemId);
  const next = c.qty + delta;
  if (next <= 0) {
    posCart.splice(idx, 1);
  } else if (item && next > item.stock) {
    showToast(`Stok ${item.code} hanya tersisa ${item.stock} unit.`, 'warning');
    return;
  } else {
    c.qty = next;
  }
  renderApp();
}

async function checkoutPOS() {
  if (posCart.length === 0) {
    showToast('Keranjang belanja masih kosong.', 'warning');
    return;
  }

  const total = posCart.reduce((s, c) => s + c.qty * c.sellPrice, 0);
  const paid = posPaymentMethod === 'Tunai' ? (posCashInput === '' ? total : Number(posCashInput)) : total;
  if (paid < total) {
    showToast('Nominal pembayaran kurang dari total tagihan.', 'error');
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
      showToast(`Transaksi ${res.id} tersimpan di MySQL.`, 'success');
      showReceiptModal(res.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  for (const c of posCart) {
    const item = DB.items.find(i => i.id === c.itemId);
    if (!item || item.stock < c.qty) {
      showToast(`Stok ${c.name} tidak mencukupi.`, 'error');
      return;
    }
  }

  const totalCost = posCart.reduce((s, c) => s + c.qty * c.buyPrice, 0);

  posCart.forEach(c => {
    const item = DB.items.find(i => i.id === c.itemId);
    if (item) item.stock -= c.qty;
  });

  const now = new Date();
  const num = String(DB.sales.length + 1).padStart(3, '0');
  const trx = {
    id: `TRX-${getTodayISO().replace(/-/g, '').slice(0, 6)}-${num}`,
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
  addAuditLog('Penjualan (POS)', 'Transaksi Selesai', `${trx.id} senilai ${formatRp(trx.total)} (${trx.paymentMethod}); stok dipotong otomatis.`);

  posCart = [];
  posCashInput = '';
  posCustomerName = 'Pelanggan Umum';
  renderApp();
  showToast(`Transaksi ${trx.id} berhasil disimpan.`, 'success');
  showReceiptModal(trx.id);
}

function showReceiptModal(trxId) {
  const trx = DB.sales.find(s => s.id === trxId);
  if (!trx) return;
  const itemsHTML = trx.items.map(it => `
    <div class="flex justify-between text-xs py-1">
      <div class="pr-2">${escapeHTML(it.name)} <span class="text-slate-400">x${it.qty}</span></div>
      <div class="font-medium tabular-nums">${formatRp(it.qty * it.sellPrice)}</div>
    </div>
  `).join('');

  const body = `
    <div class="font-mono text-xs bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-2.5 text-slate-800 dark:text-slate-200">
      <div class="text-center border-b border-dashed border-slate-300 dark:border-slate-700 pb-2.5">
        <div class="font-bold text-sm">TOKO BERKAH</div>
        <div class="text-[11px] text-slate-500">Suku Cadang Elektronik, Bulakamba</div>
      </div>
      <div class="text-[11px] space-y-0.5 text-slate-500 dark:text-slate-400">
        <div class="flex justify-between"><span>No. Nota</span><span class="text-slate-800 dark:text-slate-200 font-medium">${escapeHTML(trx.id)}</span></div>
        <div class="flex justify-between"><span>Waktu</span><span>${formatShortDate(trx.date)} ${escapeHTML(trx.time)}</span></div>
        <div class="flex justify-between"><span>Kasir</span><span>${escapeHTML(trx.cashier)}</span></div>
        <div class="flex justify-between"><span>Pelanggan</span><span>${escapeHTML(trx.customer)}</span></div>
      </div>
      <div class="border-t border-b border-dashed border-slate-300 dark:border-slate-700 py-2">
        ${itemsHTML}
      </div>
      <div class="space-y-1 pt-0.5">
        <div class="flex justify-between font-bold text-sm"><span>TOTAL</span><span>${formatRp(trx.total)}</span></div>
        <div class="flex justify-between text-[11px] text-slate-500"><span>Bayar (${escapeHTML(trx.paymentMethod)})</span><span>${formatRp(trx.paidAmount)}</span></div>
        <div class="flex justify-between text-[11px] text-slate-500"><span>Kembali</span><span>${formatRp(trx.changeAmount)}</span></div>
      </div>
    </div>
  `;
  const footer = `
    <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Tutup</button>
    <button type="button" onclick="printReceipt('${trx.id}')" class="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">Cetak</button>
    <button type="button" onclick="downloadReceiptPDF('${trx.id}')" class="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white">Unduh PDF (2 Rangkap)</button>
  `;
  openModal(`Nota Penjualan — ${trx.id}`, body, footer, 'max-w-md');
}

function printReceipt(trxId) {
  const trx = DB.sales.find(s => s.id === trxId);
  if (!trx) return;
  const makeCopy = (copyLabel) => `
    <div style="font-family:'IBM Plex Mono',monospace;width:76mm;margin:0 auto 24px;padding:10px;border:1px dashed #94a3b8;font-size:11px;color:#000;background:#fff;">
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
        ${trx.items.map(it => `
          <div style="margin-bottom:3px;">
            <div>${escapeHTML(it.name)}</div>
            <div style="display:flex;justify-content:space-between;">
              <span>${it.qty} x ${formatRp(it.sellPrice)}</span>
              <span>${formatRp(it.qty * it.sellPrice)}</span>
            </div>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:12px;">
        <span>TOTAL</span><span>${formatRp(trx.total)}</span>
      </div>
      <div style="display:flex;justify-content:space-between;">
        <span>${escapeHTML(trx.paymentMethod)}</span><span>${formatRp(trx.paidAmount)}</span>
      </div>
      <div style="display:flex;justify-content:space-between;">
        <span>KEMBALI</span><span>${formatRp(trx.changeAmount)}</span>
      </div>
      <div style="text-align:center;margin-top:8px;font-size:10px;">Terima kasih atas kunjungan Anda</div>
    </div>
  `;
  triggerNativePrint(makeCopy('LEMBAR 1 — PELANGGAN') + makeCopy('LEMBAR 2 — ARSIP HARIAN TOKO'));
}

function downloadReceiptPDF(trxId) {
  const trx = DB.sales.find(s => s.id === trxId);
  if (!trx) return;
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast('Library PDF belum termuat. Pastikan koneksi internet aktif.', 'error');
    return;
  }
  try {
    const { jsPDF } = window.jspdf;
    const estimatedHeight = Math.max(105, 68 + trx.items.length * 11);
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [80, estimatedHeight] });

    const drawReceiptPage = (copyLabel) => {
      let y = 10;
      doc.setFont('courier', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text('TOKO BERKAH', 40, y, { align: 'center' });
      y += 4.5;
      doc.setFont('courier', 'normal');
      doc.setFontSize(7.5);
      doc.text('Suku Cadang Elektronik, Bulakamba', 40, y, { align: 'center' });
      y += 4;
      doc.setFont('courier', 'bold');
      doc.text(`[${copyLabel}]`, 40, y, { align: 'center' });
      y += 4;
      doc.setDrawColor(100);
      doc.setLineDashPattern([1, 1], 0);
      doc.line(5, y, 75, y);
      y += 4.5;

      doc.setFont('courier', 'normal');
      doc.setFontSize(8);
      doc.text(`No   : ${trx.id}`, 5, y); y += 4;
      doc.text(`Tgl  : ${formatShortDate(trx.date)} ${trx.time}`, 5, y); y += 4;
      doc.text(`Kasir: ${trx.cashier}`, 5, y); y += 4;
      doc.text(`Plg  : ${trx.customer}`, 5, y); y += 4;
      doc.line(5, y, 75, y);
      y += 4.5;

      trx.items.forEach(it => {
        const nameLines = doc.splitTextToSize(it.name, 70);
        doc.text(nameLines, 5, y);
        y += nameLines.length * 3.6;
        doc.text(`${it.qty} x ${formatRp(it.sellPrice)}`, 5, y);
        doc.text(formatRp(it.qty * it.sellPrice), 75, y, { align: 'right' });
        y += 4.5;
      });

      doc.line(5, y, 75, y);
      y += 5;
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      doc.text('TOTAL', 5, y);
      doc.text(formatRp(trx.total), 75, y, { align: 'right' });
      y += 4.5;

      doc.setFont('courier', 'normal');
      doc.setFontSize(8);
      doc.text(trx.paymentMethod, 5, y);
      doc.text(formatRp(trx.paidAmount), 75, y, { align: 'right' });
      y += 4;
      doc.text('KEMBALI', 5, y);
      doc.text(formatRp(trx.changeAmount), 75, y, { align: 'right' });
      y += 8;

      doc.setFontSize(7.5);
      doc.text('Terima kasih atas kunjungan Anda', 40, y, { align: 'center' });
      doc.setLineDashPattern([], 0);
    };

    drawReceiptPage('LEMBAR 1 — PELANGGAN');
    doc.addPage([80, estimatedHeight], 'portrait');
    drawReceiptPage('LEMBAR 2 — ARSIP HARIAN TOKO');

    doc.save(`nota_${trx.id}.pdf`);
    showToast(`Nota PDF ${trx.id} (2 rangkap) berhasil diunduh.`, 'success');
  } catch (err) {
    console.error(err);
    showToast('Gagal membuat file PDF nota.', 'error');
  }
}

let currentPreviewPrintHTML = '';
let currentPreviewPDFHandler = null;

function triggerNativePrint(htmlContent) {
  const area = document.getElementById('print-area');
  if (!area) return;
  area.innerHTML = htmlContent;
  setTimeout(() => {
    try {
      window.print();
    } catch (e) {
      showToast('Dialog cetak browser diblokir. Gunakan tombol Unduh PDF.', 'warning');
    }
  }, 120);
}

function openPrintPreviewModal(title, htmlDoc, onDownloadPDF) {
  currentPreviewPrintHTML = htmlDoc;
  currentPreviewPDFHandler = typeof onDownloadPDF === 'function' ? onDownloadPDF : null;

  const body = `
    <div class="rounded-lg border border-slate-200 dark:border-slate-700 bg-white text-slate-900 overflow-x-auto shadow-inner">
      ${htmlDoc}
    </div>
  `;
  const footer = `
    <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Tutup</button>
    <button type="button" onclick="triggerNativePrint(currentPreviewPrintHTML)" class="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">Cetak Printer</button>
    ${currentPreviewPDFHandler ? `<button type="button" onclick="if(currentPreviewPDFHandler) currentPreviewPDFHandler();" class="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white">Unduh PDF</button>` : ''}
  `;
  openModal(title, body, footer, 'max-w-3xl');
}

function renderSalesHistoryHTML() {
  const rows = DB.sales.slice().reverse().map(s => `
    <tr>
      <td class="font-medium text-slate-900 dark:text-slate-100 tabular-nums">${escapeHTML(s.id)}</td>
      <td class="text-slate-500 dark:text-slate-400 tabular-nums">${formatShortDate(s.date)} ${escapeHTML(s.time)}</td>
      <td class="text-slate-800 dark:text-slate-200">${escapeHTML(s.customer)}</td>
      <td><span class="role-tag">${escapeHTML(s.paymentMethod)}</span></td>
      <td class="text-right tabular-nums">${s.items.reduce((a, b) => a + b.qty, 0)} unit</td>
      <td class="text-right tabular-nums font-semibold text-slate-900 dark:text-white">${formatRp(s.total)}</td>
      <td class="text-right">
        <button type="button" onclick="showReceiptModal('${s.id}')" class="tbl-btn tbl-btn-primary">Lihat & Cetak</button>
      </td>
    </tr>
  `).join('');

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <div>
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Daftar Transaksi & Nota Penjualan</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Klik "Lihat & Cetak" untuk mencetak ulang struk rangkap 2 atau mengunduh PDF.</p>
        </div>
        <span class="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">${DB.sales.length} transaksi</span>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>No. Nota</th>
              <th>Waktu</th>
              <th>Pelanggan</th>
              <th>Metode</th>
              <th class="text-right">Jumlah Item</th>
              <th class="text-right">Total</th>
              <th class="text-right">Nota</th>
            </tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="7" class="text-center py-8 text-slate-400">Belum ada transaksi tercatat.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------------------
// 15. MODUL LAPORAN & EKSPOR PDF / EXCEL CSV (UC-10)
// -------------------------------------------------------------------------
let reportType = 'sales';
let reportStart = getOffsetDateISO(30);
let reportEnd = getTodayISO();

function getReportDataset() {
  if (reportType === 'sales') {
    const list = DB.sales.filter(s => (!reportStart || s.date >= reportStart) && (!reportEnd || s.date <= reportEnd));
    const totalOmzet = list.reduce((a, s) => a + s.total, 0);
    const totalHpp = list.reduce((a, s) => a + s.totalCost, 0);
    const totalLaba = totalOmzet - totalHpp;
    return {
      title: 'Laporan Penjualan & Laba Rugi',
      period: `${formatShortDate(reportStart)} s.d. ${formatShortDate(reportEnd)}`,
      summary: [
        { label: 'Total Transaksi', value: `${list.length} nota`, tone: 'neutral' },
        { label: 'Total Pendapatan', value: formatRp(totalOmzet), tone: 'neutral' },
        { label: 'Total HPP (Modal)', value: formatRp(totalHpp), tone: 'neutral' },
        { label: 'Estimasi Laba Kotor', value: formatRp(totalLaba), tone: 'green' }
      ],
      headers: ['No. Nota', 'Tanggal', 'Pelanggan', 'Metode', 'Pendapatan', 'HPP', 'Laba Kotor'],
      rightCols: [4, 5, 6],
      rows: list.map(s => [
        s.id,
        `${formatShortDate(s.date)} ${s.time}`,
        s.customer,
        s.paymentMethod,
        formatRp(s.total),
        formatRp(s.totalCost),
        formatRp(s.total - s.totalCost)
      ]),
      rawRows: list.map(s => [s.id, `${s.date} ${s.time}`, s.customer, s.paymentMethod, s.total, s.totalCost, s.total - s.totalCost]),
      foot: ['TOTAL', '', '', `${list.length} nota`, formatRp(totalOmzet), formatRp(totalHpp), formatRp(totalLaba)]
    };
  }

  if (reportType === 'po') {
    const list = DB.purchaseOrders.filter(p => (!reportStart || p.date >= reportStart) && (!reportEnd || p.date <= reportEnd));
    const totalPO = list.reduce((a, p) => a + p.total, 0);
    const receivedCount = list.filter(p => p.status === 'Diterima').length;
    return {
      title: 'Laporan Pengadaan Barang (Purchase Order)',
      period: `${formatShortDate(reportStart)} s.d. ${formatShortDate(reportEnd)}`,
      summary: [
        { label: 'Total Dokumen PO', value: `${list.length} PO`, tone: 'neutral' },
        { label: 'PO Diterima', value: `${receivedCount} PO`, tone: 'green' },
        { label: 'Menunggu / Komplain', value: `${list.length - receivedCount} PO`, tone: 'amber' },
        { label: 'Total Nilai Pengadaan', value: formatRp(totalPO), tone: 'neutral' }
      ],
      headers: ['Nomor PO', 'Tanggal', 'Supplier', 'Jenis Item', 'Status', 'Total Nilai'],
      rightCols: [3, 5],
      rows: list.map(p => [
        p.id,
        formatShortDate(p.date),
        p.supplierName,
        `${p.items.length} jenis`,
        p.status,
        formatRp(p.total)
      ]),
      rawRows: list.map(p => [p.id, p.date, p.supplierName, p.items.length, p.status, p.total]),
      foot: ['TOTAL', '', '', `${list.length} PO`, '', formatRp(totalPO)]
    };
  }

  const list = DB.items.filter(i => i.active);
  const totalUnit = list.reduce((a, i) => a + i.stock, 0);
  const totalAset = list.reduce((a, i) => a + (i.stock * i.buyPrice), 0);
  const lowCount = list.filter(i => i.stock <= i.minStock).length;
  return {
    title: 'Laporan Persediaan & Nilai Aset Stok',
    period: `Per Tanggal ${formatShortDate(getTodayISO())}`,
    summary: [
      { label: 'SKU Aktif', value: `${list.length} SKU`, tone: 'neutral' },
      { label: 'Total Unit Fisik', value: `${totalUnit} unit`, tone: 'neutral' },
      { label: 'Perlu Restock', value: `${lowCount} SKU`, tone: lowCount > 0 ? 'red' : 'green' },
      { label: 'Nilai Aset Persediaan', value: formatRp(totalAset), tone: 'green' }
    ],
    headers: ['Kode SKU', 'Nama Suku Cadang', 'Kategori', 'Stok', 'Min.', 'Harga Beli', 'Nilai Aset'],
    rightCols: [3, 4, 5, 6],
    rows: list.map(i => [
      i.code,
      i.name,
      i.category,
      String(i.stock),
      String(i.minStock),
      formatRp(i.buyPrice),
      formatRp(i.stock * i.buyPrice)
    ]),
    rawRows: list.map(i => [i.code, i.name, i.category, i.stock, i.minStock, i.buyPrice, i.stock * i.buyPrice]),
    foot: ['TOTAL', `${list.length} SKU`, '', `${totalUnit} unit`, '', '', formatRp(totalAset)]
  };
}

function renderReportsHTML() {
  const ds = getReportDataset();

  const summaryCards = ds.summary.map(card => {
    const valColor = card.tone === 'green'
      ? 'text-emerald-600 dark:text-emerald-400'
      : card.tone === 'red'
        ? 'text-rose-600 dark:text-rose-400'
        : card.tone === 'amber'
          ? 'text-amber-600 dark:text-amber-400'
          : 'text-slate-900 dark:text-white';
    return `
      <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-4">
        <div class="text-xs text-slate-500 dark:text-slate-400">${escapeHTML(card.label)}</div>
        <div class="mt-1.5 text-lg font-bold tabular-nums ${valColor}">${escapeHTML(card.value)}</div>
      </div>
    `;
  }).join('');

  const thead = ds.headers.map((h, idx) => `<th class="${ds.rightCols.includes(idx) ? 'text-right' : ''}">${escapeHTML(h)}</th>`).join('');
  const tbody = ds.rows.length
    ? ds.rows.map(r => `
        <tr>
          ${r.map((cell, idx) => `<td class="${ds.rightCols.includes(idx) ? 'text-right tabular-nums' : ''} ${idx === 0 ? 'font-medium text-slate-900 dark:text-slate-100 tabular-nums' : 'text-slate-700 dark:text-slate-300'}">${escapeHTML(cell)}</td>`).join('')}
        </tr>
      `).join('')
    : `<tr><td colspan="${ds.headers.length}" class="text-center py-10 text-slate-400">Tidak ada data pada periode yang dipilih.</td></tr>`;

  const tfoot = ds.rows.length
    ? `<tfoot><tr class="bg-slate-50 dark:bg-[#0F172A] font-semibold border-t border-slate-200 dark:border-slate-800">
        ${ds.foot.map((cell, idx) => `<td class="px-4 py-3 text-[13px] ${ds.rightCols.includes(idx) ? 'text-right tabular-nums' : ''} text-slate-900 dark:text-white">${escapeHTML(cell)}</td>`).join('')}
       </tr></tfoot>`
    : '';

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 mb-5">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div class="flex flex-wrap items-end gap-3 flex-1">
          <div class="min-w-[210px]">
            <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Jenis Laporan</label>
            <select onchange="reportType = this.value; renderApp();" class="erp-input">
              <option value="sales" ${reportType === 'sales' ? 'selected' : ''}>Penjualan & Laba Rugi</option>
              <option value="po" ${reportType === 'po' ? 'selected' : ''}>Pengadaan (Purchase Order)</option>
              <option value="inventory" ${reportType === 'inventory' ? 'selected' : ''}>Persediaan & Aset Stok</option>
            </select>
          </div>
          ${reportType !== 'inventory' ? `
            <div>
              <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Dari Tanggal</label>
              <input type="date" value="${escapeHTML(reportStart)}" onchange="reportStart = this.value; renderApp();" class="erp-input tabular-nums" />
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Sampai Tanggal</label>
              <input type="date" value="${escapeHTML(reportEnd)}" onchange="reportEnd = this.value; renderApp();" class="erp-input tabular-nums" />
            </div>
          ` : ''}
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="exportReportCSV()" class="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            Ekspor CSV / Excel
          </button>
          <button type="button" onclick="previewCurrentReport()" class="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            Pratinjau Cetak
          </button>
          <button type="button" onclick="exportReportPDF()" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
            Unduh PDF
          </button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
      ${summaryCards}
    </div>

    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">${escapeHTML(ds.title)}</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Periode: ${escapeHTML(ds.period)}</p>
        </div>
        <span class="text-xs text-slate-500 dark:text-slate-400 tabular-nums">${ds.rows.length} baris data</span>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead><tr>${thead}</tr></thead>
          <tbody>${tbody}</tbody>
          ${tfoot}
        </table>
      </div>
    </div>
  `;
}

function exportReportCSV() {
  const ds = getReportDataset();
  if (!ds.rawRows.length) {
    showToast('Tidak ada data untuk diekspor pada periode ini.', 'warning');
    return;
  }
  const csvEscape = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
  const lines = [
    ds.headers.map(csvEscape).join(','),
    ...ds.rawRows.map(r => r.map(csvEscape).join(','))
  ];
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `laporan_${reportType}_toko_berkah_${getTodayISO()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('File CSV / Excel berhasil diunduh.', 'success');
}

function previewCurrentReport() {
  const ds = getReportDataset();
  const headCols = ds.headers.map((h, idx) => `<th style="padding:8px;text-align:${ds.rightCols.includes(idx) ? 'right' : 'left'};">${escapeHTML(h)}</th>`).join('');
  const bodyRows = ds.rows.length
    ? ds.rows.map(r => `<tr style="border-bottom:1px solid #e2e8f0;">${r.map((c, idx) => `<td style="padding:7px 8px;text-align:${ds.rightCols.includes(idx) ? 'right' : 'left'};">${escapeHTML(c)}</td>`).join('')}</tr>`).join('')
    : `<tr><td colspan="${ds.headers.length}" style="padding:18px;text-align:center;color:#64748b;">Tidak ada data.</td></tr>`;

  const htmlDoc = `
    <div style="font-family:Inter,sans-serif;max-width:780px;margin:0 auto;padding:24px;background:#ffffff;color:#0f172a;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0f172a;padding-bottom:12px;margin-bottom:18px;">
        <div>
          <h1 style="font-size:18px;font-weight:700;margin:0;">TOKO BERKAH</h1>
          <p style="font-size:12px;color:#475569;margin:4px 0 0;">Pusat Suku Cadang Elektronik — Bulakamba, Brebes</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:14px;font-weight:700;">${escapeHTML(ds.title)}</div>
          <div style="font-size:12px;color:#475569;margin-top:3px;">Periode: ${escapeHTML(ds.period)}</div>
        </div>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:16px;">
        <thead><tr style="background:#f1f5f9;border-top:1px solid #cbd5e1;border-bottom:1px solid #cbd5e1;">${headCols}</tr></thead>
        <tbody>${bodyRows}</tbody>
        ${ds.rows.length ? `<tfoot><tr style="background:#f8fafc;font-weight:700;border-top:2px solid #cbd5e1;">${ds.foot.map((c, idx) => `<td style="padding:8px;text-align:${ds.rightCols.includes(idx) ? 'right' : 'left'};">${escapeHTML(c)}</td>`).join('')}</tr></tfoot>` : ''}
      </table>
      <div style="text-align:right;margin-top:36px;font-size:12px;">
        Bulakamba, ${formatShortDate(getTodayISO())}<br/><br/><br/>
        <strong>${escapeHTML(currentUser ? currentUser.name : 'H. Ahmad Berkah')}</strong><br/>
        ${escapeHTML(currentUser ? ROLE_META[currentUser.role].label : 'Pemilik Toko')}
      </div>
    </div>
  `;
  openPrintPreviewModal(ds.title, htmlDoc, exportReportPDF);
}

function exportReportPDF() {
  const ds = getReportDataset();
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast('Library PDF belum termuat. Pastikan koneksi internet aktif.', 'error');
    return;
  }
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(15, 23, 42);
    doc.text('TOKO BERKAH', 14, 16);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text('Pusat Suku Cadang Elektronik — Bulakamba, Brebes', 14, 21.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(ds.title, 283, 16, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(`Periode: ${ds.period}`, 283, 21.5, { align: 'right' });

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.5);
    doc.line(14, 25, 283, 25);

    const colStyles = {};
    ds.rightCols.forEach(idx => { colStyles[idx] = { halign: 'right' }; });

    doc.autoTable({
      startY: 30,
      head: [ds.headers],
      body: ds.rows.length ? ds.rows : [['Tidak ada data pada periode yang dipilih.']],
      foot: ds.rows.length ? [ds.foot] : undefined,
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42], textColor: 255, fontSize: 9 },
      bodyStyles: { fontSize: 8.8, textColor: [15, 23, 42] },
      footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: 'bold', fontSize: 9 },
      columnStyles: colStyles
    });

    const finalY = (doc.lastAutoTable && doc.lastAutoTable.finalY) ? doc.lastAutoTable.finalY + 12 : 120;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`Bulakamba, ${formatShortDate(getTodayISO())}`, 252, finalY, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.text(currentUser ? currentUser.name : 'H. Ahmad Berkah', 252, finalY + 18, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(currentUser ? ROLE_META[currentUser.role].label : 'Pemilik Toko', 252, finalY + 23, { align: 'center' });

    doc.save(`laporan_${reportType}_toko_berkah_${getTodayISO()}.pdf`);
    showToast('Laporan PDF berhasil diunduh.', 'success');
  } catch (err) {
    console.error(err);
    showToast('Gagal membuat file PDF laporan.', 'error');
  }
}

// -------------------------------------------------------------------------
// 16. MODUL RIWAYAT AKTIVITAS / AUDIT TRAIL (UC-11 - READ ONLY)
// -------------------------------------------------------------------------
let auditSearchTerm = '';
let auditModuleFilter = 'Semua';

function renderAuditHTML() {
  const modules = ['Semua', ...Array.from(new Set(DB.auditLogs.map(l => l.module)))];
  const q = auditSearchTerm.trim().toLowerCase();

  const filtered = DB.auditLogs.filter(l => {
    const matchMod = auditModuleFilter === 'Semua' || l.module === auditModuleFilter;
    const matchQ = !q
      || l.user.toLowerCase().includes(q)
      || l.action.toLowerCase().includes(q)
      || l.detail.toLowerCase().includes(q)
      || l.module.toLowerCase().includes(q);
    return matchMod && matchQ;
  });

  const rows = filtered.map(l => `
    <tr>
      <td class="text-slate-500 dark:text-slate-400 tabular-nums font-medium">${escapeHTML(l.id)}</td>
      <td class="text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">${escapeHTML(l.timestamp)}</td>
      <td>
        <div class="font-medium text-slate-900 dark:text-slate-100">${escapeHTML(l.user)}</div>
        <div class="text-[11px] text-slate-400">${escapeHTML(l.role)}</div>
      </td>
      <td><span class="role-tag">${escapeHTML(l.module)}</span></td>
      <td class="font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">${escapeHTML(l.action)}</td>
      <td class="text-slate-600 dark:text-slate-300 text-[12.5px]">${escapeHTML(l.detail)}</td>
    </tr>
  `).join('');

  return `
    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80">
        <div class="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <input type="text" value="${escapeHTML(auditSearchTerm)}" oninput="auditSearchTerm = this.value; renderApp();" placeholder="Cari petugas, aksi, atau rincian perubahan..." class="erp-input max-w-xs" />
          <select onchange="auditModuleFilter = this.value; renderApp();" class="erp-input w-auto">
            ${modules.map(m => `<option value="${escapeHTML(m)}" ${auditModuleFilter === m ? 'selected' : ''}>${m === 'Semua' ? 'Semua Modul' : escapeHTML(m)}</option>`).join('')}
          </select>
        </div>
        <span class="text-xs text-slate-500 dark:text-slate-400 tabular-nums">${filtered.length} catatan (Read-Only)</span>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>ID Log</th>
              <th>Waktu</th>
              <th>Petugas</th>
              <th>Modul</th>
              <th>Aksi</th>
              <th>Rincian Aktivitas</th>
            </tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="6" class="text-center py-8 text-slate-400">Belum ada catatan aktivitas yang sesuai filter.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------------------
// 17. MODUL REKONSILIASI TRANSAKSI HARIAN (UC-12)
// -------------------------------------------------------------------------
let reconDate = getTodayISO();

function updateReconDiffPreview(sysTotal) {
  const cash = Number(document.getElementById('rek-cash')?.value || 0);
  const nonCash = Number(document.getElementById('rek-noncash')?.value || 0);
  const diff = (cash + nonCash) - sysTotal;
  const el = document.getElementById('rek-diff-preview');
  if (!el) return;
  el.textContent = diff === 0 ? 'Rp 0 (Sesuai)' : `${formatRp(diff)} (${diff > 0 ? 'Lebih' : 'Kurang'})`;
  el.className = `text-base font-bold tabular-nums ${diff === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`;
}

function renderReconciliationHTML() {
  const daySales = DB.sales.filter(s => s.date === reconDate);
  const sysCash = daySales.filter(s => s.paymentMethod === 'Tunai').reduce((a, s) => a + s.total, 0);
  const sysNonCash = daySales.filter(s => s.paymentMethod !== 'Tunai').reduce((a, s) => a + s.total, 0);
  const sysTotal = sysCash + sysNonCash;

  const histRows = DB.reconciliations.slice().reverse().map(r => {
    const pill = r.status === 'Sesuai'
      ? `<span class="status-pill pill-green"><span class="status-dot"></span>Sesuai</span>`
      : `<span class="status-pill pill-red"><span class="status-dot"></span>Selisih (${formatRp(r.diff)})</span>`;
    return `
      <tr>
        <td class="font-medium text-slate-900 dark:text-slate-100 tabular-nums">${escapeHTML(r.id)}</td>
        <td class="text-slate-500 dark:text-slate-400 tabular-nums">${formatShortDate(r.date)}</td>
        <td class="text-slate-800 dark:text-slate-200">${escapeHTML(r.officer)}</td>
        <td class="text-right tabular-nums text-slate-700 dark:text-slate-300">${formatRp(r.systemCash + r.systemNonCash)}</td>
        <td class="text-right tabular-nums font-medium text-slate-900 dark:text-white">${formatRp(r.actualCash + r.actualNonCash)}</td>
        <td>${pill}</td>
        <td class="text-slate-500 dark:text-slate-400 text-xs max-w-xs">${escapeHTML(r.note || '-')}</td>
      </tr>
    `;
  }).join('');

  return `
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-6">
      <div class="lg:col-span-2 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div>
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Ringkasan Transaksi Sistem</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Pilih tanggal transaksi untuk dicocokkan dengan kas fisik & bukti transfer.</p>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Tanggal Rekonsiliasi</label>
          <input type="date" value="${escapeHTML(reconDate)}" onchange="reconDate = this.value; renderApp();" class="erp-input tabular-nums" />
        </div>
        <div class="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div class="flex justify-between">
            <span class="text-slate-500 dark:text-slate-400">Jumlah Nota Tercatat</span>
            <span class="font-semibold text-slate-900 dark:text-white tabular-nums">${daySales.length} transaksi</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500 dark:text-slate-400">Total Tunai (Sistem)</span>
            <span class="font-semibold text-slate-900 dark:text-white tabular-nums">${formatRp(sysCash)}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500 dark:text-slate-400">Total Non-Tunai / QRIS / Transfer</span>
            <span class="font-semibold text-slate-900 dark:text-white tabular-nums">${formatRp(sysNonCash)}</span>
          </div>
          <div class="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
            <span class="font-semibold text-slate-700 dark:text-slate-200">Total Sistem</span>
            <span class="font-bold text-blue-600 dark:text-blue-400 tabular-nums">${formatRp(sysTotal)}</span>
          </div>
        </div>
      </div>

      <div class="lg:col-span-3 bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div>
          <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Verifikasi Penerimaan Fisik</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Data penjualan asli tidak diubah; selisih dicatat sebagai bahan evaluasi kontrol keuangan.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Uang Tunai Fisik di Laci Kasir (Rp)</label>
            <input id="rek-cash" type="number" min="0" value="${sysCash}" oninput="updateReconDiffPreview(${sysTotal})" class="erp-input tabular-nums" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Mutasi QRIS / Rekening Masuk (Rp)</label>
            <input id="rek-noncash" type="number" min="0" value="${sysNonCash}" oninput="updateReconDiffPreview(${sysTotal})" class="erp-input tabular-nums" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Catatan Pemeriksaan / Selisih</label>
          <input id="rek-note" type="text" class="erp-input" placeholder="Misal: Cocok dengan tumpukan struk rangkap 2" />
        </div>
        <div class="bg-slate-50 dark:bg-[#0F172A] rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">Selisih (Fisik - Sistem)</div>
            <div id="rek-diff-preview" class="text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">Rp 0 (Sesuai)</div>
          </div>
          <button type="button" onclick="saveReconciliation(${sysCash}, ${sysNonCash})" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
            Sahkan & Arsipkan Rekonsiliasi
          </button>
        </div>
      </div>
    </div>

    <div class="bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden">
      <div class="p-5 border-b border-slate-100 dark:border-slate-800/80">
        <h2 class="text-[15px] font-semibold text-slate-900 dark:text-white">Arsip Hasil Rekonsiliasi Harian</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="erp-table">
          <thead>
            <tr>
              <th>ID Rekonsiliasi</th>
              <th>Tanggal</th>
              <th>Petugas</th>
              <th class="text-right">Total Sistem</th>
              <th class="text-right">Total Fisik</th>
              <th>Status</th>
              <th>Catatan</th>
            </tr>
          </thead>
          <tbody>${histRows || '<tr><td colspan="7" class="text-center py-8 text-slate-400">Belum ada arsip rekonsiliasi.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

async function saveReconciliation(sysCash, sysNonCash) {
  const actualCash = Number(document.getElementById('rek-cash').value || 0);
  const actualNonCash = Number(document.getElementById('rek-noncash').value || 0);
  const note = document.getElementById('rek-note').value.trim();

  if (API_MODE) {
    try {
      const res = await apiRequest('/api/reconciliations', 'POST', {
        date: reconDate,
        systemCash: sysCash,
        systemNonCash: sysNonCash,
        actualCash,
        actualNonCash,
        note,
        actor: getActorPayload()
      });
      await refreshFromBackend();
      renderApp();
      showToast(
        res.diff === 0 ? `Rekonsiliasi ${res.id} disahkan (Sesuai).` : `Selisih ${formatRp(res.diff)} dicatat untuk tindak lanjut.`,
        res.diff === 0 ? 'success' : 'warning'
      );
    } catch (err) {
      showToast(err.message, 'error');
    }
    return;
  }

  const diff = (actualCash + actualNonCash) - (sysCash + sysNonCash);
  const status = diff === 0 ? 'Sesuai' : 'Selisih';
  const now = new Date();
  const id = 'REK-' + getTodayISO().replace(/-/g, '').slice(0, 6) + '-' + String(DB.reconciliations.length + 1).padStart(3, '0');

  DB.reconciliations.push({
    id,
    date: reconDate,
    recordedAt: `${getTodayISO()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    officer: currentUser.name,
    systemCash: sysCash,
    systemNonCash: sysNonCash,
    actualCash,
    actualNonCash,
    diff,
    status,
    note: note || (diff === 0 ? 'Sesuai dengan arsip struk dan kas harian.' : 'Selisih dicatat untuk penelusuran lanjut.')
  });
  saveDB();
  addAuditLog('Rekonsiliasi', 'Sahkan Rekonsiliasi', `${id} untuk tanggal ${reconDate} berstatus ${status} (Selisih ${formatRp(diff)}).`);
  renderApp();
  showToast(diff === 0 ? `Rekonsiliasi ${id} disahkan (Sesuai).` : `Selisih ${formatRp(diff)} dicatat untuk tindak lanjut.`, diff === 0 ? 'success' : 'warning');
}

// -------------------------------------------------------------------------
// 18. ANIMASI 3D KOMPONEN ELEKTRONIK DI PANEL LOGIN (THREE.JS)
// -------------------------------------------------------------------------
let login3D = {
  animId: null,
  running: false,
  initialized: false,
  renderer: null,
  scene: null,
  camera: null,
  boardGroup: null,
  pulses: [],
  ledMat: null,
  targetRotY: 0.42,
  targetRotX: 0.48,
  isDragging: false,
  prevX: 0,
  prevY: 0
};

function initLogin3DScene() {
  if (login3D.initialized || typeof THREE === 'undefined') return;
  const anchor = document.getElementById('login-3d-anchor');
  const canvas = document.getElementById('login-3d-canvas');
  if (!anchor || !canvas) return;

  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, Math.max(1, anchor.clientWidth) / Math.max(1, anchor.clientHeight), 0.1, 100);
    camera.position.set(0, 3.3, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    scene.add(new THREE.AmbientLight(0x94A3B8, 0.7));
    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.05);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const blueRim = new THREE.PointLight(0x38BDF8, 1.4, 14);
    blueRim.position.set(-4, 2.5, 3);
    scene.add(blueRim);

    const warmAccent = new THREE.PointLight(0xF59E0B, 0.75, 10);
    warmAccent.position.set(4, 1.5, -2.5);
    scene.add(warmAccent);

    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // 1. Papan PCB Utama
    const pcbMat = new THREE.MeshStandardMaterial({ color: 0x0E1F38, roughness: 0.42, metalness: 0.25 });
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 2.9), pcbMat);
    boardGroup.add(pcb);

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xEAB308, roughness: 0.28, metalness: 0.85 });
    const silverMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.25, metalness: 0.9 });
    [[-1.95, -1.2], [1.95, -1.2], [-1.95, 1.2], [1.95, 1.2]].forEach(([x, z]) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 22), goldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, 0.08, z);
      boardGroup.add(ring);
    });

    // 2. IC Mikrokontroler Utama + 28 Pin Logam
    const icBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.22, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.35, metalness: 0.35 })
    );
    icBody.position.set(0, 0.18, 0);
    boardGroup.add(icBody);

    const icTrim = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.12, 0.01, 1.12)),
      new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.75 })
    );
    icTrim.position.set(0, 0.295, 0);
    boardGroup.add(icTrim);

    const pinGeo = new THREE.BoxGeometry(0.06, 0.05, 0.18);
    for (let i = -3; i <= 3; i++) {
      const offset = i * 0.16;
      [0.74, -0.74].forEach(zPos => {
        const p = new THREE.Mesh(pinGeo, silverMat);
        p.position.set(offset, 0.11, zPos);
        boardGroup.add(p);
      });
      [0.74, -0.74].forEach(xPos => {
        const p = new THREE.Mesh(pinGeo, silverMat);
        p.rotation.y = Math.PI / 2;
        p.position.set(xPos, 0.11, offset);
        boardGroup.add(p);
      });
    }

    // 3. Resistor Aksial Bergelang Warna
    const resGroup = new THREE.Group();
    resGroup.position.set(-1.45, 0.32, 0.35);
    const resBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.85, 20),
      new THREE.MeshStandardMaterial({ color: 0x3B82F6, roughness: 0.35, metalness: 0.2 })
    );
    resBody.rotation.x = Math.PI / 2;
    resGroup.add(resBody);

    [[-0.24, 0xF59E0B], [-0.06, 0xEF4444], [0.12, 0x38BDF8], [0.28, 0xEAB308]].forEach(([zOff, col]) => {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.166, 0.166, 0.06, 20),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.4 })
      );
      band.rotation.x = Math.PI / 2;
      band.position.z = zOff;
      resGroup.add(band);
    });
    [-0.56, 0.56].forEach(zEnd => {
      const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.32, 10), silverMat);
      lead.position.set(0, -0.14, zEnd);
      resGroup.add(lead);
    });
    boardGroup.add(resGroup);

    // 4. Kapasitor Elektrolit
    const capBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.85, 24),
      new THREE.MeshStandardMaterial({ color: 0x1D4ED8, roughness: 0.3, metalness: 0.55 })
    );
    capBody.position.set(1.42, 0.5, -0.75);
    boardGroup.add(capBody);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 24), silverMat);
    capTop.position.set(1.42, 0.93, -0.75);
    boardGroup.add(capTop);

    // 5. Kumparan Induktor Tembaga
    const coilCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.52, 20),
      new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.6, metalness: 0.3 })
    );
    coilCore.position.set(1.42, 0.33, 0.55);
    boardGroup.add(coilCore);
    for (let k = 0; k < 4; k++) {
      const wire = new THREE.Mesh(
        new THREE.TorusGeometry(0.29, 0.036, 10, 24),
        new THREE.MeshStandardMaterial({ color: 0xF59E0B, roughness: 0.25, metalness: 0.85 })
      );
      wire.rotation.x = Math.PI / 2;
      wire.position.set(1.42, 0.18 + k * 0.1, 0.55);
      boardGroup.add(wire);
    }

    // 6. Pin Header Emas
    const headerBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.14, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.5 })
    );
    headerBase.position.set(-1.15, 0.14, -1.0);
    boardGroup.add(headerBase);
    for (let h = 0; h < 6; h++) {
      const hp = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.04), goldMat);
      hp.position.set(-1.55 + h * 0.16, 0.3, -1.0);
      boardGroup.add(hp);
    }

    // 7. LED Indikator Berdenyut
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x38BDF8,
      emissive: 0x0EA5E9,
      emissiveIntensity: 1.2,
      roughness: 0.2
    });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), ledMat);
    led.position.set(-0.65, 0.16, 1.05);
    boardGroup.add(led);
    login3D.ledMat = ledMat;

    // 8. Jalur Sirkuit PCB + Pulsa Sinyal Mengalir
    const traceMat = new THREE.LineBasicMaterial({ color: 0x2563EB, transparent: true, opacity: 0.7 });
    const pulseGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x7DD3FC });

    const tracePaths = [
      [new THREE.Vector3(-0.75, 0.085, 0.2), new THREE.Vector3(-1.45, 0.085, 0.2)],
      [new THREE.Vector3(0.75, 0.085, -0.45), new THREE.Vector3(1.15, 0.085, -0.75), new THREE.Vector3(1.42, 0.085, -0.75)],
      [new THREE.Vector3(0.75, 0.085, 0.35), new THREE.Vector3(1.1, 0.085, 0.55), new THREE.Vector3(1.42, 0.085, 0.55)],
      [new THREE.Vector3(-0.35, 0.085, -0.75), new THREE.Vector3(-0.85, 0.085, -1.0), new THREE.Vector3(-1.35, 0.085, -1.0)],
      [new THREE.Vector3(0.0, 0.085, 0.75), new THREE.Vector3(-0.35, 0.085, 1.05), new THREE.Vector3(-0.65, 0.085, 1.05)]
    ];

    tracePaths.forEach((pts, idx) => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      boardGroup.add(new THREE.Line(lineGeo, traceMat));

      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      boardGroup.add(pulse);
      login3D.pulses.push({ mesh: pulse, pts, t: (idx * 0.23) % 1, speed: 0.28 + (idx % 3) * 0.08 });
    });

    function resize3D() {
      const w = anchor.clientWidth || 360;
      const h = anchor.clientHeight || 260;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    resize3D();
    window.addEventListener('resize', resize3D);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize3D).observe(anchor);
    }

    anchor.addEventListener('mousedown', (e) => {
      login3D.isDragging = true;
      login3D.prevX = e.clientX;
      login3D.prevY = e.clientY;
    });
    window.addEventListener('mouseup', () => { login3D.isDragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (!login3D.running) return;
      if (login3D.isDragging) {
        const dx = e.clientX - login3D.prevX;
        const dy = e.clientY - login3D.prevY;
        login3D.targetRotY += dx * 0.008;
        login3D.targetRotX = Math.max(0.12, Math.min(1.15, login3D.targetRotX + dy * 0.006));
        login3D.prevX = e.clientX;
        login3D.prevY = e.clientY;
      }
    });
    anchor.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        login3D.isDragging = true;
        login3D.prevX = e.touches[0].clientX;
        login3D.prevY = e.touches[0].clientY;
      }
    }, { passive: true });
    anchor.addEventListener('touchend', () => { login3D.isDragging = false; });
    anchor.addEventListener('touchmove', (e) => {
      if (login3D.isDragging && e.touches.length === 1) {
        const dx = e.touches[0].clientX - login3D.prevX;
        const dy = e.touches[0].clientY - login3D.prevY;
        login3D.targetRotY += dx * 0.01;
        login3D.targetRotX = Math.max(0.12, Math.min(1.15, login3D.targetRotX + dy * 0.007));
        login3D.prevX = e.touches[0].clientX;
        login3D.prevY = e.touches[0].clientY;
      }
    }, { passive: true });

    login3D.renderer = renderer;
    login3D.scene = scene;
    login3D.camera = camera;
    login3D.boardGroup = boardGroup;
    login3D.initialized = true;
  } catch (err) {
    console.warn('WebGL 3D tidak tersedia:', err);
  }
}

let lastFrameTime = 0;
function animateLogin3D(now) {
  if (!login3D.running || !login3D.initialized) return;
  login3D.animId = requestAnimationFrame(animateLogin3D);

  const dt = Math.min(0.05, (now - (lastFrameTime || now)) / 1000);
  lastFrameTime = now;
  const tSec = now * 0.001;

  if (!login3D.isDragging) {
    login3D.targetRotY += dt * 0.22;
  }

  login3D.boardGroup.rotation.y += (login3D.targetRotY - login3D.boardGroup.rotation.y) * 0.08;
  login3D.boardGroup.rotation.x += (login3D.targetRotX - login3D.boardGroup.rotation.x) * 0.08;
  login3D.boardGroup.position.y = Math.sin(tSec * 1.4) * 0.09;

  if (login3D.ledMat) {
    login3D.ledMat.emissiveIntensity = 0.8 + Math.sin(tSec * 3.2) * 0.55;
  }

  login3D.pulses.forEach(p => {
    p.t = (p.t + dt * p.speed) % 1;
    const segCount = p.pts.length - 1;
    const scaled = p.t * segCount;
    const idx = Math.min(segCount - 1, Math.floor(scaled));
    const localT = scaled - idx;
    p.mesh.position.lerpVectors(p.pts[idx], p.pts[idx + 1], localT);
  });

  login3D.renderer.render(login3D.scene, login3D.camera);
}

function startLogin3D() {
  initLogin3DScene();
  if (!login3D.initialized || login3D.running) return;
  login3D.running = true;
  lastFrameTime = performance.now();
  login3D.animId = requestAnimationFrame(animateLogin3D);
}

function stopLogin3D() {
  login3D.running = false;
  if (login3D.animId) {
    cancelAnimationFrame(login3D.animId);
    login3D.animId = null;
  }
}

// -------------------------------------------------------------------------
// 19. INISIALISASI SAAT HALAMAN SELESAI DIMUAT
// -------------------------------------------------------------------------
window.onload = async function () {
  updateThemeUI();
  const online = await detectAndSyncBackend();
  if (!online) {
    loadDB();
  }

  let restoredUser = null;
  try {
    const sid = sessionStorage.getItem(SESSION_KEY);
    if (sid) {
      const found = DB.users.find(u => u.id === sid && u.active);
      if (found) restoredUser = found;
    }
  } catch (e) {}

  if (restoredUser) {
    currentUser = restoredUser;
    activePage = ROLE_META[restoredUser.role].defaultPage;
    playAppOpening({
      title: 'TOKO BERKAH',
      subtitle: ROLE_META[restoredUser.role].label,
      duration: 800,
      onMid: () => {
        document.getElementById('login-view').classList.add('hidden');
        document.getElementById('app-view').classList.remove('hidden');
        renderApp();
      }
    });
  } else {
    playAppOpening({
      title: 'TOKO BERKAH',
      subtitle: 'Suku Cadang Elektronik, Bulakamba',
      duration: 850,
      onDone: () => {
        startLogin3D();
      }
    });
  }
};