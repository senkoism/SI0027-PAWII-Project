// Mini Project - Pertemuan 23-24-25: Komponen anak, menerima data lewat props (sudah lengkap dari Pertemuan 17-18)

function MahasiswaCard({ nama, nim, prodi, showActions, onEdit, onHapus }) {
  return (
    <div className="card">
      <div className="card-info">
        <h3>{nama}</h3>
        <p>NIM: {nim}</p>
        {prodi?.nama && (
          <p>
            Prodi: {prodi.nama} ({prodi.jenjang || "S1"})
          </p>
        )}
      </div>
      {showActions && (
        <div className="card-actions">
          <button type="button" className="edit-button" onClick={onEdit}>
            Edit
          </button>
          <button type="button" className="delete-button" onClick={onHapus}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;
