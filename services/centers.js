// services/centers.js
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';

const norm  = s => (s || '').toString().trim().toLowerCase();
const canon = s => norm(s).replace(/[^a-z0-9]/g, '');
const overlapCount = (a = [], b = []) => {
  const setB = new Set(b);
  let n = 0; for (const x of a) if (setB.has(x)) n++; return n;
};

/**
 * Returns ALL centers that match by city or district (with robust fallbacks).
 * Each center is decorated with { overlap, score } but NOT filtered out.
 */
export async function findNearbyCentersByCityDistrict({
  city = '',
  district = '',
  formCategoriesKeys = [],
}) {
  const nc = norm(city);
  const nd = norm(district);
  const results = new Map();

  // 1) Prefer normalized fields if present
  try {
    const qCityN = query(collection(db, 'recycleCenters'), where('location.cityNorm', '==', nc));
    const qDistN = query(collection(db, 'recycleCenters'), where('location.districtNorm', '==', nd));
    const [s1, s2] = await Promise.all([getDocs(qCityN), getDocs(qDistN)]);
    s1.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));
    s2.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));
  } catch (_) {}

  // 2) Fallback to raw (older docs / case differences)
  if (results.size < 3) {
    try {
      const qCity = query(collection(db, 'recycleCenters'), where('location.city', '==', city));
      const qDist = query(collection(db, 'recycleCenters'), where('location.district', '==', district));
      const [s1, s2] = await Promise.all([getDocs(qCity), getDocs(qDist)]);
      s1.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));
      s2.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));
    } catch (_) {}
  }

  // 3) Last resort: small scan + normalized compare (OK for small datasets)
  if (results.size === 0) {
    const sAll = await getDocs(collection(db, 'recycleCenters'));
    sAll.forEach(d => {
      const data = d.data();
      const cd = norm(data.location?.district);
      const cc = norm(data.location?.city);
      if (cd === nd || cc === nc) results.set(d.id, { id: d.id, ...data });
    });
  }

  // Decorate with overlap + score; don't filter here
  const keysCanon = formCategoriesKeys.map(canon);
  const list = [...results.values()].map(c => {
    const accCanon = (c.acceptedItems || []).map(canon);
    const overlap  = overlapCount(accCanon, keysCanon);
    const score =
      (norm(c.location?.city) === nc ? 3 : 0) +
      (norm(c.location?.district) === nd ? 2 : 0) +
      overlap * 2;
    return { ...c, overlap, score };
  }).sort((a, b) => b.score - a.score);

  return list;
}
