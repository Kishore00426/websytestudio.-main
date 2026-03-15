import { Work } from "../models/Work.js";

export async function createWork(req, res) {
  const body = req.body;
  if (req.file) {
    body.imageUrl = `/uploads/${req.file.filename}`;
  }
  const work = await Work.create(body);
  await work.populate([{ path: "planTitle", select: "title" }, { path: "tags" }]);
  res.status(201).json(work);
}

export async function getAllWorks(req, res) {
  const works = await Work.find()
    .populate("planTitle", "title")
    .populate("tags")
    .sort({ createdAt: -1 });
  res.json(works);
}

export async function getWorkById(req, res) {
  const work = await Work.findById(req.params.id)
    .populate("planTitle", "title")
    .populate("tags");
  if (!work) {
    res.status(404).json({ error: "Work not found" });
    return;
  }
  res.json(work);
}

export async function updateWork(req, res) {
  const body = req.body;
  if (req.file) {
    body.imageUrl = `/uploads/${req.file.filename}`;
  }
  const work = await Work.findByIdAndUpdate(
    req.params.id,
    body,
    { new: true, runValidators: true }
  )
    .populate("planTitle", "title")
    .populate("tags");
  if (!work) {
    res.status(404).json({ error: "Work not found" });
    return;
  }
  res.json(work);
}

export async function deleteWork(req, res) {
  const work = await Work.findByIdAndDelete(req.params.id);
  if (!work) {
    res.status(404).json({ error: "Work not found" });
    return;
  }
  res.json({ message: "Work deleted" });
}
