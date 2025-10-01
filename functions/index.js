// /**
//  * Import function triggers from their respective submodules:
//  *
//  * const {onCall} = require("firebase-functions/v2/https");
//  * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
//  *
//  * See a full list of supported triggers at https://firebase.google.com/docs/functions
//  */

// const {setGlobalOptions} = require("firebase-functions");
// const {onRequest} = require("firebase-functions/https");
// const logger = require("firebase-functions/logger");

// // For cost control, you can set the maximum number of containers that can be
// // running at the same time. This helps mitigate the impact of unexpected
// // traffic spikes by instead downgrading performance. This limit is a
// // per-function limit. You can override the limit for each function using the
// // `maxInstances` option in the function's options, e.g.
// // `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// // NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// // functions should each use functions.runWith({ maxInstances: 10 }) instead.
// // In the v1 API, each function can only serve one request per container, so
// // this will be the maximum concurrent request count.
// setGlobalOptions({ maxInstances: 10 });

// // Create and deploy your first functions
// // https://firebase.google.com/docs/functions/get-started

// // exports.helloWorld = onRequest((request, response) => {
// //   logger.info("Hello logs!", {structuredData: true});
// //   response.send("Hello from Firebase!");
// // });


// // functions/index.js
// const { setGlobalOptions } = require('firebase-functions/v2');
// const { onCall, HttpsError } = require('firebase-functions/v2/https');
// const logger = require('firebase-functions/logger');
// const admin = require('firebase-admin');

// try { admin.initializeApp(); } catch (_) {}

// // Set global options (match your client region)
// setGlobalOptions({ region: 'asia-south1', maxInstances: 10 });

// // Simple, safe idea bank for MVP (no external LLM yet)
// const IDEAS = {
//   plastic: [
//     'Cut and use bottles as planters or herb pots (easy).',
//     'Make a bird feeder from a cleaned bottle (easy).',
//     'Create a storage caddy by cutting and taping two bottles (easy).',
//   ],
//   paper: [
//     'Shred and use as compost carbon layer (easy).',
//     'Fold waste paper into seedling pots (easy).',
//     'Make gift wrap or origami decorations (easy).',
//   ],
//   metal: [
//     'Clean tins → pencil holders or tool cups (easy).',
//     'Flatten can tabs for simple keychains (easy).',
//   ],
//   polythene: [
//     'Weave strong bags from polythene strips (medium).',
//     'Use clean sheets as drawer liners (easy).',
//   ],
//   ewaste: [
//     'Remove batteries safely and take to a certified recycler (safety first).',
//     'Reuse old cables as labeled spares; avoid DIY on mains-powered items.',
//   ],
//   clothes: [
//     'Cut worn T-shirts into cleaning rags (easy).',
//     'Upcycle denim into tote bags (medium).',
//   ],
//   regiform: [
//     'Use as fragile-item padding for storage (easy).',
//     'Make seed-starting trays (poke drainage holes) (easy).',
//   ],
// };

// // Callable function (works with httpsCallable on the client)
// exports.reuseIdeas = onCall(async (request) => {
//   const uid = request.auth?.uid;
//   if (!uid) {
//     throw new HttpsError('unauthenticated', 'Sign in required.');
//   }

//   const items = Array.isArray(request.data?.items) ? request.data.items : [];
//   const city = String(request.data?.city || '');
//   const district = String(request.data?.district || '');

//   const where = city || district || 'your area';
//   const lines = [
//     `Here are some reuse ideas for ${items.join(', ') || 'your items'} in ${where}:`,
//   ];

//   const picked = new Set();
//   for (const raw of items) {
//     const key = String(raw || '').toLowerCase();
//     const list = IDEAS[key] || [];
//     for (const idea of list) {
//       const sig = `${key}:${idea}`;
//       if (!picked.has(sig)) {
//         lines.push(`• (${key}) ${idea}`);
//         picked.add(sig);
//       }
//       if (picked.size >= 8) break;
//     }
//     if (picked.size >= 8) break;
//   }

//   if (picked.size === 0) {
//     lines.push('• Try general upcycling: planters, organizers, or donate items in good condition.');
//   }
//   lines.push('For e-waste or hazardous items, prefer certified recycling centers nearby.');

//   return { text: lines.join('\n') };
// });




const { setGlobalOptions } = require('firebase-functions/v2');
const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const logger = require('firebase-functions/logger');
const admin = require('firebase-admin');

try { admin.initializeApp(); } catch (_) {}

// Set global options (match your client region)
setGlobalOptions({ region: 'asia-south1', maxInstances: 10 });

// Simple, safe idea bank for MVP (no external LLM yet)
const IDEAS = {
  plastic: [
    'Cut and use bottles as planters or herb pots (easy).',
    'Make a bird feeder from a cleaned bottle (easy).',
    'Create a storage caddy by cutting and taping two bottles (easy).',
  ],
  paper: [
    'Shred and use as compost carbon layer (easy).',
    'Fold waste paper into seedling pots (easy).',
    'Make gift wrap or origami decorations (easy).',
  ],
  metal: [
    'Clean tins → pencil holders or tool cups (easy).',
    'Flatten can tabs for simple keychains (easy).',
  ],
  polythene: [
    'Weave strong bags from polythene strips (medium).',
    'Use clean sheets as drawer liners (easy).',
  ],
  ewaste: [
    'Remove batteries safely and take to a certified recycler (safety first).',
    'Reuse old cables as labeled spares; avoid DIY on mains-powered items.',
  ],
  clothes: [
    'Cut worn T-shirts into cleaning rags (easy).',
    'Upcycle denim into tote bags (medium).',
  ],
  regiform: [
    'Use as fragile-item padding for storage (easy).',
    'Make seed-starting trays (poke drainage holes) (easy).',
  ],
};

// Callable function (works with httpsCallable on the client)
exports.reuseIdeas = onCall(async (request) => {
  const uid = request.auth?.uid;
  if (!uid) {
    throw new HttpsError('unauthenticated', 'Sign in required.');
  }

  const items = Array.isArray(request.data?.items) ? request.data.items : [];
  const city = String(request.data?.city || '');
  const district = String(request.data?.district || '');

  const where = city || district || 'your area';
  const lines = [
    `Here are some reuse ideas for ${items.join(', ') || 'your items'} in ${where}:`,
  ];

  const picked = new Set();
  for (const raw of items) {
    const key = String(raw || '').toLowerCase();
    const list = IDEAS[key] || [];
    for (const idea of list) {
      const sig = `${key}:${idea}`;
      if (!picked.has(sig)) {
        lines.push(`• (${key}) ${idea}`);
        picked.add(sig);
      }
      if (picked.size >= 8) break;
    }
    if (picked.size >= 8) break;
  }

  if (picked.size === 0) {
    lines.push('• Try general upcycling: planters, organizers, or donate items in good condition.');
  }
  lines.push('For e-waste or hazardous items, prefer certified recycling centers nearby.');

  return { text: lines.join('\n') };
});

/**
 * Points calculation function
 * Triggered when a recycle form is created.
 * Adds points to user profile based on totalKg.
 */
exports.calculatePoints = onDocumentCreated("recycleForms/{formId}", async (event) => {
  const snap = event.data; // DocumentSnapshot
  if (!snap) return;

  const formData = snap.data() || {};
  const totalKg = Number(formData.totalKg || 0);
  const uid = String(formData.uid || "");

  if (!uid) {
    logger.warn("calculatePoints: missing uid on form");
    return;
  }

  logger.info(`New recycle form for user ${uid}, totalKg: ${totalKg}`);

  const pointsEarned = Math.floor(totalKg);

  try {
    // Update the recycle form document with pointsEarned
    await snap.ref.update({
      pointsEarned,
      pointsAwarded: true,
    });

    // Increment the user's points in their profile (merge to create if missing)
    const userRef = admin.firestore().collection("users").doc(uid);
    await userRef.set({
      points: admin.firestore.FieldValue.increment(pointsEarned),
    }, { merge: true });

    logger.info(`Awarded ${pointsEarned} points to user ${uid}`);
  } catch (error) {
    logger.error("Error awarding points:", error);
  }
});
