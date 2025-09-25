// scripts/checkUser.js
const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json');

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();

async function checkByEmail(email) {
  try {
    const user = await admin.auth().getUserByEmail(email);
    console.log('✅ Auth user exists:', user.uid, user.email);
    const prof = await db.doc(`users/${user.uid}`).get();
    console.log('📄 Firestore profile exists?', prof.exists);
    if (prof.exists) console.log('Profile:', prof.data());
  } catch (e) {
    if (e.code === 'auth/user-not-found') console.log('❌ No Auth user with that email.');
    else console.error(e);
  }
}

async function checkByUid(uid) {
  try {
    const user = await admin.auth().getUser(uid);
    console.log('✅ Auth user exists:', user.uid, user.email);
    const prof = await db.doc(`users/${uid}`).get();
    console.log('📄 Firestore profile exists?', prof.exists);
    if (prof.exists) console.log('Profile:', prof.data());
  } catch (e) {
    if (e.code === 'auth/user-not-found') console.log('❌ No Auth user with that UID.');
    else console.error(e);
  }
}

const [mode, value] = process.argv.slice(2);
if (mode === 'email') checkByEmail(value);
else if (mode === 'uid') checkByUid(value);
else console.log('Usage:\n  node scripts/checkUser.js email test@example.com\n  node scripts/checkUser.js uid <UID>');
