const express = require('express');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const pool = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function getNowParts() {
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  return { date, time, timestamp: `${date} ${time}` };
}

async function writeAuditLog(conn, { user, role, module, action, detail }) {
  const { timestamp } = getNowParts();
  await conn.query(
    'INSERT INTO audit_logs (timestamp, user_name, role, module, action, detail) VALUES (?, ?, ?, ?, ?, ?)',
    [timestamp, user || 'Sistem', role || 'Sistem', module, action, detail]
  );
}

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, engine: 'mysql' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/bootstrap', async (req, res) => {
  try {
    const [users] = await pool.query('SELECT id, name, username, role, active FROM users ORDER BY id ASC');
    const [suppliers] = await pool.query('SELECT id, name, contact, address, category, active FROM suppliers ORDER BY id ASC');
    const [items] = await pool.query('SELECT id, code, name, category, buy_price AS buyPrice, sell_price AS sellPrice, stock, min_stock AS minStock, active FROM items ORDER BY id ASC');
    const [pos] = await pool.query('SELECT id, po_date AS date, supplier_id AS supplierId, supplier_name AS supplierName, created_by AS createdBy, status, note, received_date AS receivedDate, received_note AS receivedNote, total FROM purchase_orders ORDER BY created_at ASC');
    const [poItems] = await pool.query('SELECT po_id AS poId, item_id AS itemId, code, name, qty, buy_price AS buyPrice FROM purchase_order_items');
    const [sales] = await pool.query('SELECT id, sale_date AS date, sale_time AS time, customer, cashier, payment_method AS paymentMethod, paid_amount AS paidAmount, change_amount AS changeAmount, total, total_cost AS totalCost FROM sales ORDER BY created_at ASC');
    const [saleItems] = await pool.query('SELECT sale_id AS saleId, item_id AS itemId, code, name, qty, sell_price AS sellPrice, buy_price AS buyPrice FROM sale_items');
    const [reconciliations] = await pool.query('SELECT id, recon_date AS date, recorded_at AS recordedAt, officer, system_cash AS systemCash, system_non_cash AS systemNonCash, actual_cash AS actualCash, actual_non_cash AS actualNonCash, diff, status, note FROM reconciliations ORDER BY created_at ASC');
    const [auditLogs] = await pool.query('SELECT id, timestamp, user_name AS user, role, module, action, detail FROM audit_logs ORDER BY id DESC LIMIT 200');

    const poMap = new Map(pos.map(p => [p.id, { ...p, total: Number(p.total), items: [] }]));
    poItems.forEach(it => {
      if (poMap.has(it.poId)) poMap.get(it.poId).items.push(it);
    });

    const saleMap = new Map(sales.map(s => [s.id, {
      ...s,
      paidAmount: Number(s.paidAmount),
      changeAmount: Number(s.changeAmount),
      total: Number(s.total),
      totalCost: Number(s.totalCost),
      items: []
    }]));
    saleItems.forEach(it => {
      if (saleMap.has(it.saleId)) saleMap.get(it.saleId).items.push(it);
    });

    res.json({
      users: users.map(u => ({ ...u, active: Boolean(u.active) })),
      suppliers: suppliers.map(s => ({ ...s, active: Boolean(s.active) })),
      items: items.map(i => ({ ...i, active: Boolean(i.active) })),
      purchaseOrders: Array.from(poMap.values()),
      sales: Array.from(saleMap.values()),
      reconciliations: reconciliations.map(r => ({
        ...r,
        systemCash: Number(r.systemCash),
        systemNonCash: Number(r.systemNonCash),
        actualCash: Number(r.actualCash),
        actualNonCash: Number(r.actualNonCash),
        diff: Number(r.diff)
      })),
      auditLogs: auditLogs.map(l => ({ ...l, id: 'LOG-' + String(l.id).padStart(3, '0') }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal memuat data dari MySQL.' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const [rows] = await pool.query('SELECT * FROM users WHERE LOWER(username) = LOWER(?) LIMIT 1', [username || '']);
    if (!rows.length) {
      return res.status(401).json({ error: 'Username atau kata sandi tidak sesuai.' });
    }

    const user = rows[0];
    let valid = false;

    if (user.password_hash.startsWith('$2')) {
      valid = await bcrypt.compare(password || '', user.password_hash);
    } else if (user.password_hash === password) {
      valid = true;
      const newHash = await bcrypt.hash(password, 10);
      await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, user.id]);
    }

    if (!valid) {
      return res.status(401).json({ error: 'Username atau kata sandi tidak sesuai.' });
    }
    if (!user.active) {
      return res.status(403).json({ error: `Akses ditolak. Akun "${user.username}" berstatus Nonaktif.` });
    }

    await writeAuditLog(pool, {
      user: user.name,
      role: user.role,
      module: 'Otentikasi',
      action: 'Login Berhasil',
      detail: `${user.name} masuk ke sistem (MySQL).`
    });

    res.json({
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role,
      active: Boolean(user.active)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Terjadi kesalahan pada server saat login.' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, username, password, role, actor } = req.body;
    const [countRows] = await pool.query('SELECT COUNT(*) AS cnt FROM users');
    const id = 'USR-' + String(countRows[0].cnt + 1).padStart(2, '0');
    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      'INSERT INTO users (id, name, username, password_hash, role, active) VALUES (?, ?, ?, ?, ?, 1)',
      [id, name, username, hash, role]
    );
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Manajemen User', action: 'Tambah Akun',
      detail: `Menambahkan akun ${username} (${role}).`
    });
    res.json({ ok: true, id });
  } catch (err) {
    res.status(400).json({ error: err.code === 'ER_DUP_ENTRY' ? 'Username sudah digunakan.' : err.message });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, username, password, role, actor } = req.body;
    if (password && password.trim().length >= 4) {
      const hash = await bcrypt.hash(password.trim(), 10);
      await pool.query('UPDATE users SET name=?, username=?, password_hash=?, role=? WHERE id=?', [name, username, hash, role, req.params.id]);
    } else {
      await pool.query('UPDATE users SET name=?, username=?, role=? WHERE id=?', [name, username, role, req.params.id]);
    }
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Manajemen User', action: 'Ubah Akun',
      detail: `Memperbarui akun ${username}.`
    });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.code === 'ER_DUP_ENTRY' ? 'Username sudah digunakan.' : err.message });
  }
});

app.patch('/api/users/:id/toggle', async (req, res) => {
  try {
    const { actor } = req.body;
    const [rows] = await pool.query('SELECT username, active FROM users WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
    const nextActive = rows[0].active ? 0 : 1;
    await pool.query('UPDATE users SET active=? WHERE id=?', [nextActive, req.params.id]);
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Manajemen User', action: nextActive ? 'Aktifkan Akun' : 'Nonaktifkan Akun',
      detail: `Status akun ${rows[0].username} diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`
    });
    res.json({ ok: true, active: Boolean(nextActive) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const { code, name, category, buyPrice, sellPrice, stock, minStock, actor } = req.body;
    const [countRows] = await pool.query('SELECT COUNT(*) AS cnt FROM items');
    const id = 'BRG-' + String(countRows[0].cnt + 1).padStart(3, '0');
    await pool.query(
      'INSERT INTO items (id, code, name, category, buy_price, sell_price, stock, min_stock, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)',
      [id, code.toUpperCase(), name, category, buyPrice, sellPrice, stock, minStock]
    );
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Master Barang', action: 'Tambah Barang',
      detail: `Menambahkan ${code.toUpperCase()} (${name}) stok awal ${stock}.`
    });
    res.json({ ok: true, id });
  } catch (err) {
    res.status(400).json({ error: err.code === 'ER_DUP_ENTRY' ? 'Kode SKU sudah terdaftar.' : err.message });
  }
});

app.put('/api/items/:id', async (req, res) => {
  try {
    const { code, name, category, buyPrice, sellPrice, stock, minStock, actor } = req.body;
    await pool.query(
      'UPDATE items SET code=?, name=?, category=?, buy_price=?, sell_price=?, stock=?, min_stock=? WHERE id=?',
      [code.toUpperCase(), name, category, buyPrice, sellPrice, stock, minStock, req.params.id]
    );
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Master Barang', action: 'Ubah Barang',
      detail: `Memperbarui ${code.toUpperCase()} (${name}).`
    });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.code === 'ER_DUP_ENTRY' ? 'Kode SKU sudah terdaftar.' : err.message });
  }
});

app.patch('/api/items/:id/toggle', async (req, res) => {
  try {
    const { actor } = req.body;
    const [rows] = await pool.query('SELECT code, active FROM items WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Barang tidak ditemukan.' });
    const nextActive = rows[0].active ? 0 : 1;
    await pool.query('UPDATE items SET active=? WHERE id=?', [nextActive, req.params.id]);
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Master Barang', action: nextActive ? 'Aktifkan Barang' : 'Nonaktifkan Barang',
      detail: `Status ${rows[0].code} diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`
    });
    res.json({ ok: true, active: Boolean(nextActive) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/suppliers', async (req, res) => {
  try {
    const { name, contact, address, category, actor } = req.body;
    const [countRows] = await pool.query('SELECT COUNT(*) AS cnt FROM suppliers');
    const id = 'SUP-' + String(countRows[0].cnt + 1).padStart(2, '0');
    await pool.query(
      'INSERT INTO suppliers (id, name, contact, address, category, active) VALUES (?, ?, ?, ?, ?, 1)',
      [id, name, contact, address, category || 'Umum']
    );
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Data Supplier', action: 'Tambah Supplier',
      detail: `Menambahkan supplier ${name}.`
    });
    res.json({ ok: true, id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/suppliers/:id', async (req, res) => {
  try {
    const { name, contact, address, category, actor } = req.body;
    await pool.query(
      'UPDATE suppliers SET name=?, contact=?, address=?, category=? WHERE id=?',
      [name, contact, address, category || 'Umum', req.params.id]
    );
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Data Supplier', action: 'Ubah Supplier',
      detail: `Memperbarui supplier ${name}.`
    });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/suppliers/:id/toggle', async (req, res) => {
  try {
    const { actor } = req.body;
    const [rows] = await pool.query('SELECT name, active FROM suppliers WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Supplier tidak ditemukan.' });
    const nextActive = rows[0].active ? 0 : 1;
    await pool.query('UPDATE suppliers SET active=? WHERE id=?', [nextActive, req.params.id]);
    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Data Supplier', action: nextActive ? 'Aktifkan Supplier' : 'Nonaktifkan Supplier',
      detail: `Status supplier ${rows[0].name} diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`
    });
    res.json({ ok: true, active: Boolean(nextActive) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/purchase-orders', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { supplierId, supplierName, note, items, actor } = req.body;
    const { date } = getNowParts();
    await conn.beginTransaction();

    const [countRows] = await conn.query('SELECT COUNT(*) AS cnt FROM purchase_orders');
    const id = `PO-${date.replace(/-/g, '').slice(0, 6)}-${String(countRows[0].cnt + 1).padStart(3, '0')}`;
    const total = items.reduce((sum, it) => sum + it.qty * it.buyPrice, 0);

    await conn.query(
      'INSERT INTO purchase_orders (id, po_date, supplier_id, supplier_name, created_by, status, note, total) VALUES (?, ?, ?, ?, ?, "Dikirim", ?, ?)',
      [id, date, supplierId, supplierName, actor?.name || 'Inventaris', note || '', total]
    );

    for (const it of items) {
      await conn.query(
        'INSERT INTO purchase_order_items (po_id, item_id, code, name, qty, buy_price) VALUES (?, ?, ?, ?, ?, ?)',
        [id, it.itemId, it.code, it.name, it.qty, it.buyPrice]
      );
    }

    await writeAuditLog(conn, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Pengadaan', action: 'Buat PO',
      detail: `Menerbitkan ${id} ke ${supplierName} senilai Rp ${total.toLocaleString('id-ID')}.`
    });

    await conn.commit();
    res.json({ ok: true, id });
  } catch (err) {
    await conn.rollback();
    res.status(400).json({ error: err.message });
  } finally {
    conn.release();
  }
});

app.post('/api/purchase-orders/:id/verify', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { receivedQtys, note, actor } = req.body;
    const { date } = getNowParts();
    await conn.beginTransaction();

    const [poRows] = await conn.query('SELECT * FROM purchase_orders WHERE id=? FOR UPDATE', [req.params.id]);
    if (!poRows.length) throw new Error('PO tidak ditemukan.');
    if (poRows[0].status === 'Diterima') throw new Error('PO ini sudah pernah diverifikasi.');

    const [poItems] = await conn.query('SELECT * FROM purchase_order_items WHERE po_id=?', [req.params.id]);
    const mismatch = [];

    poItems.forEach((it, idx) => {
      const recv = Number(receivedQtys[idx] ?? 0);
      if (recv !== it.qty) mismatch.push(`${it.code} (PO ${it.qty}, fisik ${recv})`);
    });

    if (mismatch.length > 0) {
      const msg = `Selisih ditemukan: ${mismatch.join('; ')}. ${note || ''}`;
      await conn.query('UPDATE purchase_orders SET status="Komplain", received_note=? WHERE id=?', [msg, req.params.id]);
      await writeAuditLog(conn, {
        user: actor?.name, role: actor?.roleLabel,
        module: 'Penerimaan', action: 'Tunda / Komplain PO',
        detail: `${req.params.id} ditunda karena selisih fisik: ${mismatch.join('; ')}.`
      });
      await conn.commit();
      return res.json({ ok: true, status: 'Komplain' });
    }

    for (const it of poItems) {
      await conn.query('UPDATE items SET stock = stock + ? WHERE id = ?', [it.qty, it.item_id]);
    }
    await conn.query(
      'UPDATE purchase_orders SET status="Diterima", received_date=?, received_note=? WHERE id=?',
      [date, note || 'Barang diterima lengkap sesuai PO', req.params.id]
    );
    await writeAuditLog(conn, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Penerimaan', action: 'Verifikasi PO',
      detail: `${req.params.id} diverifikasi sesuai. Saldo stok diperbarui otomatis.`
    });

    await conn.commit();
    res.json({ ok: true, status: 'Diterima' });
  } catch (err) {
    await conn.rollback();
    res.status(400).json({ error: err.message });
  } finally {
    conn.release();
  }
});

app.post('/api/sales', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { customer, paymentMethod, paidAmount, items, actor } = req.body;
    const { date, time } = getNowParts();
    await conn.beginTransaction();

    let total = 0;
    let totalCost = 0;
    const verifiedItems = [];

    for (const reqItem of items) {
      const [rows] = await conn.query('SELECT * FROM items WHERE id=? AND active=1 FOR UPDATE', [reqItem.itemId]);
      if (!rows.length) throw new Error(`Barang ${reqItem.name} tidak aktif / tidak ditemukan.`);
      const dbItem = rows[0];
      if (dbItem.stock < reqItem.qty) {
        throw new Error(`Stok ${dbItem.name} tidak mencukupi (tersisa ${dbItem.stock}).`);
      }
      total += dbItem.sell_price * reqItem.qty;
      totalCost += dbItem.buy_price * reqItem.qty;
      verifiedItems.push({ ...dbItem, qty: reqItem.qty });
    }

    const paid = paymentMethod === 'Tunai' ? Number(paidAmount || total) : total;
    if (paid < total) throw new Error('Nominal pembayaran kurang dari total tagihan.');

    const [countRows] = await conn.query('SELECT COUNT(*) AS cnt FROM sales');
    const id = `TRX-${date.replace(/-/g, '').slice(0, 6)}-${String(countRows[0].cnt + 1).padStart(3, '0')}`;

    await conn.query(
      'INSERT INTO sales (id, sale_date, sale_time, customer, cashier, payment_method, paid_amount, change_amount, total, total_cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, date, time, customer || 'Pelanggan Umum', actor?.name || 'Kasir', paymentMethod, paid, paid - total, total, totalCost]
    );

    for (const it of verifiedItems) {
      await conn.query('UPDATE items SET stock = stock - ? WHERE id = ?', [it.qty, it.id]);
      await conn.query(
        'INSERT INTO sale_items (sale_id, item_id, code, name, qty, sell_price, buy_price) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [id, it.id, it.code, it.name, it.qty, it.sell_price, it.buy_price]
      );
    }

    await writeAuditLog(conn, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Penjualan (POS)', action: 'Transaksi Selesai',
      detail: `${id} senilai Rp ${total.toLocaleString('id-ID')} (${paymentMethod}); stok dipotong otomatis.`
    });

    await conn.commit();
    res.json({ ok: true, id });
  } catch (err) {
    await conn.rollback();
    res.status(400).json({ error: err.message });
  } finally {
    conn.release();
  }
});

app.post('/api/reconciliations', async (req, res) => {
  try {
    const { date, systemCash, systemNonCash, actualCash, actualNonCash, note, actor } = req.body;
    const { timestamp } = getNowParts();
    const diff = (Number(actualCash) + Number(actualNonCash)) - (Number(systemCash) + Number(systemNonCash));
    const status = diff === 0 ? 'Sesuai' : 'Selisih';

    const [countRows] = await pool.query('SELECT COUNT(*) AS cnt FROM reconciliations');
    const id = `REK-${date.replace(/-/g, '').slice(0, 6)}-${String(countRows[0].cnt + 1).padStart(3, '0')}`;

    await pool.query(
      'INSERT INTO reconciliations (id, recon_date, recorded_at, officer, system_cash, system_non_cash, actual_cash, actual_non_cash, diff, status, note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, date, timestamp, actor?.name || 'Keuangan', systemCash, systemNonCash, actualCash, actualNonCash, diff, status, note || '']
    );

    await writeAuditLog(pool, {
      user: actor?.name, role: actor?.roleLabel,
      module: 'Rekonsiliasi', action: 'Sahkan Rekonsiliasi',
      detail: `${id} untuk tanggal ${date} berstatus ${status} (Selisih Rp ${diff.toLocaleString('id-ID')}).`
    });

    res.json({ ok: true, id, status, diff });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server Toko Berkah berjalan di http://localhost:${PORT}`);
  console.log(`Akses dari perangkat lain di WiFi sama: http://<IP-KOMPUTER-INI>:${PORT}`);
});