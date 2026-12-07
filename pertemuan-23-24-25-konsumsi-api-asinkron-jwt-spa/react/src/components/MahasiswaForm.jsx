// Mini Project - Pertemuan 23-24-25: Controlled form dengan validasi sisi klien (sudah lengkap dari Pertemuan 21-22)
// onTambah kini memanggil API sungguhan lewat Axios di App.jsx.

import { useEffect, useState } from "react";

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama wajib diisi";
  if (!/^\d{7}$/.test(form.nim)) errors.nim = "NIM harus 7 digit angka";
  return errors;
}

function MahasiswaForm({ onTambah, editingData, onUpdate, onBatalEdit, prodiList = [] }) {
  const [form, setForm] = useState({ nama: "", nim: "", prodiId: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditing = Boolean(editingData);

  useEffect(() => {
    if (editingData) {
      const prodiId =
        typeof editingData.prodiId === "object" && editingData.prodiId !== null
          ? editingData.prodiId._id ?? ""
          : editingData.prodiId ?? "";
      setForm({
        nama: editingData.nama ?? "",
        nim: editingData.nim ?? "",
        prodiId,
      });
    } else {
      setForm({ nama: "", nim: "", prodiId: "" });
    }
    setTouched({});
    setErrors({});
  }, [editingData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ nama: true, nim: true });
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      nama: form.nama,
      nim: form.nim,
      prodiId: form.prodiId || null,
    };

    if (isEditing) {
      onUpdate(editingData._id, payload);
    } else {
      onTambah(payload);
      setForm({ nama: "", nim: "", prodiId: "" });
      setTouched({});
      setErrors({});
    }
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input
          name="nama"
          placeholder="Nama"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && <span className="error">{errors.nama}</span>}
      </div>

      <div className="field">
        <input
          name="nim"
          placeholder="NIM (7 digit)"
          value={form.nim}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nim && errors.nim && <span className="error">{errors.nim}</span>}
      </div>

      <div className="field">
        <select name="prodiId" value={form.prodiId} onChange={handleChange}>
          <option value="">-- Pilih Program Studi --</option>
          {prodiList.map((p) => (
            <option key={p._id} value={p._id}>
              {p.nama} ({p.jenjang || "S1"})
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={Object.keys(validate(form)).length > 0}>
          {isEditing ? "Simpan" : "Tambah"}
        </button>
        {isEditing && (
          <button type="button" className="cancel-button" onClick={onBatalEdit}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default MahasiswaForm;
