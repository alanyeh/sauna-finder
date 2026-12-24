import reviewedSources from './reviewedPhotoSources.json' with { type: 'json' };

// Credits follow the individual image when a gallery is reordered.
const yoraCredit = 'Photo by Jon Kreye, courtesy of Yora Nordic Spa';

export const photoCredits = {
  ...reviewedSources,
  "https://sauna-photos.kommasauna.com/venues/18fbf90d33d97676c8fbf75fa10e4733.webp": {
    credit: yoraCredit,
    alt: "Wood-lined sauna with two tiers of benches and a central heater at Yora Nordic Spa Brownstone.",
  },
  "https://sauna-photos.kommasauna.com/venues/d71c83715d5275e730225b4a67c6f5cf.webp": {
    credit: yoraCredit,
    alt: "Aerial view of Yora’s spa buildings and pools along the edge of Brownstone Quarry.",
  },
  "https://sauna-photos.kommasauna.com/venues/928e3d335442eae058eb60788711a764.webp": {
    credit: yoraCredit,
    alt: "Steam rises from an outdoor pool beneath the quarry cliffs at Yora.",
  },
  "https://sauna-photos.kommasauna.com/venues/8a87a0347f582249333de73aa3399713.webp": {
    credit: yoraCredit,
    alt: "Two cabins face an outdoor seating area at Yora Nordic Spa Brownstone.",
  },
  "https://sauna-photos.kommasauna.com/venues/e979c22eaf3c8428623248c1a5288eb8.webp": {
    credit: "AI-enhanced rendering courtesy of Elysian Nordic Spa",
    alt: "AI-enhanced aerial rendering of the planned Elysian Nordic Spa in the Poconos.",
  },
};
