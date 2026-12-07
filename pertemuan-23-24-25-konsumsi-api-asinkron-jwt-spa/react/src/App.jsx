// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.
// TODO 3: lengkapi pengambilan data (GET) dan pengiriman data (POST) di bawah ini.

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import ProdiForm from "./components/ProdiForm";
import ProdiList from "./components/ProdiList";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function handleApiError(err, fallback, onUnauthorized) {
  if (err?.response?.status === 401) {
    localStorage.removeItem("token");
    onUnauthorized();
  }
  const msg = err?.response?.data?.message || err?.message;
  alert(msg ? `${fallback}: ${msg}` : fallback);
}

function DaftarProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingProdi, setEditingProdi] = useState(null);

  useEffect(() => {
    api.get("/prodi")
      .then((res) => setProdi(Array.isArray(res.data) ? res.data : res.data?.data ?? []))
      .catch(() => setError("Gagal memuat data prodi"))
      .finally(() => setLoading(false));
  }, []);

  async function handleTambah(prodiBaru) {
    try {
      const res = await api.post("/prodi", prodiBaru);
      setProdi((prev) => [...prev, res.data]);
    } catch (err) {
      handleApiError(err, "Gagal menambah data prodi", () => setIsLoggedIn(false));
    }
  }

  async function handleUpdate(id, dataTerbaru) {
    try {
      const res = await api.put(`/prodi/${id}`, dataTerbaru);
      setProdi((prev) =>
        prev.map((p) => (p._id === id ? res.data : p))
      );
      setEditingProdi(null);
    } catch (err) {
      handleApiError(err, "Gagal memperbarui data prodi", () => setIsLoggedIn(false));
    }
  }

  async function handleHapus(id) {
    if (!window.confirm("Yakin ingin menghapus data prodi ini?")) return;

    try {
      await api.delete(`/prodi/${id}`);
      setProdi((prev) => prev.filter((p) => p._id !== id));
      if (editingProdi?._id === id) {
        setEditingProdi(null);
      }
    } catch (err) {
      handleApiError(err, "Gagal menghapus data prodi", () => setIsLoggedIn(false));
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingProdi(null);
  }

  const prodiTersaring = prodi.filter((p) =>
    (p?.nama ?? "").toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <ProdiForm
            onTambah={handleTambah}
            editingData={editingProdi}
            onUpdate={handleUpdate}
            onBatalEdit={() => setEditingProdi(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ProdiList
          prodi={prodiTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={setEditingProdi}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [prodiList, setProdiList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);

  useEffect(() => {
    Promise.all([
      api.get("/mahasiswa"),
      api.get("/prodi").catch(() => ({ data: [] })),
    ])
      .then(([mhsRes, prodiRes]) => {
        setMahasiswa(mhsRes.data.data);
        const list = Array.isArray(prodiRes.data)
          ? prodiRes.data
          : prodiRes.data?.data ?? [];
        setProdiList(list);
      })
      .catch(() => setError("Gagal memuat data mahasiswa"))
      .finally(() => setLoading(false));
  }, []);

  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      setMahasiswa((prev) => [...prev, res.data]);
    } catch (err) {
      handleApiError(err, "Gagal menambah data", () => setIsLoggedIn(false));
    }
  }

  async function handleUpdate(id, dataTerbaru) {
    try {
      const res = await api.put(`/mahasiswa/${id}`, dataTerbaru);
      setMahasiswa((prev) =>
        prev.map((m) => (m._id === id ? res.data : m))
      );
      setEditingMahasiswa(null);
    } catch (err) {
      handleApiError(err, "Gagal memperbarui data", () => setIsLoggedIn(false));
    }
  }

  async function handleHapus(id) {
    if (!window.confirm("Yakin ingin menghapus data mahasiswa ini?")) return;

    try {
      await api.delete(`/mahasiswa/${id}`);
      setMahasiswa((prev) => prev.filter((m) => m._id !== id));
      if (editingMahasiswa?._id === id) {
        setEditingMahasiswa(null);
      }
    } catch (err) {
      handleApiError(err, "Gagal menghapus data", () => setIsLoggedIn(false));
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setEditingMahasiswa(null);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    (m?.nama ?? "").toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            onTambah={handleTambah}
            editingData={editingMahasiswa}
            onUpdate={handleUpdate}
            onBatalEdit={() => setEditingMahasiswa(null)}
            prodiList={prodiList}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={setEditingMahasiswa}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader judul="Daftar Mahasiswa" />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/prodi" element={<DaftarProdiPage />} />
      </Routes>
    </div>
  );
}

export default App;
