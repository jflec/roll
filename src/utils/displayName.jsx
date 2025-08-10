export function getDisplayName(user) {
  return (
    user?.displayName ||
    user?.providerData?.[0]?.displayName ||
    (user?.email ? user.email.split("@")[0] : null) ||
    "Player"
  );
}
