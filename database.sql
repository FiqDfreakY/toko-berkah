CREATE DATABASE IF NOT EXISTS toko_berkah_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE toko_berkah_db;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  username VARCHAR(60) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('pemilik', 'inventaris', 'kasir', 'keuangan') NOT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS suppliers (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  contact VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  category VARCHAR(100) DEFAULT 'Umum',
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS items (
  id VARCHAR(20) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  category VARCHAR(100) NOT NULL,
  buy_price INT UNSIGNED NOT NULL DEFAULT 0,
  sell_price INT UNSIGNED NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  min_stock INT NOT NULL DEFAULT 5,
  active TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS purchase_orders (
  id VARCHAR(30) PRIMARY KEY,
  po_date DATE NOT NULL,
  supplier_id VARCHAR(20) NOT NULL,
  supplier_name VARCHAR(150) NOT NULL,
  created_by VARCHAR(120) NOT NULL,
  status ENUM('Dikirim', 'Diterima', 'Komplain') NOT NULL DEFAULT 'Dikirim',
  note TEXT NULL,
  received_date DATE NULL,
  received_note TEXT NULL,
  total BIGINT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_po_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS purchase_order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  po_id VARCHAR(30) NOT NULL,
  item_id VARCHAR(20) NOT NULL,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(180) NOT NULL,
  qty INT UNSIGNED NOT NULL,
  buy_price INT UNSIGNED NOT NULL,
  CONSTRAINT fk_poi_po FOREIGN KEY (po_id) REFERENCES purchase_orders(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_poi_item FOREIGN KEY (item_id) REFERENCES items(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS sales (
  id VARCHAR(30) PRIMARY KEY,
  sale_date DATE NOT NULL,
  sale_time VARCHAR(10) NOT NULL,
  customer VARCHAR(120) NOT NULL DEFAULT 'Pelanggan Umum',
  cashier VARCHAR(120) NOT NULL,
  payment_method ENUM('Tunai', 'QRIS', 'Transfer Bank') NOT NULL DEFAULT 'Tunai',
  paid_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  change_amount BIGINT NOT NULL DEFAULT 0,
  total BIGINT UNSIGNED NOT NULL DEFAULT 0,
  total_cost BIGINT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS sale_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sale_id VARCHAR(30) NOT NULL,
  item_id VARCHAR(20) NOT NULL,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(180) NOT NULL,
  qty INT UNSIGNED NOT NULL,
  sell_price INT UNSIGNED NOT NULL,
  buy_price INT UNSIGNED NOT NULL,
  CONSTRAINT fk_si_sale FOREIGN KEY (sale_id) REFERENCES sales(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_si_item FOREIGN KEY (item_id) REFERENCES items(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reconciliations (
  id VARCHAR(30) PRIMARY KEY,
  recon_date DATE NOT NULL,
  recorded_at VARCHAR(25) NOT NULL,
  officer VARCHAR(120) NOT NULL,
  system_cash BIGINT UNSIGNED NOT NULL DEFAULT 0,
  system_non_cash BIGINT UNSIGNED NOT NULL DEFAULT 0,
  actual_cash BIGINT UNSIGNED NOT NULL DEFAULT 0,
  actual_non_cash BIGINT UNSIGNED NOT NULL DEFAULT 0,
  diff BIGINT NOT NULL DEFAULT 0,
  status ENUM('Sesuai', 'Selisih') NOT NULL DEFAULT 'Sesuai',
  note TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  timestamp VARCHAR(25) NOT NULL,
  user_name VARCHAR(120) NOT NULL,
  role VARCHAR(60) NOT NULL,
  module VARCHAR(80) NOT NULL,
  action VARCHAR(80) NOT NULL,
  detail TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT IGNORE INTO users (id, name, username, password_hash, role, active) VALUES
  ('USR-01', 'H. Ahmad Berkah', 'pemilik', 'pemilik123', 'pemilik', 1),
  ('USR-02', 'Budi Santoso', 'inventaris', 'inv123', 'inventaris', 1),
  ('USR-03', 'Siti Aminah', 'kasir', 'kasir123', 'kasir', 1),
  ('USR-04', 'Rina Wulandari', 'keuangan', 'keu123', 'keuangan', 1),
  ('USR-05', 'Dedi Pratama', 'kasir_lama', 'lama123', 'kasir', 0);

INSERT IGNORE INTO suppliers (id, name, contact, address, category, active) VALUES
  ('SUP-01', 'CV Mitra Elektronika Semarang', '024-8412990 / 0812-2880-1122', 'Jl. Mataram No. 114, Semarang', 'IC, Modul & Semikonduktor', 1),
  ('SUP-02', 'PT Sumber Komponen Nusantara', '0283-351902 / 0815-6709-4410', 'Jl. Jenderal Sudirman No. 48, Tegal', 'Komponen Pasif & Kapasitor', 1),
  ('SUP-03', 'UD Cahaya Teknik Cirebon', '0231-208745 / 0852-9012-7788', 'Jl. Tuparev No. 89, Cirebon', 'Alat Solder, Trafo & Kabel', 1);

INSERT IGNORE INTO items (id, code, name, category, buy_price, sell_price, stock, min_stock, active) VALUES
  ('BRG-001', 'RES-10K-14W', 'Resistor 10K Ohm 1/4W (Pack 50 pcs)', 'Komponen Pasif', 4500, 8000, 34, 10, 1),
  ('BRG-002', 'CAP-1000UF', 'Kapasitor Elco 1000uF 35V Nichicon', 'Komponen Pasif', 3000, 6000, 42, 15, 1),
  ('BRG-003', 'IC-LM7805', 'IC Voltage Regulator LM7805 TO-220', 'Semikonduktor & IC', 4000, 8500, 6, 10, 1),
  ('BRG-004', 'IC-TDA2030', 'IC Audio Amplifier TDA2030A', 'Semikonduktor & IC', 7500, 14000, 4, 8, 1),
  ('BRG-005', 'TR-TIP41C', 'Transistor Power TIP41C NPN', 'Semikonduktor & IC', 5500, 11000, 28, 10, 1),
  ('BRG-006', 'MOD-PSU12V', 'Modul Power Supply Switching 12V 5A', 'Modul Kendali', 52000, 78000, 9, 5, 1),
  ('BRG-007', 'MOD-RELAY4', 'Modul Relay 4 Channel 5V Optocoupler', 'Modul Kendali', 24000, 38000, 3, 5, 1),
  ('BRG-008', 'SLD-60W-ADJ', 'Solder Listrik 60W Pengatur Suhu', 'Alat Teknisi', 48000, 75000, 12, 4, 1),
  ('BRG-009', 'TIN-08MM-100', 'Timah Solder 0.8mm 60/40 (100g)', 'Alat Teknisi', 28000, 45000, 0, 6, 1),
  ('BRG-010', 'AVO-DT830B', 'Multimeter Digital DT-830B + Probe', 'Alat Teknisi', 38000, 65000, 8, 4, 1),
  ('BRG-011', 'TRF-5A-CT', 'Trafo 5A CT 32V Tembaga Murni', 'Power & Trafo', 115000, 165000, 5, 3, 1),
  ('BRG-012', 'LED-5MM-MIX', 'LED 5mm Campur 5 Warna (Pack 50 pcs)', 'Komponen Pasif', 9000, 16000, 21, 8, 1),
  ('BRG-013', 'MOS-IRFZ44N', 'MOSFET N-Channel IRFZ44N 55V 49A', 'Semikonduktor & IC', 6500, 12500, 5, 10, 1),
  ('BRG-014', 'KBL-AWG22', 'Kabel Serabut AWG 22 (Roll 10m)', 'Kabel & Konektor', 16000, 28000, 17, 5, 1),
  ('BRG-015', 'CRT-FBT-OLD', 'Flyback TV Tabung 21 Inch (Discontinued)', 'Suku Cadang TV', 65000, 95000, 2, 2, 0);