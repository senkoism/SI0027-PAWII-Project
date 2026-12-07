function ProdiCard({ nama, jenjang, showActions, onEdit, onHapus }) {
  return (
    <div className="card">
      <div className="card-info">
        <h3>{nama}</h3>
        <p>Jenjang: {jenjang || "S1"}</p>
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

export default ProdiCard;
