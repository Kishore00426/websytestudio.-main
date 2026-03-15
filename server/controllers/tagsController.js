import { Tag } from "../models/Tag.js";

export async function createTag(req, res) {
  const tag = await Tag.create(req.body);
  res.status(201).json(tag);
}

export async function getAllTags(req, res) {
  const tags = await Tag.find().sort({ name: 1 });
  res.json(tags);
}

export async function getTagById(req, res) {
  const tag = await Tag.findById(req.params.id);
  if (!tag) {
    res.status(404).json({ error: "Tag not found" });
    return;
  }
  res.json(tag);
}

export async function updateTag(req, res) {
  const tag = await Tag.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!tag) {
    res.status(404).json({ error: "Tag not found" });
    return;
  }
  res.json(tag);
}

export async function deleteTag(req, res) {
  const tag = await Tag.findByIdAndDelete(req.params.id);
  if (!tag) {
    res.status(404).json({ error: "Tag not found" });
    return;
  }
  res.json({ message: "Tag deleted" });
}
