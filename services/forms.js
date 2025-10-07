// // // services/forms.js
// // import {
// //     addDoc,
// //     collection,
// //     doc,
// //     runTransaction,
// //     serverTimestamp,
// //   } from 'firebase/firestore';
// //   import { auth, db } from '../firebase';
  
// //   /**
// //    * Persists the recycle form and atomically increments the user's points.
// //    * Points rule: 1 kg = 1 point
// //    *
// //    * @param {{categories: Record<string, number>, city: string, district: string}} payload
// //    * @returns {Promise<{formId: string, points: number}>}
// //    */
// //   export async function submitRecycleForm(payload) {
// //     const user = auth.currentUser;
// //     if (!user) throw new Error('You must be signed in.');
  
// //     // total points = sum of kg values
// //     const points = Object.values(payload.categories || {}).reduce(
// //       (sum, v) => sum + (Number(v) || 0),
// //       0
// //     );
  
// //     // 1) create form document
// //     const formRef = await addDoc(collection(db, 'recycleForms'), {
// //       userId: user.uid,
// //       categories: payload.categories,
// //       city: payload.city,
// //       district: payload.district,
// //       totalKg: points,
// //       points, // duplicate for convenience
// //       status: 'submitted',
// //       createdAt: serverTimestamp(),
// //       updatedAt: serverTimestamp(),
// //     });
  
// //     // 2) increment user's points atomically
// //     await runTransaction(db, async (tx) => {
// //       const userRef = doc(db, 'users', user.uid);
// //       const snap = await tx.get(userRef);
  
// //       if (snap.exists()) {
// //         const prev = Number(snap.data()?.points || 0);
// //         tx.update(userRef, {
// //           points: prev + points,
// //           updatedAt: serverTimestamp(),
// //         });
// //       } else {
// //         // if user doc didn't exist, create a basic one
// //         tx.set(userRef, {
// //           email: user.email || '',
// //           role: 'user',
// //           points,
// //           status: 'active',
// //           createdAt: serverTimestamp(),
// //           updatedAt: serverTimestamp(),
// //         });
// //       }
// //     });
  
// //     return { formId: formRef.id, points };
// //   }
  

// // services/forms.js
// import {
//     addDoc,
//     collection,
//     doc,
//     runTransaction,
//     serverTimestamp,
//   } from 'firebase/firestore';
//   import { auth, db } from '../firebase';
  
//   // Badge helper (same thresholds as your Home screen)
//   function getUserLevel(points) {
//     if (points >= 100) return 'Earth Champion';
//     if (points >= 50)  return 'Eco Star';
//     if (points >= 20)  return 'Eco Learner';
//     return 'Beginner Recycler';
//   }
  
//   /**
//    * Persist recycle form and increment user points atomically.
//    * 1 kg = 1 point
//    *
//    * @param {{categories: Record<string, number>, city: string, district: string}} payload
//    * @returns {Promise<{formId: string, points: number}>}
//    */
//   export async function submitRecycleForm(payload) {
//     const user = auth.currentUser;
//     if (!user) throw new Error('You must be signed in.');
  
//     // total points = sum of kg values
//     const points = Object.values(payload.categories || {}).reduce(
//       (sum, v) => sum + (Number(v) || 0),
//       0
//     );
  
//     // --- helpful diagnostics in dev ---
//     console.log('[forms] uid =', user.uid);
//     console.log('[forms] payload =', JSON.stringify(payload));
  
//     // 1) Create form document (fields that satisfy your rules)
//     const formRef = await addDoc(collection(db, 'recycleForms'), {
//       uid: user.uid,                              // 👈 required by your rules
//       categories: payload.categories,             // map
//       district: payload.district,                 // string
//       city: payload.city,                         // string
//       totalKg: points,                            // number
//       pointsEarned: points,                       // number (optional in rules but useful)
//       pointsAwarded: false,                       // bool (optional)
//       status: 'submitted',                        // string
//       createdAt: serverTimestamp(),               // 👈 required by your rules
//       // (omit updatedAt to keep rules simple)
//     });
  
//     // 2) Increment user's points atomically
//     await runTransaction(db, async (tx) => {
//       const userRef = doc(db, 'users', user.uid);
//       const snap = await tx.get(userRef);
  
//       if (!snap.exists()) {
//         // Create minimal doc that passes your "create" rules:
//         // - role must be 'customer' or 'center'
//         // - points must be absent or 0 on create
//         tx.set(userRef, {
//           email: user.email || '',
//           role: 'customer',
//           points: 0,
//           userLevel: 'Beginner Recycler',
//           createdAt: serverTimestamp(),
//         });
//       }
  
//       const prev = snap.exists() ? Number(snap.data()?.points || 0) : 0;
//       const next = Number((prev + points).toFixed(1));
//       const level = getUserLevel(next);
  
//       // Your update rule allows only these two keys and only non-decreasing points.
//       tx.update(userRef, {
//         points: next,
//         userLevel: level,
//       });
//     });
  
//     return { formId: formRef.id, points };
//   }
  

// services/forms.js
import { addDoc, collection, doc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

function getUserLevel(points) {
  if (points >= 100) return 'Earth Champion';
  if (points >= 50)  return 'Eco Star';
  if (points >= 20)  return 'Eco Learner';
  return 'Beginner Recycler';
}

export async function submitRecycleForm(payload) {
  const user = auth.currentUser;
  if (!user) throw new Error('You must be signed in.');

  const points = Object.values(payload.categories || {}).reduce(
    (sum, v) => sum + (Number(v) || 0), 0
  );

  console.log('[forms] uid =', user.uid);
  console.log('[forms] payload =', JSON.stringify(payload));

  const formRef = await addDoc(collection(db, 'recycleForms'), {
    uid: user.uid,
    categories: payload.categories,
    district: payload.district,
    city: payload.city,
    totalKg: points,
    pointsEarned: points,
    pointsAwarded: false,
    status: 'submitted',
    createdAt: serverTimestamp(),
  });

  await runTransaction(db, async (tx) => {
    const userRef = doc(db, 'users', user.uid);
    const snap = await tx.get(userRef);

    if (!snap.exists()) {
      tx.set(userRef, {
        email: user.email || '',
        role: 'customer',
        points: 0,
        userLevel: 'Beginner Recycler',
        createdAt: serverTimestamp(),
      });
    }

    const prev = snap.exists() ? Number(snap.data()?.points || 0) : 0;
    const next = Number((prev + points).toFixed(1));
    tx.update(userRef, { points: next, userLevel: getUserLevel(next) });
  });

  return { formId: formRef.id, points };
}
