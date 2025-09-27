// scripts/backfillCentersNormalize.js (or put in a dev screen)
import { getDocs, collection, updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

const norm = s => (s || '').toLowerCase().trim();
const trim = s => (s || '').trim();

export async function backfillCentersNormalize() {
  const snap = await getDocs(collection(db, 'recycleCenters'));
  const updates = [];
  snap.forEach(d => {
    const c = d.data();
    const city = trim(c?.location?.city);
    const district = trim(c?.location?.district);
    if (!c.location || !city || !district ||
        c.location.city !== city ||
        c.location.district !== district ||
        !c.location.cityNorm || !c.location.districtNorm) {
      updates.push(updateDoc(doc(db, 'recycleCenters', d.id), {
        'location.city': city,
        'location.district': district,
        'location.cityNorm': norm(city),
        'location.districtNorm': norm(district),
      }));
    }
  });
  await Promise.all(updates);
  console.log('✅ backfill complete');
}
