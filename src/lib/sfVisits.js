export const sfCheckedAt = '2026-12-22';

function rate(price, duration, basis, description) {
  return { price, currency: 'USD', duration, basis, description };
}

const dogpatchBooking = 'https://book.peek.com/s/2530f333-35eb-43fc-b661-6c7d3c95dfea/';
const worthyBooking = 'https://dashboard.boulevard.io/booking/businesses/ad2967e6-6699-4e83-9478-8dba04b9cb90/widget?locationId=7e741c1a-ab15-4960-93f3-ac02f9f388db&path=%2Fcart%2Fmenu%2FCore+Services%2F';

export const sfVisits = {
  54: {
    source: 'https://banyasf.com/essentials/',
    description: 'Buy a bathhouse pass at check-in. The standard pass covers three hours at any time. Bring photo ID. Treatments require a separate reservation.',
    rates: [
      rate(72, '3 hours', 'per person', 'Basic Banya Pass, valid anytime.'),
      rate(60, '3 hours', 'per person', 'Happy Hour Pass for weekday entry from noon to 4 p.m.'),
      rate(95, 'All day', 'per person', 'All Day Pass.'),
    ],
  },
  55: {
    source: 'https://kabukisprings.com/springs-pricing-info/',
    booking: 'https://go.booker.com/location/kabuki',
    description: 'Reserve a communal bath in Japantown. Your reservation has a fixed end time. Check the bathing schedule before choosing a day.',
    rates: [rate(49, '2½ hours', 'per person', 'Baths-only reservation, any day of the week.')],
  },
  57: {
    source: 'https://www.onsensf.com/bathing',
    booking: 'https://www.exploretock.com/onsenurbanbathandrestaurant/',
    description: 'Reserve a bath at Onsen in the Tenderloin. Choose a time on the bathing schedule for your group. A robe, towel and sandals are included.',
    rates: [rate(50, '2 hours', 'per person', 'Communal bath admission. Up to four guests per reservation.')],
  },
  62: {
    source: 'https://www.dogpatchpaddle.com/sauna/',
    booking: dogpatchBooking + 'wqA07',
    description: 'Book a seat or the whole four-person sauna at Crane Cove Park. Choose the sauna-and-plunge ticket if you want the cold plunge.',
    rates: [
      rate(25, '60 min', 'per person', 'One seat in the shared sauna.'),
      { ...rate(35, '60 min', 'per person', 'Shared sauna and cold plunge.'), amenity: 'cold_plunge', booking_url: dogpatchBooking + '9Rglv' },
      { ...rate(100, '60 min', 'per group of up to 4', 'Private sauna.'), booking_url: dogpatchBooking + 'Y7DLw' },
      { ...rate(140, '60 min', 'per group of up to 4', 'Private sauna and cold plunge.'), booking_url: dogpatchBooking + 'p7koA' },
    ],
  },
  545: {
    source: 'https://www.thisisfjord.com/',
    booking: 'https://fjord.try.be/',
    description: 'In Sausalito, book a shared floating sauna session by the seat or reserve a private sauna for up to six guests.',
    rates: [
      rate(45, '90 min', 'per person', 'Shared floating sauna session.'),
      rate(270, '2 hours', 'per group of up to 6', 'Private sauna and lounge area.'),
    ],
  },
  547: {
    source: 'https://www.albanysauna.com/sauna',
    website: 'https://www.albanysauna.com/sauna',
    description: 'Reserve a private Finnish sauna in Albany by calling 510-525-6262 or texting 510-917-1385. The sauna time includes a separate ten minutes afterward to change.',
    rates: [
      rate(35, '30 min', 'per room for 1', 'Private sauna for one.'),
      rate(50, '45 min', 'per room for 1', 'Private sauna for one.'),
      rate(65, '60 min', 'per room for 1', 'Private sauna for one.'),
    ],
  },
  549: {
    source: 'https://worthyselfcare.com/pricing-new/',
    booking: worthyBooking + 'p_1f2ce72e-aadf-480c-9eae-18c68198b9e6&visitType=SELF_VISIT',
    description: 'Book a 30- or 50-minute infrared sauna in Berkeley. The standard rates cover one person. A second guest costs $25 extra.',
    rates: [
      rate(50, '30 min', 'per person', 'Standard infrared sauna session.'),
      { ...rate(68, '50 min', 'per person', 'Extended infrared sauna session.'), booking_url: worthyBooking + 'p_b710f487-0728-42d8-87eb-0af49fe19212&visitType=SELF_VISIT' },
    ],
  },
  550: {
    source: 'https://www.piedmontsprings.com/sauna-steam',
    booking: 'https://www.piedmontsprings.com/sauna-steam',
    description: 'Choose the dry sauna or steam room in Oakland. The room is private for your party of up to four. Each person pays separately and gets an extra 15 minutes to cool down.',
    rates: [
      rate(22, '30 min', 'per person', 'Private sauna or steam room.'),
      rate(25, '45 min', 'per person', 'Private sauna or steam room.'),
    ],
  },
  552: {
    source: 'https://www.bayspaca.com/general-7',
    description: 'Walk in for a day pass at Bay Spa in Santa Clara. You can spend up to five hours in the spa before an hourly overstay charge applies.',
    rates: [rate(40, 'Up to 5 hours', 'per person', 'Day pass. Treatment time is excluded from the five-hour limit.')],
  },
  554: {
    source: 'https://immersionspa.com/day-pass/',
    description: 'Buy the spa pass at the front desk in Palo Alto. Towels, robe and slippers are provided. The bathing facilities are gender-separated.',
    rates: [rate(45, 'No time limit', 'per person', 'One entry during opening hours. Buy onsite. Re-entry requires another pass.')],
  },
  565: {
    source: 'https://touchstoneclimbing.com/mission-cliffs/membership-and-passes/',
    description: 'The sauna is part of Mission Cliffs climbing gym. Buy a gym day pass for your visit. There is no separately scheduled sauna session.',
    rates: [
      rate(35, 'Gym day pass', 'per person', 'Standard adult admission.'),
      rate(30, 'Gym day pass', 'per person', 'Early-bird entry before 3 p.m. on non-holiday weekdays.'),
    ],
  },
};
