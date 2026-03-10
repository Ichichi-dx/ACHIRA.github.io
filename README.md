# Achira Hosaka Portfolio

Welcome to your new portfolio website! This project is built using standard HTML, CSS, and vanilla JavaScript. No complex frameworks are required to run or edit this site.

## How to View Your Website
You can simply open the `index.html` file in any web browser (Chrome, Safari, Edge, etc.) to view your website locally. 

## How to Edit Your Content

### 1. Profile Picture
- Place your image (with the background removed) into the `assets` folder.
- Ensure the image is named `profile.png`.
- If you use a different name or format (like `.jpg`), open `index.html` and find line 39:
  ```html
  <img src="assets/profile.png" alt="Achira Hosaka" id="profile-img" ...>
  ```
  Change `assets/profile.png` to match your new filename.

### 2. Text Content (Bilingual)
The website supports both English and Thai. To edit the text, open `index.html` and look for elements with both `data-en` and `data-th` attributes:
  ```html
  <h2 data-en="Hello, I'm" data-th="สวัสดีครับ ผมชื่อ">Hello, I'm</h2>
  ```
- Change the text inside the `data-en="..."` for English.
- Change the text inside the `data-th="..."` for Thai.
- Note: It is good practice to also change the actual text between the tags `>Hello, I'm<` for the default language (Thai is set as default in script.js currently).

### 3. Adding More Skills
To add a new skill to the "My Tech Stack" section, open `index.html` and find the `<div class="skills-grid">` around line 76:
  ```html
  <div class="skill-tag"><i class="fa-brands fa-python"></i> Python</div>
  ```
- Copy an existing line and change the name.
- You can find more icons for your skills on [FontAwesome](https://fontawesome.com/icons).

### 4. Adding Portfolio Items
To add a new project or competition, find the `<div class="portfolio-grid">` section:
- Copy this block of code for a new item:
  ```html
  <div class="portfolio-card glass-panel">
      <div class="portfolio-img-placeholder">
          <span><i class="fa-solid fa-image"></i></span>
          <!-- In the future, change this placeholder to an actual image tag like: -->
          <!-- <img src="assets/my-project.jpg" alt="Project Image" style="width: 100%; height: 100%; object-fit: cover;"> -->
      </div>
      <div class="portfolio-info">
          <h3 data-en="New Project" data-th="โปรเจกต์ใหม่">New Project</h3>
          <p data-en="Description..." data-th="รายละเอียด...">Description...</p>
      </div>
  </div>
  ```
- Insert it before the "More Coming Soon" card.

## Future Plans
If you want to host this website so everyone on the internet can see it, you can upload these files for free to services like **GitHub Pages**, **Vercel**, or **Netlify**.
