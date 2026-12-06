
function FormBarang({
  editId,
  nama,
  setNama,
  kategori,
  setKategori,
  harga,
  setHarga,
  simpanBarang,
  batalEdit,
}) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>{editId ? "Edit Barang" : "Tambah Barang Baru"}</h2>
          <p>Masukkan informasi barang di bawah ini.</p>
        </div>
      </div>

      <form onSubmit={simpanBarang} className="form">
        <label>
          Nama Barang
          <input
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Laptop ASUS"
            required
          />
        </label>

        <label>
          Kategori
          <input
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            placeholder="Contoh: Elektronik"
            required
          />
        </label>

        <label>
          Harga (Rp)
          <input
            type="number"
            min="0"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            placeholder="Masukkan harga"
            required
          />
        </label>

        <div className="form-actions">
          <button className="primary" type="submit">
            {editId ? "Simpan Perubahan" : "+ Tambah Barang"}
          </button>

          {editId && (
            <button
              className="secondary"
              type="button"
              onClick={batalEdit}
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default FormBarang;
