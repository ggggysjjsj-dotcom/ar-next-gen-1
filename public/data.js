// ===== AR NEXT GEN — Data Layer =====
const PLATFORMS = {
  facebook:{name:'Facebook',icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>'},
  instagram:{name:'Instagram',icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/></svg>'},
  tiktok:{name:'TikTok',icon:'<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.7 4.59c1.73-1.73 2.65-4.07 2.65-6.56V9.41a8.16 8.16 0 004.74 1.52v-3.4a4.85 4.85 0 01-1.65-.84z"/></svg>'},
  youtube:{name:'YouTube',icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7s-.3-2-1.1-2.9C20.8 3 19.5 3 19 3H5c-.5 0-1.8 0-2.9 1.1C1.3 5 1 7 1 7S.7 9.3.7 12s.3 5 .3 5 .3 2 1.1 2.9C3.2 21 4.5 21 5 21h14c.5 0 1.8 0 2.9-1.1.8-.9 1.1-2.9 1.1-2.9s.3-2.3.3-5-.3-5-.3-5zM9.5 15.5v-7l6.5 3.5-6.5 3.5z"/></svg>'},
  line:{name:'LINE',icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 5.82 2 10.5c0 4.13 3.57 7.59 8.4 8.34.33.07.77.22.88.5.1.26.07.66.03.92l-.14.84c-.04.26-.2 1.02.9.56.1-.5 5.76-3.39 7.86-5.8C21.84 13.74 22 12.16 22 10.5 22 5.82 17.52 2 12 2z"/></svg>'},
  twitter:{name:'X (Twitter)',icon:'<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'},
  email:{name:'Email',icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>'}
};

const INITIAL_DATA = {
  members: [
    {id:1,nickname:'ณัฐวรรธน์',fullname:'ณัฐวรรธน์ ศรีมงคล',position:'ประธานสภานักเรียน',
     category:'ประธาน',role:'บริหารจัดการภาพรวมกิจกรรมสภานักเรียน',
     bio:'นักเรียนชั้น ม.5 ที่มีความมุ่งมั่นในการพัฒนาโรงเรียน เชื่อมั่นในพลังของนักเรียนทุกคน',
     skills:['ภาวะผู้นำ','การสื่อสาร','การวางแผน'],strengths:'มีวิสัยทัศน์กว้างไกล ตัดสินใจได้ดี',
     img:'images/member-1.png',
     socials:[{platform:'facebook',url:'https://facebook.com'},{platform:'instagram',url:'https://instagram.com'}]},
    {id:2,nickname:'ณัฐกานต์',fullname:'ณัฐกานต์ กอสวย',position:'รองประธาน',
     category:'รองประธาน',role:'สนับสนุนประธานและดูแลฝ่ายต่าง ๆ',
     bio:'นักเรียนที่รักความยุติธรรม พร้อมรับฟังเสียงของทุกคน',
     skills:['การประสานงาน','ความคิดสร้างสรรค์'],strengths:'เป็นมิตร เข้าถึงง่าย',
     img:'images/member-2.png',
     socials:[{platform:'facebook',url:'https://facebook.com'},{platform:'instagram',url:'https://instagram.com'}]},
    {id:3,nickname:'ปกรณ์',fullname:'ปกรณ์ วิทยาภรณ์',position:'ฝ่ายกิจกรรม',
     category:'ฝ่ายกิจกรรม',role:'วางแผนและจัดกิจกรรมของสภานักเรียน',
     bio:'คนรักกิจกรรม พลังงานสูง พร้อมสร้างสรรค์สิ่งใหม่ ๆ ให้โรงเรียน',
     skills:['การจัดอีเวนต์','ทีมเวิร์ค','ความคิดสร้างสรรค์'],strengths:'มีพลังและกระตือรือร้น',
     img:'images/member-3.png',
     socials:[{platform:'facebook',url:'https://facebook.com'}]},
    {id:4,nickname:'สุวิมล',fullname:'สุวิมล พัทยาเวช',position:'ฝ่ายประชาสัมพันธ์',
     category:'ฝ่ายประชาสัมพันธ์',role:'ดูแลการสื่อสารและประชาสัมพันธ์ของสภา',
     bio:'ชอบงานสื่อสาร สร้างคอนเทนต์ และทำให้ข้อมูลเข้าถึงทุกคน',
     skills:['โซเชียลมีเดีย','การเขียน','กราฟิก'],strengths:'สื่อสารได้ชัดเจนและน่าสนใจ',
     img:'images/member-4.png',
     socials:[{platform:'facebook',url:'https://facebook.com'},{platform:'instagram',url:'https://instagram.com'},{platform:'tiktok',url:'https://tiktok.com'}]},
    {id:5,nickname:'ธนวัฒน์',fullname:'ธนวัฒน์ สมบูรณ์ดี',position:'ฝ่ายเทคโนโลยี',
     category:'ฝ่ายเทคโนโลยี',role:'ดูแลระบบดิจิทัลและเว็บไซต์ของสภา',
     bio:'หลงใหลในเทคโนโลยี อยากใช้ความรู้พัฒนาระบบให้โรงเรียน',
     skills:['เขียนโค้ด','ออกแบบเว็บ','IT Support'],strengths:'แก้ปัญหาเก่ง คิดเป็นระบบ',
     img:'images/member-5.png',
     socials:[{platform:'facebook',url:'https://facebook.com'},{platform:'youtube',url:'https://youtube.com'}]},
    {id:6,nickname:'จิราภรณ์',fullname:'จิราภรณ์ ทองคำ',position:'เลขานุการ',
     category:'อื่นๆ',role:'บันทึกการประชุมและประสานงานเอกสาร',
     bio:'ละเอียดรอบคอบ ชอบงานเอกสารและการจัดระเบียบ',
     skills:['งานเอกสาร','การบันทึก','การจัดระเบียบ'],strengths:'ละเอียด รอบคอบ เชื่อถือได้',
     img:'images/member-6.png',
     socials:[{platform:'instagram',url:'https://instagram.com'},{platform:'line',url:'https://line.me'}]},
    {id:7,nickname:'เดียร์',fullname:'สุพรรณี แก้วลี',position:'ฝ่ายวินัย',
     category:'วินัย',role:'ดูแลความสงบเรียบร้อยและรักษาความศักดิ์สิทธิ์ของกฎระเบียบในโรงเรียน',
     bio:'เชื่อมั่นในพลังแห่งวินัยที่สร้างขึ้นด้วยความตระหนักรู้และเข้าใจกันและกัน เพื่อสร้างสภาพแวดล้อมที่เหมาะสมกับการศึกษาที่สุด',
     skills:['การระงับข้อพิพาท','การเจรจาต่อรอง','การสังเกตเชิงลึก'],strengths:'มีความเป็นธรรมอย่างรอบคอบ ซื่อสัตย์ และรับผิดชอบสูงยิ่ง',
     img:'https://lh3.googleusercontent.com/d/1Ws_TO12m9ytOJYSdJzh-laCcwqLqw7x_',
     socials:[{platform:'instagram',url:'https://instagram.com/Suphannee_Kaewlee'}]},
    {id:8,nickname:'ปาล์มมี่',fullname:'ด.ญ. วิจิตรตรา แววนำ',position:'ฝ่ายวินัย',
     category:'วินัย',role:'สอดส่องและอำนวยความสะดวกในการจัดระเบียบความประพฤติสากลของนักเรียน',
     bio:'พร้อมรับใช้สถาบันและเพื่อนพ้องทุกคน ทำงานเชิงรุกเพื่อให้สังคมในโรงเรียนมีระเบียบวินัยและน่าอยู่มากยิ่งขึ้น',
     skills:['มนุษย์สัมพันธ์ดีเลิศ','การประสานงาน','การสื่อสารสองทาง'],strengths:'ตรงต่อเวลา สุภาพ มีรอยยิ้มในการปฏิบัติหน้าที่อยู่เสมอ',
     img:'https://lh3.googleusercontent.com/d/12H_XnoW0TVO5sH6GcLIc7dZJm_Vx2452',
     socials:[{platform:'instagram',url:'https://instagram.com/wichittra_waenam'},{platform:'email',url:'tel:0630731685'}]},
    {id:9,nickname:'เต็ง',fullname:'ตุลากร จันทร์โชติ',position:'ฝ่ายวินัยและกิจกรรม',
     category:'วินัย',role:'เชื่อมประสานกิจกรรมสร้างสรรค์ต่าง ๆ ควบคู่ไปกับการรักษาแนวทางระเบียบสภานักเรียน',
     bio:'เป็นผู้ผลักดันกิจกรรมเชิงสร้างสรรค์ และเสริมพลังด้านคุณธรรมระเบียบวินัยให้สอดประสานกันอย่างสนุกสนาน',
     skills:['นวัตกรรมการจัดการ','การสื่อสารดึงดูดใจ','การทำงานภายใต้แรงกดดัน'],strengths:'คิดบวก กระตือรือร้น ทัศนคติเบิกบาน และลุยงานเต็มที่',
     img:'https://lh3.googleusercontent.com/d/1Zbgg_pT9NFGPgsafftspjJwQd5vZPjfl',
     socials:[{platform:'line',url:'https://line.me/ti/p/~Tulakorn'},{platform:'instagram',url:'https://instagram.com/nira_nam14y'}]},
    {id:10,nickname:'เพชร',fullname:'ด.ช. โปรเพชร สุข',position:'ฝ่ายวินัย',
     category:'วินัย',role:'ผู้พิทักษ์ความสามัคคีและส่งเสริมนโยบายวินัยเชิงบวกให้กับกลุ่มเยาวชน',
     bio:'พร้อมเรียนรู้สิ่งใหม่ ๆ อ่อนน้อมถ่อมตนและมุ่งมั่นจะช่วยแบ่งเบาภาระสภานักเรียนในทุกภารกิจอย่างที่สุด',
     skills:['การสังเกตการณ์','การปรับตัวรวดเร็ว','ความเพียรพยายาม'],strengths:'มีความจริงใจและเป็นที่รักของเพื่อน ๆ พร้อมช่วยเหลือทุกคน',
     img:'https://lh3.googleusercontent.com/d/1M4wCLGA8HfDpVA379pVQpw1Enp885PQE',
     socials:[{platform:'instagram',url:'https://instagram.com/phet_1_7_012'}]},
    {id:11,nickname:'วิว',fullname:'นางสาว ภัทรวดี เพิ่มผล',position:'ฝ่ายกิจกรรม',
     category:'ฝ่ายกิจกรรม',role:'ฝ่ายสร้างสรรค์และตกแต่งพัฒนาโครงการหรือกิจกรรมนันทนาการที่น่ายินดีสำหรับโรงเรียน',
     bio:'ผู้มีแรงบันดาลใจเต็มเปี่ยม พร้อมดีไซน์บรรยากาศความสนุกสนานในทุกเทศกาลสำคัญเพื่อให้ทุกคนมีความทรงจำอันน่าทึ่ง',
     skills:['การลงมือทำ','งานศิลปหัตถกรรม','นันทนาการและกิจกรรมรอบกองไฟ'],strengths:'ร่าเริงแจ่มใส พลังล้นเหลือ มนุษย์สัมพันธ์ดีกับคนทุกรุ่น',
     img:'https://lh3.googleusercontent.com/d/1Kiu76RSx8qJh-tmK08rvIvgwsgo5IJgP',
     socials:[{platform:'instagram',url:'https://instagram.com/phattarawadi_09'}]},
    {id:12,nickname:'แพรว',fullname:'น.ส. ปภาพิชญ์ จูมคอม',position:'ฝ่ายกิจกรรม',
     category:'ฝ่ายกิจกรรม',role:'โปรดิวเซอร์และนักจัดการวางแผนโครงการนันทนาการของสภานักเรียนให้เป็นระเบียบ',
     bio:'พร้อมส่งเสริมกิจกรรมสร้างสรรค์ สานความสัมพันธ์อันแน่นแฟ้นระหว่างห้องเรียนและรักษาสภาพแวดล้อมเชิงบวก',
     skills:['การจัดการตารางงาน','ทีมเวิร์คสากล','การสื่อสารสร้างสรรค์'],strengths:'บริหารจัดการเก่ง มีความรับผิดชอบ และรักในงานสภานักเรียน',
     img:'https://lh3.googleusercontent.com/d/1LajlXY2CDb1NmQ_ytzUpmESgq7ZGXVZl',
     socials:[{platform:'email',url:'tel:0630562372'}]},
    {id:13,nickname:'กล้วย',fullname:'อิทธิพล บาดาล',position:'ฝ่ายวินัยและกิจกรรม',
     category:'ฝ่ายกิจกรรม',role:'ผู้ประสานงานพิเศษสำหรับแนวป้องกันความสงบเรียบร้อยและกิจกรรมขนาดใหญ่ของส่วนกลาง',
     bio:'ลุยงานเต็มร้อย ดูแลความสนุกสนานอย่างปลอดภัย และสร้างเสียงหัวเราะให้กับทุกการจัดงาน',
     skills:['การควบคุมฝูงชน','กิจกรรมนอกสถานที่','การทำงานร่วมกันเป็นทีม'],strengths:'มีความอดทน แข็งแกร่ง อ่อนโยนแต่จริงจังในการปฏิบัติตามแผนงาน',
     img:'https://lh3.googleusercontent.com/d/13iFMX7o9o-W9CpcDZlpnNKVJzjTDoxwc',
     socials:[{platform:'line',url:'https://line.me/ti/p/~meow7979'}]},
    {id:14,nickname:'อั้ม',fullname:'น.ส. อรุณี เพลินจิตร',position:'ฝ่ายกิจกรรม',
     category:'ฝ่ายกิจกรรม',role:'ผู้รับผิดชอบจัดเตรียมสถานที่ การตกแต่ง และประสานงานองค์รวมของสภานักเรียนสำหรับนันทนาการ',
     bio:'ตั้งใจอยากมอบรอยยิ้ม ความประทับใจ และความสุขผ่านกิจกรรมต่าง ๆ ให้พี่น้องชาวอรัญประเทศทุกคนมีสุขภาวะที่ดี',
     skills:['ศิลปกรรมสร้างสรรค์','การบริหารจัดการทรัพยากร','การทำงานศิลปกรรมตกแต่ง'],strengths:'ละเอียดอ่อน พลังงานบวก ช่างสังเกต และเข้าอกเข้าใจเพื่อนร่วมงานสูง',
     img:'https://lh3.googleusercontent.com/d/1OziSIPjv6AE2u8LsH4xJfoLnC99blXGf',
     socials:[{platform:'instagram',url:'https://instagram.com/auxqmm09'},{platform:'email',url:'tel:0646833195'}]},
    {id:15,nickname:'หนึ่ง',fullname:'น.ส. หนึ่งฤทัย ภิญโญวงศ์',position:'ฝ่ายกิจกรรม',
     category:'ฝ่ายกิจกรรม',role:'ผู้สนับสนุนฝ่ายกิจกรรม ประสานสื่อสังคมและส่งเสริมเวทีการแสดงออกของนักเรียน',
     bio:'ยินดีช่วยเหลือและพร้อมเป็นกำลังสำคัญของบอร์ด เพื่อขับเคลื่อนโครงการสร้างสรรค์ต่าง ๆ ตามอุดมคติร่วม',
     skills:['การสื่อสารองค์กร','การจัดเตรียมพิธีการ','ทีมเวิร์ค'],strengths:'ใจเย็น เข้าใจความแตกต่าง มีน้ำใจนักกีฬาและประสานงานคล่องแคล่ว',
     img:'https://lh3.googleusercontent.com/d/1pkxFfxVJd01CKngQdyTOU0Xp7mkk_yLX',
     socials:[{platform:'instagram',url:'https://instagram.com/h_two_o_1'},{platform:'email',url:'tel:0936500240'}]},
    {id:16,nickname:'ต้า',fullname:'ศราวุฒิ เงินขำ',position:'ฝ่ายกิจกรรม',
     category:'ฝ่ายกิจกรรม',role:'โปรเจกต์แมเนเจอร์ด้านดนตรี นันทนาการ และกีฬาสร้างสรรค์เยาวชน',
     bio:'มุ่งสร้างความสนุกสนาน ความสุข และสร้างสีสันในการทำกิจกรรมต่าง ๆ ร่วมกันให้ตราตรึงในหัวใจนักเรียนทุกคน',
     skills:['การวางแผนนันทนาการ','ดนตรีและศิลปะสร้างสรรค์','การจัดแข่งขันกีฬา'],strengths:'มีเสน่ห์ทางดนตรี มนุษย์สัมพันธ์กับทุกคนยอดเยี่ยม และใจรักสาธารณะ',
     img:'https://lh3.googleusercontent.com/d/1ajZq-MgQ1OaApS7r_1A3WYRzjxdMmnVK',
     socials:[{platform:'instagram',url:'https://instagram.com/berakoza'}]}
  ],
  policies: [
    {
      id: 1,
      title: 'School Waste Bank (ธนาคารขยะปันสุข)',
      category: 'ฝ่ายบริหารกลาง',
      desc: 'จัดตั้งจุดรับซื้อขยะแยกประเภท (ขวดพลาสติก, กระป๋องอลูมิเนียม, กระดาษ) ราคาอ้างอิงตามตลาดรับซื้อของเก่า นักเรียนนำขยะจากบ้านหรือห้องเรียนมาแลกเป็น "สวัสดิการพอยท์" แล้วนำพอยท์ไปแลกอุปกรณ์การเรียนหรือสิทธิ์กิจกรรมพิเศษใน "คลังสวัสดิการสภา"',
      purpose: 'ลดขยะในโรงเรียนและสร้างวินัยการคัดแยกขยะ พร้อมสร้างระบบเศรษฐกิจหมุนเวียนขนาดย่อยภายในโรงเรียน',
      benefits: 'แลกพอยท์ได้จริง → ได้อุปกรณ์การเรียน\nเรียนรู้การจัดการขยะอย่างเป็นระบบ\nสร้างนิสัยออมและแลกมูลค่าจากของไร้ประโยชน์',
      img: ''
    },
    {
      id: 2,
      title: 'เก็บขวดแลกคะแนนจิตพิสัย (Bottle-to-Score Program)',
      category: 'ฝ่ายบริหารกลาง',
      desc: 'นำขวดพลาสติก 10 ขวด แลกคะแนนจิตพิสัย 1 คะแนน สภาฯ รวบรวมขวดแล้วนำไปขายเพื่อเป็นทุนดำเนินนโยบายอื่น ประสานงานกับฝ่ายวิชาการในการบันทึกคะแนน',
      purpose: 'สร้างแรงจูงใจให้นักเรียนรับผิดชอบต่อสิ่งแวดล้อม และสร้างกองทุนหมุนเวียนจากรายได้ขยะ',
      benefits: 'ได้คะแนนจิตพิสัยเพิ่มในระบบการศึกษา\nมีส่วนร่วมสร้างทุนให้สภาฯ ดูแลสวัสดิการตัวเอง',
      img: ''
    },
    {
      id: 3,
      title: 'Peer Success Mentor (พี่สอนน้อง เพื่อนสอนเพื่อน)',
      category: 'ฝ่ายวิชาการและทักษะชีวิต',
      desc: 'จัดกลุ่มจิตอาสาที่เชี่ยวชาญรายวิชา (คณิต, อังกฤษ, วิทย์ ฯลฯ) เปิดคลาสติวฟรีช่วงพักเที่ยงหรือหลังเลิกเรียน สภาฯ ออกเกียรติบัตรผู้แบ่งปันความรู้ พร้อมระบบบันทึกชั่วโมงจิตอาสาสำหรับ Portfolio',
      purpose: 'ลดช่องว่างทางการเรียนรู้ระหว่างนักเรียน และสร้างวัฒนธรรมการช่วยเหลือกันในโรงเรียน',
      benefits: 'ได้รับการติวฟรีจากเพื่อนที่เข้าใจบทเรียนเดียวกัน\nผู้สอนได้เกียรติบัตรและชั่วโมงจิตอาสาสำหรับ TCAS\nสร้างทักษะการสื่อสารและความเป็นผู้นำ',
      img: ''
    },
    {
      id: 4,
      title: 'Safe Space Platform (พื้นที่ปรึกษาใจ)',
      category: 'ฝ่ายวิชาการและทักษะชีวิต',
      desc: 'เพจหรือช่องทางออนไลน์สำหรับระบายความเครียดและปรึกษาปัญหา มีครูแนะแนวและผู้เชี่ยวชาญด้านจิตวิทยาเป็นแอดมิน ข้อมูลทุกอย่างเก็บเป็นความลับสูงสุด (Confidentiality Policy)',
      purpose: 'สร้างระบบดูแลสุขภาพจิตนักเรียนที่เข้าถึงได้ง่าย ลดอุปสรรคการขอความช่วยเหลือในนักเรียนวัยรุ่น',
      benefits: 'มีพื้นที่ระบายและรับคำปรึกษาอย่างปลอดภัย\nได้รับการดูแลจากผู้เชี่ยวชาญด้านสุขภาพจิตจริง\nข้อมูลส่วนตัวได้รับการปกป้อง ไม่ถูกเปิดเผย',
      img: ''
    },
    {
      id: 5,
      title: 'Young Entrepreneur Market (ตลาดนัดวัยใส)',
      category: 'ฝ่ายวิชาการและทักษะชีวิต',
      desc: 'จัดตลาดนัดเดือนละครั้ง ณ บริเวณโดมกิจกรรม เปิดพื้นที่ให้นักเรียนนำสินค้าแฮนด์เมด, อาหาร หรือบริการมาวางขาย ฝึกทักษะการตั้งราคา การจัดการต้นทุน และการขายจริง',
      purpose: 'ปลูกฝังทักษะผู้ประกอบการ (Entrepreneurship) ตั้งแต่วัยเรียน และสร้างรายได้เสริมให้นักเรียน',
      benefits: 'ฝึกทักษะการขายและการบริหารต้นทุนจริง\nมีรายได้เสริมจากผลงานและความคิดสร้างสรรค์ตัวเอง\nสร้างความมั่นใจและประสบการณ์ธุรกิจก่อนวัยอันควร',
      img: ''
    },
    {
      id: 6,
      title: 'Morning Skills Update (เช้านี้มีสาระ)',
      category: 'ฝ่ายวิชาการและทักษะชีวิต',
      desc: 'กิจกรรมแชร์ความรู้หน้าเสาธง หัวข้อ "โลกอนาคต" เช่น Prompt Engineering ใน AI, Financial Literacy และการวิเคราะห์ข่าวรอบโลก ดำเนินการโดยนักเรียนสภาฯ หมุนเวียนทุกสัปดาห์',
      purpose: 'เพิ่มทักษะที่ระบบการศึกษาไม่ได้สอน เพื่อเตรียมนักเรียนให้พร้อมรับโลกยุคใหม่',
      benefits: 'ได้ความรู้ใหม่ที่ใช้ได้จริงนอกตำราเรียน\nทันข่าวสารโลกและเข้าใจเทคโนโลยีปัจจุบัน',
      img: ''
    },
    {
      id: 7,
      title: 'ตารางโอเพ้นเฮ้าท์มหาวิทยาลัย (University Open House Calendar)',
      category: 'ฝ่ายวิชาการและทักษะชีวิต',
      desc: 'จัดทำและเผยแพร่ตารางกิจกรรมโอเพ้นเฮ้าท์ของมหาวิทยาลัยต่างๆ ประจำเดือน อัปเดตสม่ำเสมอผ่านช่องทางสื่อสารของสภาฯ เพื่อให้นักเรียน ม.4–6 ไม่พลาดข้อมูลสำคัญ',
      purpose: 'ลดการพลาดโอกาสเพราะขาดข้อมูล และช่วยให้นักเรียนวางแผนอนาคตได้อย่างมีระบบ',
      benefits: 'รู้กำหนดการ Open House ครบทุกมหาวิทยาลัยในที่เดียว\nวางแผนเส้นทางการศึกษาต่อได้แม่นยำขึ้น',
      img: ''
    },
    {
      id: 8,
      title: 'สภาฯ Creator & Affiliate (Student Council Content Creator)',
      category: 'ฝ่ายดิจิทัลและคอนเทนต์',
      desc: 'ผลิตคอนเทนต์วิดีโอสั้นบน TikTok/Reels ของสภาฯ พร้อมปักตะกร้าสินค้าที่เป็นประโยชน์ต่อนักเรียน (Affiliate Marketing) รายได้ทั้งหมดนำเข้ากองทุนสวัสดิการนักเรียนเพื่อปรับปรุงสิ่งอำนวยความสะดวก',
      purpose: 'สร้างรายได้ต่อเนื่องให้สภาฯ โดยไม่ต้องพึ่งงบประมาณโรงเรียนเพียงอย่างเดียว และเพิ่มช่องทางสื่อสารกับนักเรียน',
      benefits: 'ได้รับสิ่งอำนวยความสะดวกที่ดีขึ้นจากกองทุนนี้โดยตรง\nเรียนรู้การทำ Content Marketing จากการปฏิบัติจริง',
      img: ''
    },
    {
      id: 9,
      title: 'The Compass Website (เข็มทิศการศึกษา)',
      category: 'ฝ่ายดิจิทัลและคอนเทนต์',
      desc: 'เว็บไซต์ศูนย์รวมข้อมูลสำหรับ ม.3 และ ม.6 รวบรวมระเบียบการรับสมัครมหาลัย, แหล่งรวมเกียรติบัตรออนไลน์, ค่ายกิจกรรม และ Template Portfolio มาตรฐาน ครบในที่เดียว อัปเดตต่อเนื่อง',
      purpose: 'ลดความเหลื่อมล้ำด้านข้อมูลการศึกษาต่อ และให้นักเรียนทุกคนมีโอกาสเตรียมตัวได้อย่างเท่าเทียม',
      benefits: 'เข้าถึงข้อมูล TCAS และระเบียบการรับสมัครครบถ้วน\nได้ Template Portfolio สำเร็จรูปสำหรับสมัครมหาวิทยาลัย\nรู้แหล่งหาเกียรติบัตรและค่ายเสริม Portfolio',
      img: ''
    },
    {
      id: 10,
      title: 'Anonymous Speak Up (เสียงของคุณคือความลับ)',
      category: 'ฝ่ายดิจิทัลและคอนเทนต์',
      desc: 'ติดตั้ง QR Code ตามจุดต่างๆ รับเรื่องร้องเรียน, ข้อเสนอแนะ, และแจ้งเหตุบูลลี่หรือพฤติกรรมไม่เหมาะสม แบบไม่ระบุตัวตน หากพบหลักฐานจริง โทษสูงสุดคือพ้นสภาพสมาชิกทันที',
      purpose: 'สร้างระบบตรวจสอบถ่วงดุลภายในสภาฯ และให้ทุกคนกล้าพูดถึงปัญหาโดยไม่กลัวถูกกลั่นแกล้ง',
      benefits: 'มีช่องทางแจ้งปัญหาโดยไม่ต้องเปิดเผยตัวตน\nมั่นใจว่าสภาฯ มีระบบตรวจสอบที่โปร่งใส\nปัญหาบูลลี่และความไม่เหมาะสมถูกจัดการจริง',
      img: ''
    },
    {
      id: 11,
      title: 'ประกวดคอนเทนต์สร้างสรรค์ (Monthly Creative Content Contest)',
      category: 'ฝ่ายดิจิทัลและคอนเทนต์',
      desc: 'จัดประกวดคอนเทนต์สร้างสรรค์ประจำเดือน ผู้ชนะได้รับเกียรติบัตรจากสภาฯ เปิดกว้างทุกประเภทคอนเทนต์ (วิดีโอ, ภาพ, บทความ, กราฟิก) เพื่อค้นหาและยกย่องความสามารถนักเรียน',
      purpose: 'ส่งเสริมความคิดสร้างสรรค์และพัฒนาทักษะดิจิทัลของนักเรียน พร้อมสร้างแรงจูงใจในการแสดงออก',
      benefits: 'ได้เกียรติบัตรเพิ่มในแฟ้ม Portfolio ทุกเดือน\nมีพื้นที่แสดงความสามารถที่โรงเรียนรับรอง',
      img: ''
    },
    {
      id: 12,
      title: 'White Classroom League (ห้องเรียนสีขาว)',
      category: 'ฝ่ายกิจกรรม',
      desc: 'แข่งขันรักษาความสะอาดและระเบียบห้องเรียน ตรวจสอบทุก 2 สัปดาห์ ห้องที่ทำคะแนนสูงสุดได้รับ "พอยท์กลุ่ม" สะสมแลกรางวัลใหญ่ประจำปีการศึกษา สร้างความร่วมมือภายในห้องเรียน',
      purpose: 'สร้างนิสัยรักความสะอาดและความรับผิดชอบร่วมกัน ลดภาระแม่บ้านและสร้างสิ่งแวดล้อมที่เอื้อต่อการเรียน',
      benefits: 'ห้องเรียนสะอาด น่าอยู่ เอื้อต่อสมาธิการเรียน\nห้องที่ชนะได้รางวัลรวม เสริมความภาคภูมิใจร่วม\nฝึกความรับผิดชอบต่อส่วนรวม',
      img: ''
    },
    {
      id: 13,
      title: 'การแข่งขันในโรงเรียน (Academic & Communication Contests)',
      category: 'ฝ่ายกิจกรรม',
      desc: 'จัดการแข่งขันหลากหลายรูปแบบ เช่น โต้วาที, แข่งตอบคำถามวิชาการ และกิจกรรมพัฒนาทักษะการสื่อสาร เพื่อเปิดพื้นที่ให้นักเรียนกล้าแสดงออกในบริบทที่แตกต่างจากห้องเรียน',
      purpose: 'พัฒนาทักษะการพูด ความมั่นใจ และการคิดเชิงวิเคราะห์ผ่านการแข่งขันจริง',
      benefits: 'ฝึกทักษะการพูดและการโต้แย้งเชิงเหตุผล\nสร้างความมั่นใจในการแสดงออกต่อสาธารณะ\nได้รางวัลและเกียรติบัตรเสริม Portfolio',
      img: ''
    },
    {
      id: 14,
      title: 'โฟล์คซองแลกเกียรติบัตร (Monthly Folk Song Session)',
      category: 'ฝ่ายกิจกรรม',
      desc: 'จัดกิจกรรมโฟล์คซองเดือนละ 1 ครั้ง นักเรียนที่เข้าร่วมและผ่านเกณฑ์จะได้รับเกียรติบัตรจากสภาฯ ประสานงานกับครูเพื่อให้เกียรติบัตรมีผลต่อคะแนนกิจกรรม',
      purpose: 'สร้างพื้นที่ผ่อนคลายและแสดงออกทางศิลปะ ควบคู่กับการมอบรางวัลที่มีคุณค่าทางการศึกษา',
      benefits: 'ได้เกียรติบัตรรายเดือนสะสมสำหรับ Portfolio\nมีพื้นที่แสดงความสามารถด้านดนตรีและศิลปะ',
      img: ''
    },
    {
      id: 15,
      title: 'E-Sport Competition (แข่งขันกีฬาอิเล็กทรอนิกส์)',
      category: 'ฝ่ายกิจกรรม',
      desc: 'จัดแข่งขัน E-Sport ทุก 2 เดือน มีรางวัลสำหรับผู้ชนะ เป็นพื้นที่การแข่งขันที่ถูกกฎหมายและมีการจัดการอย่างเป็นทางการ สร้างการยอมรับ E-Sport ในฐานะกีฬาจริง',
      purpose: 'ตอบสนองความสนใจของนักเรียนยุคใหม่ และสร้างพื้นที่แข่งขันที่โรงเรียนรับรองอย่างเป็นทางการ',
      benefits: 'มีเวทีแข่ง E-Sport ที่ได้รับการรับรองจากโรงเรียน\nได้รางวัลและความภาคภูมิใจทุก 2 เดือน',
      img: ''
    },
    {
      id: 16,
      title: 'Smart Bin Placement (จัดการขยะเชิงกลยุทธ์)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'สำรวจและจัดวางถังขยะแยกประเภทตามสถิติการใช้งานจริง ให้ครอบคลุมทุกจุดที่มีการทิ้งขยะ ลดระยะทางการเดินเพื่อทิ้งขยะ และเพิ่มอัตราการคัดแยกที่ถูกต้อง',
      purpose: 'แก้ปัญหาขยะตกค้างและการทิ้งผิดที่ด้วยการออกแบบพื้นที่ที่ชาญฉลาด ไม่ใช่เพียงการบังคับ',
      benefits: 'สภาพแวดล้อมสะอาดและน่าอยู่มากขึ้นทันที\nทิ้งขยะถูกต้องได้ง่ายขึ้น ไม่ต้องเดินไกล',
      img: ''
    },
    {
      id: 17,
      title: 'Hygienic Restroom (ห้องน้ำสะอาดครบวงจร)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'ติดตั้งโฟมล้างมือสูตรเข้มข้น (ผสมน้ำ 1:4) และจัดระบบเติมทิชชูแบบแขวนครบทุกสัปดาห์ สภาฯ ตรวจทุกสัปดาห์และแจ้งปัญหาที่พบ พร้อมเติมสบู่เหลวล้างมือตามจุดต่างๆ',
      purpose: 'ยกระดับสุขอนามัยพื้นฐานในโรงเรียน ลดการแพร่เชื้อโรคผ่านมือและห้องน้ำสาธารณะ',
      benefits: 'มีสบู่และทิชชูให้ใช้ครบทุกสัปดาห์อย่างสม่ำเสมอ\nลดความเสี่ยงการรับเชื้อโรคในชีวิตประจำวัน',
      img: ''
    },
    {
      id: 18,
      title: 'ปฏิบัติการคืนชีพห้องน้ำ (Restroom Repair Operation)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'สำรวจและซ่อมแซมกลอนประตู ประตูปิดไม่ได้ และระบบห้องน้ำชำรุดทั้งชายและหญิง โดยประสานงานกับฝ่ายอาคารของโรงเรียน เพื่อให้ห้องน้ำทุกห้องใช้งานได้จริง',
      purpose: 'แก้ปัญหาพื้นฐานที่ส่งผลต่อความเป็นส่วนตัวและความปลอดภัยของนักเรียนในห้องน้ำโรงเรียน',
      benefits: 'ห้องน้ำทุกห้องล็อคได้ มีความเป็นส่วนตัวจริง\nความปลอดภัยและความสะดวกในการใช้ห้องน้ำเพิ่มขึ้น',
      img: ''
    },
    {
      id: 19,
      title: 'ที่แขวนสารพัดสิ่ง (In-Restroom Hook Installation)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'ติดตั้งที่แขวนในห้องน้ำสำหรับแขวนของระหว่างเปลี่ยนชุด โดยเฉพาะในช่วงกิจกรรม รองรับการแขวนกระเป๋า เสื้อผ้า หรือสิ่งของต่างๆ เพื่อไม่ให้ของเปียกน้ำบนพื้น',
      purpose: 'เพิ่มความสะดวกสบายในการใช้ห้องน้ำจริง โดยเฉพาะในวันที่มีกิจกรรมพิเศษหรือการแข่งขัน',
      benefits: 'วางของในห้องน้ำได้โดยไม่ต้องกลัวของเปียก\nความสะดวกเพิ่มขึ้นในวันกิจกรรมหรือแข่งขัน',
      img: ''
    },
    {
      id: 20,
      title: 'School Health & Safety Volunteers (อาสาสมัครพิทักษ์โรงเรียน)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'จัดระบบจิตอาสาหมุนเวียนรายเดือนดูแลขยะและห้องน้ำ พร้อมอบรม "อาสาสมัครพยาบาลประจำห้อง" โดยวิทยากรผู้เชี่ยวชาญทุกเดือน ให้มีความรู้ปฐมพยาบาลเบื้องต้นอย่างถูกวิธี',
      purpose: 'สร้างระบบดูแลสุขภาพและความปลอดภัยในโรงเรียนที่ขับเคลื่อนโดยนักเรียน ลดการพึ่งพาผู้ใหญ่ในภาวะฉุกเฉิน',
      benefits: 'มีเพื่อนที่รู้วิธีปฐมพยาบาลในทุกห้องเรียน\nอาสาสมัครได้ทักษะชีวิตที่ใช้ได้จริงตลอดชีวิต',
      img: ''
    },
    {
      id: 21,
      title: 'เสวียนรักษ์โลก (Leaf Composter Ring)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'สร้างวงเสวียนรอบต้นไม้เพื่อกักเก็บใบไม้ร่วง หมุนเวียนเป็นปุ๋ยหมักธรรมชาติ ลดการเผาใบไม้ซึ่งก่อมลพิษทางอากาศ และเพิ่มคุณภาพดินในโรงเรียน',
      purpose: 'ลดมลพิษจากการเผาใบไม้และสร้างระบบปุ๋ยหมักอินทรีย์ที่ยั่งยืนในโรงเรียน',
      benefits: 'อากาศดีขึ้นจากการลดการเผาใบไม้\nต้นไม้ในโรงเรียนเติบโตสมบูรณ์ให้ร่มเงามากขึ้น',
      img: ''
    },
    {
      id: 22,
      title: 'หน่วยสาธารณสุขโรงเรียน (School Health Unit)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'ตรวจสอบจุดเสี่ยงลูกน้ำยุงลายอย่างสม่ำเสมอ และดูแลทัศนียภาพโรงอาหารและทางเดินหลัก (Cover Way) ให้สะอาดและปลอดภัย โดยทีมจิตอาสาสภาฯ',
      purpose: 'ป้องกันโรคไข้เลือดออกเชิงรุก และรักษาสภาพแวดล้อมที่ส่งผลต่อสุขภาพนักเรียนทุกวัน',
      benefits: 'ลดความเสี่ยงโรคไข้เลือดออกในโรงเรียน\nโรงอาหารและทางเดินสะอาด ปลอดภัย น่าใช้งาน',
      img: ''
    },
    {
      id: 23,
      title: 'กล่องกระดาษห่อผ้าอนามัย (Sanitary Pad Wrapper Box)',
      category: 'ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด',
      desc: 'วางกล่องกระดาษตามตึกและห้องเรียน นักเรียนร่วมนำขยะกระดาษมาให้สภาฯ พับเป็นกระดาษห่อผ้าอนามัย ลดขยะพลาสติกและสร้างประโยชน์จากของเหลือใช้',
      purpose: 'แก้ปัญหาสุขอนามัยผู้หญิงอย่างสร้างสรรค์ ลดขยะพลาสติก และสร้างวัฒนธรรมการใช้ทรัพยากรอย่างคุ้มค่า',
      benefits: 'มีกระดาษห่อผ้าอนามัยพร้อมใช้ในโรงเรียน\nมีส่วนร่วมลดขยะพลาสติกจากชีวิตประจำวัน',
      img: ''
    }
  ],

  comments: [
    {id:1,user:'Mook :)',initial:'M',text:'อยากให้มีจุดชาร์จมือถือในโรงอาหารด้วยค่ะ ขอบคุณที่รับฟังนะคะ',
     date:'15 พ.ค. 2568',votes:126,reply:'ขอบคุณสำหรับข้อเสนอนะครับ! เราจะนำเข้าที่ประชุมเร็ว ๆ นี้ครับ'},
    {id:2,user:'Bank',initial:'B',text:'ชอบโครงการ Green Campus มากครับ อยากให้ทำต่อเนื่องทุกเทอม',
     date:'12 พ.ค. 2568',votes:89,reply:null},
    {id:3,user:'Prim',initial:'P',text:'อยากให้มีกิจกรรมกีฬาระหว่างห้องมากขึ้นค่ะ สนุกดีมาก',
     date:'10 พ.ค. 2568',votes:64,reply:'โน้ตไว้แล้วค่ะ! เทอมหน้ามีแผนจัดแน่นอน'},
    {id:4,user:'Ice',initial:'I',text:'ห้องน้ำอาคาร 2 ชั้น 3 ไม่มีสบู่มาหลายวันแล้วครับ',
     date:'8 พ.ค. 2568',votes:45,reply:'แจ้งฝ่ายอาคารแล้วครับ จะติดตามให้'},
    {id:5,user:'Fah',initial:'F',text:'Wi-Fi ตึก 4 ช้ามากเลยค่ะ เข้า Google Classroom ไม่ได้เลย',
     date:'5 พ.ค. 2568',votes:112,reply:null}
  ],
  categories:['ทั้งหมด','ฝ่ายบริหารกลาง','ฝ่ายวิชาการและทักษะชีวิต','ฝ่ายดิจิทัลและคอนเทนต์','ฝ่ายกิจกรรม','ฝ่ายบรรเทาสาธารณภัย โครงสร้างพื้นฐาน และความสะอาด'],
  memberCategories: ['ทั้งหมด', 'ประธาน', 'รองประธาน', 'เหรัญญิก', 'ปติคม', 'วินัย', 'การเงิน', 'ประชาสัมพันธ์', 'อื่นๆ'],
  settings: {
    councilSocials: []
  }
};

// ===== BACKEND SETTINGS (FIREBASE) =====
const firebaseConfig = {
  apiKey: "AIzaSyAQQnVx5QW7cwMo7aR-HOIXsLB0JQxwvfU",
  authDomain: "ar-next-gen.firebaseapp.com",
  projectId: "ar-next-gen",
  storageBucket: "ar-next-gen.firebasestorage.app",
  messagingSenderId: "984397359004",
  appId: "1:984397359004:web:d1644f22ace272d238ca59",
  measurementId: "G-8TDMOV81X0"
};

let db = null;
if (firebaseConfig.apiKey) {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
}

function getMigratedData(storedData) {
  if (!storedData) return INITIAL_DATA;
  let dbPolicies = storedData.policies || [];
  
  const oldDefaultTitles = [
    'ปรับปรุงโรงอาหารและสิ่งแวดล้อม',
    'Green Campus',
    'พัฒนาห้องสมุดยุคใหม่',
    'กิจกรรมสร้างสรรค์ทุกเดือน',
    'ระบบแจ้งปัญหาออนไลน์',
    'สวัสดิการนักเรียน',
    'Wi-Fi ทั่วโรงเรียน',
    'ชมรมใหม่ตามความสนใจ'
  ];
  
  // Identify user-created custom policies: not matching old defaults and not using IDs 1..23
  let userCustomPolicies = dbPolicies.filter(p => {
    const idInt = parseInt(p.id, 10);
    const isOldDefault = oldDefaultTitles.includes(p.title);
    const isDefaultIdRange = idInt >= 1 && idInt <= 23;
    return !isOldDefault && !isDefaultIdRange;
  });
  
  let combinedPolicies = [...INITIAL_DATA.policies];
  let nextId = 24;
  userCustomPolicies.forEach(p => {
    const cp = { ...p };
    cp.id = nextId++;
    combinedPolicies.push(cp);
  });
  
  return {
    ...storedData,
    policies: combinedPolicies,
    categories: INITIAL_DATA.categories,
    memberCategories: INITIAL_DATA.memberCategories
  };
}

let globalData = loadLocalData();

async function initFirebaseData() {
  if (db) {
    try {
      db.collection('appData').doc('main').onSnapshot(doc => {
        if (doc.exists) {
          const dbData = doc.data();
          const migrated = getMigratedData(dbData);
          
          // Check if we actually changed the policies list compared to what was in DB
          const dbPolicies = dbData.policies || [];
          const hasAllNewDefaultIds = dbPolicies.some(p => p.id === 23);
          const hasCorrectCount = dbPolicies.length >= 23;
          
          if (!hasAllNewDefaultIds || !hasCorrectCount) {
            console.log("Migrating database data to the new 23 default policies...");
            saveData(migrated);
          }
          
          globalData = migrated;
          
          // Re-render the current view if we are on the frontend (real-time sync)
          if (typeof currentPage !== 'undefined' && currentPage !== 'admin') {
             if (typeof renderPage === 'function') {
                 renderPage(currentPage, (typeof currentExtra !== 'undefined' ? currentExtra : undefined));
             }
          }
        } else {
          db.collection('appData').doc('main').set(INITIAL_DATA);
          globalData = INITIAL_DATA;
        }
      }, e => {
        console.error("Firebase Snapshot Error", e);
      });
    } catch(e) {
      console.error("Firebase connection error. Falling back to local storage.", e);
      setupLocalMigratedData();
    }
  } else {
    setupLocalMigratedData();
  }
}

function setupLocalMigratedData() {
  const local = loadLocalData();
  const migrated = getMigratedData(local);
  // If local storage didn't have all 23, update it
  const localPolicies = local.policies || [];
  if (localPolicies.length < 23 || !localPolicies.some(p => p.id === 23)) {
    try {
      localStorage.setItem('arnextgen_data', JSON.stringify(migrated));
    } catch(e) {}
  }
  globalData = migrated;
}

function loadLocalData(){
  const stored = localStorage.getItem('arnextgen_data');
  if(stored) {
    try {
      const parsed = JSON.parse(stored);
      return getMigratedData(parsed);
    } catch(e) {
      return INITIAL_DATA;
    }
  }
  return INITIAL_DATA;
}

function saveData(d){ 
  globalData = d;
  if (db) {
    db.collection('appData').doc('main').set(d).catch(e => console.error("Firebase Save Error", e));
  }
  try {
    localStorage.setItem('arnextgen_data',JSON.stringify(d)); 
  } catch(e) {
    console.error("Local Storage Save Error (might be too large)", e);
    // Continue execution so UI still updates
  }
}

function getData(){ return globalData; }
const setData = saveData;
// Reset to demo data
function resetData(){ 
  localStorage.removeItem('arnextgen_data'); 
  globalData = INITIAL_DATA;
  if (db) db.collection('appData').doc('main').set(INITIAL_DATA);
  return globalData; 
}
// Helper: get platform info
function getPlatformInfo(key){ return PLATFORMS[key] || {name:key,icon:'🔗'}; }
