function isString(v: unknown): v is string {
  return typeof v === "string";
}
function print(v: unknown) {
  if (isString(v)) console.log(v.toUpperCase());
  else console.log("Not a string");
}
