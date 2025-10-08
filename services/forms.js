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
