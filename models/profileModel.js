let profiles = [
  {
    id: 1,
    name: "Aliya Nazarbayeva",
    email: "aliya@example.com",
    title: "Backend Developer",
    bio: "Node.js and Express enthusiast"
  }
];
let nextId = 2;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((p) => p.id === id);
}

function create(data) {
  const newProfile = { id: nextId++, ...data };
  profiles.push(newProfile);
  return newProfile;
}

function update(id, data) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;
  profiles[index] = { id, ...data };
  return profiles[index];
}

function remove(id) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;
  profiles.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
