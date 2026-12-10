export const companyInfo = {
  name: 'บริษัท พาวเวอร์ แอลอีดี เอ็นจิเนียริ่ง จำกัด',
  nameEn: 'Power LED Engineering Co., Ltd.',
  slogan: 'รับติดตั้งโซล่าเซลล์แบบครบวงจร มาตรฐานสากล',
  phone: '095-476-7158',
  phonePlain: '0954767158',
  email: 'powerled41@gmail.com',
  line: '@powerled',
  mapUrl: 'https://maps.app.goo.gl/VmpHLTcciCWeX67fA',
  mapEmbed: 'https://maps.google.com/maps?q=13.8865,100.6050&z=16&output=embed',
  facebook: 'https://www.facebook.com/',
  facebookLabel: 'Power LED',
  address: '194 ซอยพหลโยธิน 69 แขวงอนุสาวรีย์ เขตบางเขน กรุงเทพมหานคร 10220',
}

export const promoStrip = {
  text: '[ข้อความโปรโมชั่นพิเศษ] สอบถามและขอใบเสนอราคาฟรี ไม่มีค่าใช้จ่าย',
}

export const navLinks = [
  { label: 'ผลิตภัณฑ์', href: '#systems', hasDropdown: true },
  {
    label: 'บริการช่วยเหลือ',
    href: '/solutions',
    hasDropdown: false,
    subLinks: [
      { label: 'ค้นหา Solution', href: '/solutions', desc: 'เลือกระบบโซล่าเซลล์ที่เหมาะกับคุณ' },
      { label: 'บริการช่วยเหลือทางเทคนิค', href: '', desc: 'ทีมช่างพร้อมช่วยเหลือตลอด 24/7', disabled: true },
    ],
  },
  {
    label: 'เกี่ยวกับเรา',
    href: '/about',
    hasDropdown: false,
    subLinks: [
      { label: 'เกี่ยวกับเรา', href: '/about', desc: 'ประวัติ วิสัยทัศน์ และทีมงานของเรา' },
      { label: 'ผลงาน', href: '/cases', desc: 'โครงการที่เราภาคภูมิใจทั่วประเทศ' },
      { label: 'ข่าวสารของเรา', href: '/news', desc: 'ข่าวสารและบทความพลังงานสะอาด' },
    ],
  },
]

export const heroSlides = [
  {
    id: 1,
    headline: 'พลังงานสะอาดที่คุณวางใจ\nติดตั้งโดยทีมวิศวกรมืออาชีพ',
    subtitle: [
      'ปรึกษาฟรีวันนี้ เราพร้อมดูแลด้วยทีมงานมากประสบการณ์'
    ],
    cta: 'ปรึกษาฟรี',
    ctaHref: '#packages',
    image: '/banner/banner-3.jpg',
  },
  {
    id: 2,
    headline: 'รับติดตั้งโซล่าเซลล์ครบวงจร\nมาตรฐานสากล',
    subtitle: ['ให้คำปรึกษาแนะนำติดตั้ง', 'สำรวจหน้างาน', 'ดำเนินการขออนุญาตขนานไฟ'],
    cta: 'เลือกระบบที่ใช่สำหรับคุณ',
    ctaHref: '#systems',
    image: '/banner/banner-2.jpg',
  }
]

export const features = [
  'ติดตั้งโดยทีมงานและวิศวกรเฉพาะทาง',
  'วิศวกรไฟฟ้าควบคุมงานประสบการณ์ 10+ ปี',
  'อุปกรณ์ผ่านมาตรฐานการไฟฟ้า ราคาเหมาะสม',
  'รับติดตั้งทั่วประเทศ คำนวณขนาดระบบ',
  'วางสเปกตามความต้องการและงบประมาณลูกค้า',
  'ให้คำปรึกษาการเลือกซื้อและติดตั้ง',
]

export const systemCategories = [
  {
    id: 'on-grid',
    name: 'On-Grid',
    description: 'เชื่อมต่อการไฟฟ้า',
    href: '#systems',
  },
  {
    id: 'off-grid',
    name: 'Off-Grid',
    description: 'ระบบอิสระพร้อมแบตเตอรี่',
    href: '#systems',
  },
  {
    id: 'hybrid',
    name: 'Hybrid',
    description: 'เชื่อมไฟฟ้า + แบตสำรอง',
    href: '#systems',
  },
  {
    id: 'solar-roof',
    name: 'โซล่ารูฟ',
    description: 'แผงบนหลังคาอาคาร',
    href: '#systems',
  },
  {
    id: 'street-light',
    name: 'ไฟถนนโซล่าเซลล์',
    description: 'สำหรับถนนและพื้นที่ส่วนกลาง',
    href: '#systems',
  },
]

export const buildingTypes = [
  'บ้านพักอาศัย',
  'สำนักงาน',
  'โรงงาน',
  'โรงพยาบาล',
  'มหาวิทยาลัย',
  'พื้นที่ห่างไกล',
]

export const systemTypes = ['On-Grid', 'Off-Grid', 'Hybrid']

export const packages = [
  {
    id: 1,
    badge: 'ขายดี',
    system: 'On-Grid',
    name: 'แพ็กเกจบ้านพักอาศัย',
    size: '[ขนาด] kW',
    price: 'เริ่มต้น [ราคา] บาท',
    imageLabel: 'รูปแพ็กเกจโซล่าเซลล์บ้านพักอาศัย',
  },
  {
    id: 2,
    badge: 'ไฟไม่ดับ',
    system: 'Hybrid',
    name: 'แพ็กเกจบ้าน + แบตเตอรี่สำรอง',
    size: '[ขนาด] kW',
    price: 'เริ่มต้น [ราคา] บาท',
    imageLabel: 'รูปแพ็กเกจ Hybrid พร้อมแบตเตอรี่',
  },
  {
    id: 3,
    badge: 'ธุรกิจ',
    system: 'On-Grid',
    name: 'แพ็กเกจสำนักงานและโรงงาน',
    size: '[ขนาด] kW',
    price: 'เริ่มต้น [ราคา] บาท',
    imageLabel: 'รูปแพ็กเกจโซล่าเซลล์สำนักงานและโรงงาน',
  },
  {
    id: 4,
    badge: 'พื้นที่ห่างไกล',
    system: 'Off-Grid',
    name: 'แพ็กเกจระบบอิสระ',
    size: '[ขนาด] kW',
    price: 'เริ่มต้น [ราคา] บาท',
    imageLabel: 'รูปแพ็กเกจ Off-Grid ระบบอิสระ',
  },
]
