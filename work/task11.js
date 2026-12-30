let count = 1;

function createUserProfile(baseInfo, preferences, contacts) {
  const profile = { id: count };

  Object.assign(profile, baseInfo, preferences, contacts);

  count += 1;

  return profile;
}