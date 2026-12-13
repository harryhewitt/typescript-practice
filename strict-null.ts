function getUser(id: number): { name: string } | null {
  return id === 1 ? { name: "Alice" } : null;
}
const user = getUser(1);
if (user) {
  console.log(user.name.toUpperCase());
}
