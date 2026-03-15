import { Plans } from "../models/Plans.js";

export async function createPlans(req, res) {
  const plans = await Plans.create(req.body);
  res.status(201).json(plans);
}

export async function getAllPlans(req, res) {
  const plans = await Plans.find().sort({ createdAt: -1 });
  res.json(plans);
}

export async function getPlanById(req, res) {
  const plan = await Plans.findById(req.params.id);
  if (!plan) {
    res.status(404).json({ error: "Plan not found" });
    return;
  }
  res.json(plan);
}

export async function updatePlan(req, res) {
  const plan = await Plans.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!plan) {
    res.status(404).json({ error: "Plan not found" });
    return;
  }
  res.json(plan);
}

export async function deletePlan(req, res) {
  const plan = await Plans.findByIdAndDelete(req.params.id);
  if (!plan) {
    res.status(404).json({ error: "Plan not found" });
    return;
  }
  res.json({ message: "Plan deleted" });
}
