// // // services/centers.js
// // import { collection, query, where, getDocs } from 'firebase/firestore';
// // import { db } from '../firebase';

// // // normalize strings
// // const norm = (s) => (s || '').toString().toLowerCase().trim();
// // // canonicalize category labels: remove non-alphanumerics ("e-waste" -> "ewaste")
// // const canon = (s) => norm(s).replace(/[^a-z0-9]/g, '');

// // // count overlap between two arrays of canonical labels
// // const overlapCount = (a = [], b = []) => {
// //   const setB = new Set(b);
// //   let n = 0;
// //   for (const x of a) if (setB.has(x)) n++;
// //   return n;
// // };

// // /**
// //  * Returns an array of centers inside the same district (and city when available),
// //  * each center decorated with: { overlap, score }.
// //  * You can filter in the UI: centers.filter(c => c.overlap > 0) or show all.
// //  */
// // export async function findNearbyCentersByCityDistrict({ city, district, formCategoriesKeys = [] }) {
// //   const nc = norm(city);
// //   const nd = norm(district);

// //   const results = new Map(); // id -> center

// //   // Query by city and district (always do both; merge)
// //   const qCity = query(collection(db, 'recycleCenters'), where('location.city', '==', city));
// //   const qDist = query(collection(db, 'recycleCenters'), where('location.district', '==', district));

// //   const [snapCity, snapDist] = await Promise.all([getDocs(qCity), getDocs(qDist)]);
// //   snapCity.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));
// //   snapDist.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));

// //   const keysCanon = formCategoriesKeys.map(canon);

// //   // Decorate + rank
// //   const list = [...results.values()].map((c) => {
// //     const accCanon = (c.acceptedItems || []).map(canon);
// //     const overlap = overlapCount(accCanon, keysCanon);

// //     const score =
// //       (norm(c.location?.city) === nc ? 3 : 0) +
// //       (norm(c.location?.district) === nd ? 2 : 0) +
// //       (overlap * 2); // reward centers that accept user's items

// //     return { ...c, overlap, score };
// //   });

// //   // Sort by score (city match > district match > item overlap)
// //   list.sort((a, b) => b.score - a.score);

// //   return list;
// // }



// // services/centers.js
// import { collection, query, where, getDocs } from 'firebase/firestore';
// import { db } from '../firebase';

// const norm = s => (s || '').toString().toLowerCase().trim();
// const canon = s => norm(s).replace(/[^a-z0-9]/g, '');
// const overlapCount = (a = [], b = []) => {
//   const setB = new Set(b);
//   let n = 0;
//   for (const x of a) if (setB.has(x)) n++;
//   return n;
// };

// /**
//  * Find centers by city/district (string-based).
//  * Returns array of { ...center, overlap, score }.
//  */
// export async function findNearbyCentersByCityDistrict({
//   city,
//   district,
//   formCategoriesKeys = [],
// }) {
//   const nc = norm(city);
//   const nd = norm(district);
//   const results = new Map(); // id -> center

//   // 1) Prefer normalized equality queries
//   const qCity = query(collection(db, 'recycleCenters'),
//     where('location.cityNorm', '==', nc));
//   const qDist = query(collection(db, 'recycleCenters'),
//     where('location.districtNorm', '==', nd));

//   const [snapCity, snapDist] = await Promise.all([getDocs(qCity), getDocs(qDist)]);
//   snapCity.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));
//   snapDist.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));

//   // 2) Fallback: if districtNorm is missing in some docs, do a loose raw district range
//   if (results.size === 0) {
//     const start = district;
//     const end = `${district}\uf8ff`;
//     const qDistRaw = query(
//       collection(db, 'recycleCenters'),
//       where('location.district', '>=', start),
//       where('location.district', '<=', end),
//     );
//     const snapDistRaw = await getDocs(qDistRaw);
//     snapDistRaw.forEach(d => results.set(d.id, { id: d.id, ...d.data() }));
//   }

//   const keysCanon = formCategoriesKeys.map(canon);

//   // 3) Decorate + rank (city match > district match > overlap)
//   const list = [...results.values()].map((c) => {
//     const accCanon = (c.acceptedItems || []).map(canon);
//     const overlap = overlapCount(accCanon, keysCanon);
//     const score =
//       (norm(c.location?.city) === nc ? 3 : 0) +
//       (norm(c.location?.district) === nd ? 2 : 0) +
//       overlap * 2;
//     return { ...c, overlap, score };
//   });

//   list.sort((a, b) => b.score - a.score);
//   return list;
// }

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
