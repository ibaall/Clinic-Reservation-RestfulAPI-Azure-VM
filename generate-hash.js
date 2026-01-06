const bcrypt = require("bcrypt");

async function generateHash() {
  const password = "admin123";
  const hash = await bcrypt.hash(password, 10);
  
  console.log("Password:", password);
  console.log("Hash:", hash);
  console.log("\nSQL Query:");
  console.log(`INSERT INTO users (name, email, password, role) VALUES ('Admin', 'admin@clinic.com', '${hash}', 'admin');`);
}

generateHash();