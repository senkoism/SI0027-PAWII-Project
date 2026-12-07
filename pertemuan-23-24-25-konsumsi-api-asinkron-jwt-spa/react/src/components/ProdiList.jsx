import ProdiCard from "./ProdiCard";

function ProdiList({ prodi, isLoggedIn, onEdit, onHapus }) {
  if (prodi.length === 0) {
    return <p className="empty">Tidak ada prodi yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {prodi.map((p) => (
        <ProdiCard
          key={p._id}
          nama={p.nama}
          jenjang={p.jenjang}
          showActions={isLoggedIn}
          onEdit={() => onEdit(p)}
          onHapus={() => onHapus(p._id)}
        />
      ))}
    </div>
  );
}

export default ProdiList;
