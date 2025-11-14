import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { createRequire } from "module";

// Dùng createRequire để import JSON
const require = createRequire(import.meta.url);
const serviceAccountKey = require("./serviceAccountKey.json");

const app = initializeApp({
  credential: cert(serviceAccountKey),
  databaseURL: "https://budget-f1fb9-default-rtdb.firebaseio.com"
});

const auth = getAuth(app);
export default auth;
