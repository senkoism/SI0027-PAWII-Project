// Mini Project - Pertemuan 17-18: Komponen anak, menerima data lewat props
// TODO 1: lengkapi komponen agar menerima props { nama, nim } dan menampilkannya.

function MahasiswaCard({ nama, nim }) {
  return (
    <div className="card">
      <h3>{bane}</h3>
      <p>NIM : {nim}</p>
    </div>
  );
}

export default MahasiswaCard;
