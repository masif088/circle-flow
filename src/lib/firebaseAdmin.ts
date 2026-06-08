import admin from "firebase-admin";

if (!admin.apps.length) {
  try {
    // Memuat service account dari file di root project
    const serviceAccount = require("../../circle-flow-3795f-firebase-adminsdk-fbsvc-797f4e6db7.json");
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error) {
    console.error("Firebase Admin initialization error:", error);
  }
}

export const adminAuth = admin.auth();
export default admin;
