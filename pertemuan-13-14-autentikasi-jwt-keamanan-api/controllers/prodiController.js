// Mini Project - Pertemuan 13-14: Controller Prodi (sudah lengkap)

const Prodi = require("../models/prodiModel");

exports.getAll = async (req, res) => {
  const data = await Prodi.find();
  res.json(data);
};

exports.create = async (req, res) => {
  const prodi = await Prodi.create(req.body);
  res.status(201).json(prodi);
};

exports.update = async (req, res) => {
  const data = await Prodi.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!data) throw { status: 404, message: "Tidak ditemukan" };
  res.json(data);
};

exports.remove = async (req, res) => {
  const data = await Prodi.findByIdAndDelete(req.params.id);
  if (!data) throw { status: 404, message: "Tidak ditemukan" };
  res.status(204).send();
};
