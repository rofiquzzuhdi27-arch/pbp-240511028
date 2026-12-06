
function DaftarBarang({
  barang,
  loading,
  formatRupiah,
  editBarang,
  hapusBarang,
}) {
  return (
    <section id="data-barang" className="panel">
      <div className="section-heading">
        <div>
          <h2>Daftar Barang</h2>
          <p>Data barang yang tersimpan dalam aplikasi.</p>
        </div>
        <span className="count">{barang.length} Barang</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Nama Barang</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="empty">Memuat data...</td>
              </tr>
            ) : barang.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">
                  Belum ada data barang.
                </td>
              </tr>
            ) : (
              barang.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td className="item-name">{item.nama}</td>
                  <td>
                    <span className="category">{item.kategori}</span>
                  </td>
                  <td>{formatRupiah(item.harga)}</td>
                  <td className="actions">
                    <button
                      className="edit"
                      onClick={() => editBarang(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => hapusBarang(item._id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DaftarBarang;
