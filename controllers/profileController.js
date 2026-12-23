const Profile = require("../models/profileModel");

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

exports.getAllProfiles = (req, res) => {
  res.status(200).json(Profile.getAll());
};

exports.getProfileById = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid profile ID" });

  const profile = Profile.getById(id);
  if (!profile) return res.status(404).json({ error: "Profile not found" });

  res.status(200).json(profile);
};

exports.createProfile = (req, res) => {
  const { name, email, title, bio } = req.body;
  const created = Profile.create({
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim()
  });
  res.status(201).json(created);
};

exports.updateProfile = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid profile ID" });

  const { name, email, title, bio } = req.body;
  const updated = Profile.update(id, {
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim()
  });

  if (!updated) return res.status(404).json({ error: "Profile not found" });
  res.status(200).json(updated);
};

exports.deleteProfile = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid profile ID" });

  const deleted = Profile.remove(id);
  if (!deleted) return res.status(404).json({ error: "Profile not found" });

  res.status(200).json({ message: "Profile deleted" });
};
