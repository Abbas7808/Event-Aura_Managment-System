// Maps hall names to their local image paths
const hallImages = {
  'Pearl Continental Marquee': '/images/halls/pearl_continental.png',
  'Nishtar Hall': '/images/halls/nishtar_hall.png',
  'Rose Palace Marquee': '/images/halls/rose_palace.png',
  'Marhaba Banquet Hall': '/images/halls/marhaba_banquet.png',
  'Grand Taj Marquee': '/images/halls/grand_taj.png',
  'Royal Palace Marquee': '/images/halls/royal_palace_kohat.png',
  'Grand Marquee Kohat': '/images/halls/grand_marquee_kohat.png',
  'Al-Noor Banquet Hall': '/images/halls/alnoor_banquet.png',
  'Kohat Continental': '/images/halls/kohat_continental.png',
  'Diamond Marquee': '/images/halls/diamond_marquee.png',
  'Birthday Party': '/images/halls/birthday_party.png',
  'Business Party': '/images/halls/business_party.png',
};

export const getHallImage = (hallName) => {
  return hallImages[hallName] || '/images/halls/pearl_continental.png';
};

export default hallImages;
