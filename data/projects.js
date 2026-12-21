// รายการผลงานทั้งหมด แก้ที่ไฟล์นี้ไฟล์เดียว (type: "เว็บ" หรือ "แอป", หรือ "web" / "app")
// name และ desc ใส่เป็นข้อความเดียว หรือแยกภาษา { en: "...", th: "..." } ก็ได้
// url เป็นได้ทั้งลิงก์ภายนอก "https://..." หรือโฟลเดอร์ในโปรเจกต์นี้ เช่น "lottery/index.html"
// tags: ["...", "..."] ป้ายหัวข้อของผลงาน (ข้อความเดียว หรือ { en, th }) แนะนำ 2-3 ป้ายต่อผลงาน
// soon: true =ยังไม่เปิดให้ใช้ แสดงว่า Coming soon และกดไม่ได้ (ไม่ต้องใส่ url)
const projects = [
  { name: "THE Lottery Statistics", type: "app", tags: ["Lottery", "Statistics", "OCR"], url: "https://apichit-boonjerm.github.io/TH-LOTTERY-SKDPROJECT/",
    desc: { en: "Thai government lottery results with a prize checker you can use by scanning your ticket (OCR). Browse past draws by date range or year, see how often each 2-digit and 3-digit number has come up, check odd/even and moon-phase patterns, and get AI suggestions picked from historical statistics.", th: "ผลรางวัลสลากกินแบ่งรัฐบาลพร้อมตรวจรางวัล สแกนสลากด้วย OCR ได้ ดูย้อนหลังตามช่วงวันที่หรือรายปี ดูความถี่ของเลขท้าย 2 ตัวและเลข 3 ตัว สถิติคู่/คี่ ข้างขึ้น/ข้างแรม และให้ AI ช่วยเลือกเลขจากสถิติย้อนหลัง" } },
  { name: "Skyplan", type: "app", tags: ["Planning", "Calendar", "Timeline"], soon: true, reveal: true, url: "projects/skyplan/index.html",
    desc: { en: "Plan projects and track the work in them. Add tasks to a calendar, see them on a timeline grouped by project, break each project into implementation steps, and get an overview of what is to do, in progress and done. Data stays in your browser.", th: "ตัวช่วยควบคุมโปรเจกต์และวางแผนงาน เพิ่มงานลงปฏิทิน ดูไทม์ไลน์ตามช่วงวันจัดกลุ่มตามโปรเจกต์ แตกโปรเจกต์เป็นขั้นตอนการทำงาน และดูภาพรวมว่างานไหนรอทำ กำลังทำ หรือเสร็จแล้ว ข้อมูลเก็บในเบราว์เซอร์ของคุณ" } },
  { name: "Skydeal", type: "app", tags: ["Shopping", "Compare", "Best value"], soon: true, url: "projects/skydeal/index.html",
    desc: { en: "Add the products you are thinking of buying with price, review score, number of reviews and warranty. Skydeal scores each one from 0 to 100, ranks them, and explains why the top pick is the best value. Slide the balance between price and quality to match what matters to you.", th: "เพิ่มสินค้าที่คิดจะซื้อ พร้อมราคา คะแนนรีวิว จำนวนรีวิว และประกัน Skydeal จะให้คะแนน 0-100 จัดอันดับ และอธิบายเหตุผลว่าทำไมตัวที่คุ้มที่สุดถึงคุ้ม ปรับสไลเดอร์น้ำหนักระหว่างราคากับคุณภาพได้ตามที่คุณให้ความสำคัญ" } },
  { name: "Skybell", type: "app", tags: ["Reminder", "Alerts", "Productivity"], soon: true, url: "projects/skybell/index.html",
    desc: { en: "Create reminders that fire once, every day or every week. Skybell checks them in the background while the page is open and shows a banner plus a browser notification when one is due. Anything that came due while the page was closed is shown as soon as you reopen it. Works in Thai and English.", th: "สร้างการแจ้งเตือนแบบครั้งเดียว ทุกวัน หรือทุกสัปดาห์ Skybell ตรวจให้ตลอดตอนเปิดหน้าไว้ และแสดงแบนเนอร์พร้อมการแจ้งเตือนของเบราว์เซอร์เมื่อถึงเวลา รายการที่เลยเวลาไปตอนปิดหน้าจะเตือนทันทีที่เปิดใหม่ ใช้ได้ทั้งไทยและอังกฤษ" } },
  { name: "xxxx", type: "app", soon: true, desc: "xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx xxxxx xxxxxxxx xxxxxxx xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx xxxxx xxxxxxxx xxxxxxx xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx xxxxx xxxxxxxx xxxxxxx xxxx" },
  { name: "xxxx", type: "app", soon: true, desc: "xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx xxxxx xxxxxxxx xxxxxxx xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx xxxxx xxxxxxxx xxxxxxx xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx xxxxx xxxxxxxx xxxxxxx xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx xxxxx xxxxxxxx xxxxxxx xxxx xxxxxxxxx xxxxxx xxxxxxxxxxxx" },
];

// ไอคอนโซเชียลในส่วน Info: icon เป็น "github" | "x" | "instagram" | "linkedin" แก้ url เป็นโปรไฟล์ของคุณ (ลบบรรทัดที่ไม่ใช้ได้)
const social = [
  { name: "GitHub", icon: "github", url: "https://github.com/Apichit-Boonjerm" },
  { name: "X", icon: "x", url: "https://x.com" },
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/apichit-boonjerm-524602258/" },
];

// ส่วน Supporters (stage 3)
// supporters: รายชื่อผู้สนับสนุน { name: "ชื่อ", url: "https://..." } (url ไม่ใส่ก็ได้ ชื่อจะไม่เป็นลิงก์)
// supportLink: ลิงก์ให้คนสนับสนุน เช่นหน้า Ko-fi / Buy Me a Coffee / PromptPay ของคุณ ปล่อยว่าง "" = ซ่อนปุ่ม
const supporters = [];
const supportLink = "";
const supportText = {
  en: "Thank you to everyone who supports Skydark Project.",
  th: "ขอบคุณทุกคนที่สนับสนุน Skydark Project",
};

// ส่วน Reviews (stage 4) ว่างอยู่ = แสดงการ์ด Coming soon ไหลไปทางซ้าย
// ใส่รีวิวจริงได้เลย: { name: "ชื่อ", text: "ข้อความรีวิว" หรือ { en, th }, stars: 5 }
const reviews = [];

// ข้อความในส่วน Info (stage 3) ใส่ข้อความเดียว หรือ { en, th }; ขึ้นบรรทัดใหม่ด้วย \n
const info = {
  en: "Skydark Project is a collection of the websites and apps I build.\nEverything here is made as a hobby and for fun, as a place to experiment, test ideas and simulate how systems work.",
  th: "Skydark Project รวมเว็บไซต์และแอปที่ผมสร้าง\nทุกอย่างทำขึ้นเป็นงานอดิเรกและความบันเทิง เพื่อทดลองไอเดีย ทดสอบ และจำลองการทำงานของระบบต่างๆ",
};
