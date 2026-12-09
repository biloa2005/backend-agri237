import "dotenv/config";

import { ensureAdminExists } from "./auth/admin-bootstrap.js";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

await ensureAdminExists();

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});