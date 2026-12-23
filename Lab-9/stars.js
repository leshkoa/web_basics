const rows = [9, 17, 23, 27, 29];

for (let i = 0; i < rows.length; i++) {
  console.log("*".repeat(rows[i]));
}
for (let i = rows.length - 1; i >= 0; i--) {
  console.log("*".repeat(rows[i]));
}