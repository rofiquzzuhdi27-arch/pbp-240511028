
import { useState, useEffect } from "react";
import "./App.css";
import FormBarang from "./components/FormBarang";
import DaftarBarang from "./components/DaftarBarang";

const API = "http://localhost:5000/api/items";

function App() {
  const [barang, setBarang] = useState([]);
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [harga, setHarga] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuAktif, setMenuAktif] = useState("dashboard");

  async function ambilBarang() {
    try {
      const response = await fetch(API);
      const hasil = await response.json();
      if (hasil.sukses) setBarang(hasil.data);
    } catch {
      alert("Gagal mengambil data dari server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    ambilBarang();
  }, []);

  function pindahMenu(menu) {
    setMenuAktif(menu);
    document.getElementById(menu)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);

  async function simpanBarang(e) {
    e.preventDefault();

    if (!nama.trim() || !kategori.trim() || harga === "" || Number(harga) < 0) {
      return;
    }

    try {
      const response = await fetch(
        editId ? `${API}/${editId}` : API,
        {
          method: editId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nama,
            kategori,
            harga: Number(harga),
          }),
        }
      );

      const hasil = await response.json();

      if (!response.ok) {
        alert(hasil.pesan || "Gagal menyimpan barang.");
        return;
      }

      batalEdit();
      await ambilBarang();
      pindahMenu("data-barang");
    } catch {
      alert("Tidak dapat terhubung ke server.");
    }
  }

  function editBarang(item) {
    setEditId(item._id);
    setNama(item.nama);
    setKategori(item.kategori);
    setHarga(item.harga);
    pindahMenu("dashboard");
  }

  async function hapusBarang(id) {
    if (!window.confirm("Yakin ingin menghapus barang ini?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      const hasil = await response.json();

      if (!response.ok) {
        alert(hasil.pesan || "Gagal menghapus barang.");
        return;
      }

      await ambilBarang();
    } catch {
      alert("Tidak dapat terhubung ke server.");
    }
  }

  function batalEdit() {
    setEditId(null);
    setNama("");
    setKategori("");
    setHarga("");
  }

  const totalNilai = barang.reduce(
    (total, item) => total + item.harga,
    0
  );

  const totalKategori = new Set(
    barang.map((item) => item.kategori.toLowerCase())
  ).size;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><span>MB</span> BarangKu</div>

        <p className="menu-label">MENU UTAMA</p>

        <div
          className={`menu ${menuAktif === "dashboard" ? "active" : ""}`}
          onClick={() => pindahMenu("dashboard")}
        >
          ▦ &nbsp; Dashboard
        </div>

        <div
          className={`menu ${menuAktif === "data-barang" ? "active" : ""}`}
          onClick={() => pindahMenu("data-barang")}
        >
          ▤ &nbsp; Data Barang
        </div>

        <div className="sidebar-bottom">
          Aplikasi Manajemen Barang
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Selamat datang di aplikasi Manajemen Barang.</p>
          </div>
          <div className="user">RI</div>
        </header>

        <section id="dashboard" className="stats">
          <div className="stat-card">
            <span>Total Barang</span>
            <strong>{barang.length}</strong>
            <small>Barang terdaftar</small>
          </div>

          <div className="stat-card">
            <span>Total Nilai Barang</span>
            <strong>{formatRupiah(totalNilai)}</strong>
            <small>Akumulasi harga barang</small>
          </div>

          <div className="stat-card">
            <span>Kategori</span>
            <strong>{totalKategori}</strong>
            <small>Kategori tersedia</small>
          </div>
        </section>

        <FormBarang
          editId={editId}
          nama={nama}
          setNama={setNama}
          kategori={kategori}
          setKategori={setKategori}
          harga={harga}
          setHarga={setHarga}
          simpanBarang={simpanBarang}
          batalEdit={batalEdit}
        />

        <DaftarBarang
          barang={barang}
          loading={loading}
          formatRupiah={formatRupiah}
          editBarang={editBarang}
          hapusBarang={hapusBarang}
        />

        <footer>© 2026 BarangKu — Aplikasi Manajemen Barang</footer>
      </main>
    </div>
  );
}

export default App;
