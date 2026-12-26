# พอร์ตโฟลิโอ Achira Hosaka

ยินดีต้อนรับสู่เว็บไซต์พอร์ตโฟลิโอของคุณ! โปรเจกต์นี้สร้างขึ้นด้วย HTML, CSS และ JavaScript พื้นฐาน (Vanilla JavaScript) โดยไม่จำเป็นต้องใช้เฟรมเวิร์กที่ซับซ้อนในการรันหรือแก้ไขเว็บไซต์

## วิธีเปิดดูเว็บไซต์
คุณสามารถเปิดไฟล์ `index.html` ด้วยเว็บเบราว์เซอร์ใดก็ได้ (เช่น Chrome, Safari, Edge ฯลฯ) เพื่อดูเว็บไซต์บนเครื่องของคุณได้ทันที

## วิธีแก้ไขเนื้อหา

### 1. รูปโปรไฟล์
- วางไฟล์รูปภาพของคุณ (ที่ลบพื้นหลังแล้ว) ลงในโฟลเดอร์ `assets`
- ตั้งชื่อไฟล์รูปภาพเป็น `profile.png`
- หากใช้ชื่อไฟล์หรือนามสกุลอื่น (เช่น `.jpg`) ให้เปิดไฟล์ `index.html` แล้วไปที่บรรทัด 39:
  ```html
  <img src="assets/profile.png" alt="Achira Hosaka" id="profile-img" ...>
  ```
  เปลี่ยน `assets/profile.png` ให้ตรงกับชื่อไฟล์ใหม่ของคุณ

### 2. เนื้อหาข้อความ (รองรับ 2 ภาษา)
เว็บไซต์รองรับทั้งภาษาอังกฤษและภาษาไทย หากต้องการแก้ไขข้อความ ให้เปิดไฟล์ `index.html` แล้วมองหาอิลิเมนต์ที่มีแอตทริบิวต์ทั้ง `data-en` และ `data-th`:
  ```html
  <h2 data-en="Hello, I'm" data-th="สวัสดีครับ ผมชื่อ">Hello, I'm</h2>
  ```
- แก้ไขข้อความภายใน `data-en="..."` สำหรับภาษาอังกฤษ
- แก้ไขข้อความภายใน `data-th="..."` สำหรับภาษาไทย
- หมายเหตุ: ควรแก้ข้อความที่อยู่ระหว่างแท็ก `>Hello, I'm<` ให้ตรงกับภาษาเริ่มต้นด้วย (ปัจจุบันตั้งค่าภาษาไทยเป็นภาษาเริ่มต้นใน `script.js`)

### 3. การเพิ่มทักษะ (Skills)
หากต้องการเพิ่มทักษะใหม่ในส่วน "My Tech Stack" ให้เปิดไฟล์ `index.html` แล้วหา `<div class="skills-grid">` บริเวณบรรทัด 76:
  ```html
  <div class="skill-tag"><i class="fa-brands fa-python"></i> Python</div>
  ```
- คัดลอกบรรทัดที่มีอยู่เดิมแล้วเปลี่ยนชื่อทักษะ
- สามารถค้นหาไอคอนเพิ่มเติมสำหรับทักษะต่าง ๆ ได้ที่ [FontAwesome](https://fontawesome.com/icons)

### 4. การเพิ่มผลงานในพอร์ตโฟลิโอ
หากต้องการเพิ่มโปรเจกต์หรือรายการแข่งขันใหม่ ให้หาส่วน `<div class="portfolio-grid">`:
- คัดลอกชุดโค้ดด้านล่างนี้เพื่อสร้างรายการใหม่:
  ```html
  <div class="portfolio-card glass-panel">
      <div class="portfolio-img-placeholder">
          <span><i class="fa-solid fa-image"></i></span>
          <!-- ในอนาคตสามารถเปลี่ยน placeholder นี้เป็นแท็กรูปภาพจริงได้ เช่น: -->
          <!-- <img src="assets/my-project.jpg" alt="Project Image" style="width: 100%; height: 100%; object-fit: cover;"> -->
      </div>
      <div class="portfolio-info">
          <h3 data-en="New Project" data-th="โปรเจกต์ใหม่">New Project</h3>
          <p data-en="Description..." data-th="รายละเอียด...">Description...</p>
      </div>
  </div>
  ```
- นำไปแทรกไว้ก่อนการ์ด "More Coming Soon"

## แผนในอนาคต
หากต้องการเผยแพร่เว็บไซต์นี้ให้ทุกคนบนอินเทอร์เน็ตสามารถเข้าชมได้ คุณสามารถอัปโหลดไฟล์เหล่านี้ได้ฟรีผ่านบริการอย่าง **GitHub Pages**, **Vercel** หรือ **Netlify**
