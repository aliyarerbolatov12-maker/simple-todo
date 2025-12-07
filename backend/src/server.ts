import "dotenv/config";
import app from "./app";
import prisma from "@common/config/prisma";

async function main() {
  const PORT = process.env.PORT || 3000;

  try {
    await prisma.$connect();
    console.log("Database connected successfully!");
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("Failed to connect to the database:", err);
    process.exit(1);
  }
}

main();
