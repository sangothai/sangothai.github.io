/* =========================================================
   ตั้งค่าเว็บ — แก้ไฟล์นี้ไฟล์เดียวพอ
   ---------------------------------------------------------
   drive : วางลิงก์แชร์ของ Google Drive ได้ทั้งลิงก์
           เช่น https://drive.google.com/file/d/1AbC...xyz/view?usp=sharing
           (ต้องตั้งแชร์เป็น "ทุกคนที่มีลิงก์" / Anyone with the link)
   local : รูปสำรองในโฟลเดอร์ images/ ใช้เมื่อยังไม่ได้ใส่ลิงก์ drive
   ========================================================= */
const SITE = {
  // วันสำคัญ (ใช้แสดงสถานะ/นับถอยหลังหน้าแรก)
  testStart: '2026-11-25',
  fullStart: '2026-12-08',

  contact: 'WG โทร 119 · BP โทร 0',

  pages: [
    {
      id: 'announce',
      title: 'ประกาศการใช้งานระบบ',
      sub: 'ช่วงทดสอบ และวันเริ่มใช้เต็มรูปแบบ',
      drive: 'https://drive.google.com/file/d/1MPMgK8t9X7YG5u4cVJlB3P_x4WqHrhu3/view?usp=sharing',
      local: 'images/01-announce.jpg',
    },
    {
      id: 'systems',
      title: 'การใช้งานทั้ง 2 ระบบ',
      sub: 'วงเงิน AUTO หรือ เติมเงินเอง',
      drive: 'https://drive.google.com/file/d/1weO_ODCUJRLRGR9AdjKY3UmLLlDuZEF4/view?usp=sharing',
      local: 'images/02-two-systems.jpg',
    },
    {
      id: 'topup',
      title: 'ขั้นตอนการเติมเงิน',
      sub: 'ผ่านตู้อัตโนมัติ (Kiosk)',
      drive: 'https://drive.google.com/file/d/16GEz9ud0gRfVE-g-ZGVbb49RiCwlsXSb/view?usp=sharing',
      local: 'images/03-kiosk-topup.jpg',
    },
    {
      id: 'balance',
      title: 'วิธีใช้ตู้ Check Balance',
      sub: 'ดูยอดเงินคงเหลือและประวัติ',
      drive: 'https://drive.google.com/file/d/13PWIYTfSFYy_eJck7BtpQ449pVJXXIUl/view?usp=sharing',
      local: 'images/04-check-balance.jpg',
    },
    {
      id: 'consent',
      title: 'วิธีกรอกแบบยินยอม',
      sub: 'ส่งคืน GA ภายใน 4 ธ.ค. 2569',
      drive: 'https://drive.google.com/file/d/1CZ3QCs1J7_93m3EmkAlUpPXTvlC2HvD1/view?usp=sharing',
      local: 'images/05-consent-form.jpg',
    },
    // เพิ่มหน้าใหม่: คัดลอกบล็อก { ... } ด้านบนมาวาง แล้วเปลี่ยน id ไม่ให้ซ้ำ
  ],
};
