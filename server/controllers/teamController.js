import { Team } from "../models/Team.js";

export async function createTeamMember(req, res) {
  const body = req.body;
  if (typeof body.tags === "string") {
    try {
      body.tags = JSON.parse(body.tags);
    } catch (e) {
      body.tags = body.tags.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }
  if (req.file) {
    body.image = `/uploads/${req.file.filename}`;
  }
  const member = await Team.create(body);
  await member.populate("tags");
  res.status(201).json(member);
}

export async function getAllTeamMembers(req, res) {
  const team = await Team.find().populate("tags").sort({ createdAt: -1 });
  res.json(team);
}

export async function getTeamMemberById(req, res) {
  const member = await Team.findById(req.params.id).populate("tags");
  if (!member) {
    res.status(404).json({ error: "Team member not found" });
    return;
  }
  res.json(member);
}

export async function updateTeamMember(req, res) {
  const body = req.body;
  if (typeof body.tags === "string") {
    try {
      body.tags = JSON.parse(body.tags);
    } catch (e) {
      body.tags = body.tags.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }
  if (req.file) {
    body.image = `/uploads/${req.file.filename}`;
  }
  const member = await Team.findByIdAndUpdate(
    req.params.id,
    body,
    { new: true, runValidators: true }
  ).populate("tags");
  if (!member) {
    res.status(404).json({ error: "Team member not found" });
    return;
  }
  res.json(member);
}

export async function deleteTeamMember(req, res) {
  const member = await Team.findByIdAndDelete(req.params.id);
  if (!member) {
    res.status(404).json({ error: "Team member not found" });
    return;
  }
  res.json({ message: "Team member deleted" });
}
