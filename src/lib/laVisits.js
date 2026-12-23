export const laCheckedAt = '2026-12-23';

function admission(price, duration, description) {
  return { price, currency: 'USD', duration, basis: 'per person', description };
}

export const laVisits = {
  648: {
    source: 'https://wispausa.com/faqs/',
    hours: 'Open 24 hours daily.',
    hoursSource: 'https://wispausa.com/contact/',
    description: 'Walk in for the day pass on Wilshire Boulevard near MacArthur Park. The pass includes the baths, saunas, steam room, towels and locker. Treatments are optional.',
    rates: [admission(40, 'Day pass', 'Regular daily admission. No reservation required.')],
  },
  650: {
    source: 'https://olympicspala.com/?page_id=1723',
    booking: 'https://olympicspala.com/?page_id=4352',
    hours: '9 a.m.–9 p.m. on operating days. Check the posted closure dates before booking.',
    description: 'This women-only Korean spa on West Olympic Boulevard offers a Spa Day for the pools, saunas and lounges. Reserve online in advance. The operator requires a $20 nonrefundable deposit at booking.',
    rates: [admission(60, 'Spa Day', 'Nonmember admission. Reserve a Spa Day appointment. No treatment purchase required.')],
  },
  651: {
    source: 'https://beverlywellnesshotsprings.com/',
    hours: '10 a.m.–8 p.m. daily during regular hours. Holiday hours vary.',
    description: 'Walk in for the pools, steam room and sauna at Beverly and Oxford, on the Koreatown–Larchmont border. Admission covers 2½ hours. Scrubs and massages can be booked separately.',
    rates: [
      admission(50, '2½ hours', 'Monday–Friday, excluding holidays.'),
      admission(55, '2½ hours', 'Saturday, Sunday and holidays.'),
    ],
  },
  660: {
    source: 'https://www.rivierakoreanspa.com/',
    hours: '9 a.m.–10 p.m. daily, including holidays.',
    description: 'The adult spa pass in Torrance covers a single entry. You can use the saunas and baths until closing. Scrubs and massages are optional.',
    rates: [admission(35, 'Until closing', 'Adult spa pass. One entry, with no re-entry.')],
  },
  950: {
    source: 'https://kspala.com/',
    hours: 'Sun–Tue and Thu 9 a.m.–10 p.m. Fri–Sat 9 a.m.–11 p.m. Closed Wednesday.',
    hoursSource: 'https://kspala.com/visit-us',
    description: 'Walk in for up to six hours at this City of Industry spa. The baths are separated by gender, and the five themed sauna rooms are shared. You can visit without booking a scrub or massage.',
    rates: [admission(40, 'Up to 6 hours', 'General admission. No reservation required.')],
  },
};
