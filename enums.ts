enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}
function greet(role: Role): string {
  return `Hello, ${role}`;
}
console.log(greet(Role.Admin));
