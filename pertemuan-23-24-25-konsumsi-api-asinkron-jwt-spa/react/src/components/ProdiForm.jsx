import { useEffect, useState } from "react";

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama prodi wajib diisi";
  if (!form.jenjang.trim()) errors.jenjang = "Jenjang wajib diisi";
  return errors;
}

function ProdiForm({ onTambah, editingData, onUpdate, onBatalEdit }) {
  const [form, setForm] = useState({ nama: "", jenjang: "S1" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditing = Boolean(editingData);

  useEffect(() => {
    if (editingData) {
      setForm({
        nama: editingData.nama ?? "",
        jenjang: editingData.jenjang ?? "S1",
      });
    } else {
      setForm({ nama: "", jenjang: "S1" });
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
    setTouched({ nama: true, jenjang: true });
    if (Object.keys(validationErrors).length > 0) return;

    if (isEditing) {
      onUpdate(editingData._id, { ...form });
    } else {
      onTambah({ ...form });
      setForm({ nama: "", jenjang: "S1" });
      setTouched({});
      setErrors({});
    }
  }

  return (
    <form className="mahasiswa-form prodi-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input
          name="nama"
          placeholder="Nama Program Studi"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && <span className="error">{errors.nama}</span>}
      </div>

      <div className="field">
        <select
          name="jenjang"
          value={form.jenjang}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="D3">D3</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
          <option value="S3">S3</option>
        </select>
        {touched.jenjang && errors.jenjang && (
          <span className="error">{errors.jenjang}</span>
        )}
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

export default ProdiForm;
