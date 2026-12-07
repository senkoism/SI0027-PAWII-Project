// Mini Project - Pertemuan 23-24-25: Komponen induk, merender banyak MahasiswaCard (sudah lengkap dari Pertemuan 17-18)
// key memakai _id dari MongoDB.

import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, isLoggedIn, onEdit, onHapus }) {
  if (mahasiswa.length === 0) {
    return <p className="empty">Tidak ada mahasiswa yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((m) => (
        <MahasiswaCard
          key={m._id}
          nama={m.nama}
          nim={m.nim}
          prodi={m.prodiId}
          showActions={isLoggedIn}
          onEdit={() => onEdit(m)}
          onHapus={() => onHapus(m._id)}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;
