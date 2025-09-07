
# 🌾 KrishiSetu — Smart Crop Advisor  

KrishiSetu is a **full-stack web application** designed to help farmers choose the right crop based on soil parameters, weather conditions, and market insights.  
It provides **personalized recommendations** and stores advice history for future reference.  

---

## ✨ Features  
- 👨‍🌾 **Farmer Registration & Login** (JWT-based authentication)  
- 📊 **Dashboard** with saved history of soil readings & recommendations  
- 🌱 **Crop Recommendation Engine** using soil inputs (pH, moisture, NPK, last crop)  
- ☁️ **Weather & Market Awareness** (planned integrations)  
- 💾 **MySQL Database** for farmers, soil readings, and advice  
- 🔒 **Secure Password Storage** with bcrypt  
- 🎨 **Modern UI/UX** with responsive frontend (HTML + CSS + JS)  

---

## 📂 Project Structure  

```
krishisetu/
│
├── client/                  # Frontend files
│   ├── index.html           # Landing + crop advisor
│   ├── signup.html          # Registration page
│   ├── login.html           # Login page
│   ├── dashboard.html       # Farmer dashboard
│   ├── assets/              # Images, icons, CSS (optional)
│
├── server/                  # Backend files
│   ├── server.js            # Main Express server
│   ├── db.js                # MySQL connection pool
│   ├── auth.js              # JWT auth middleware
│   ├── advisor.js           # Rule-based recommendation logic
│   ├── schema.sql           # Database schema
│   ├── package.json         # Dependencies & scripts
│   └── .env                 # Environment variables
│
└── README.md                # Documentation
```

---

## ⚙️ Tech Stack  

### Frontend  
- **HTML5, CSS3, JavaScript**  
- Responsive design with modern UI  
- LocalStorage for session persistence  

### Backend  
- **Node.js + Express.js**  
- **JWT** for authentication  
- **bcryptjs** for secure password hashing  
- **helmet + cors** for security  

### Database  
- **MySQL (mysql2)**  
- Tables: `farmers`, `soil_readings`, `advice`  

---

## 🛠️ Setup Instructions  

### 1. Clone Repository  
```bash
git clone https://github.com/your-username/krishisetu.git
cd krishisetu/server
```

### 2. Install Dependencies  
```bash
npm install
```

### 3. Configure Environment Variables  
Create a `.env` file inside `server/`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=krishisetu
DB_PORT=3306
JWT_SECRET=your_secret_key
PORT=8080
```

### 4. Setup Database  
Open MySQL shell and run schema:  

```bash
mysql -u root -p
SOURCE schema.sql;
```

This creates tables:  
- `farmers` → farmer accounts  
- `soil_readings` → input records  
- `advice` → crop recommendations  

### 5. Run Server  
```bash
npm run dev
```
or
```bash
node server.js
```

✅ Server will run at: `http://localhost:8080`

### 6. Access Frontend  
Open in browser:  
- **Signup:** `http://localhost:8080/signup.html`  
- **Login:** `http://localhost:8080/login.html`  
- **Advisor:** `http://localhost:8080/index.html`  
- **Dashboard:** `http://localhost:8080/dashboard.html`  

---

## 🔄 Workflow (Step by Step)  

1. **Farmer Signup/Login**  
   - User registers → password stored securely in DB (bcrypt).  
   - JWT token issued on login.  

2. **Enter Soil Details** (index.html)  
   - Inputs: `Location, pH, Moisture, NPK, Last Crop`.  

3. **Backend Processing** (server.js + advisor.js)  
   - Validate → Insert soil readings → Generate recommendation.  
   - Recommendation = crop + reasoning.  

4. **Store & Show**  
   - Advice saved to DB.  
   - Displayed on screen immediately.  

5. **Dashboard**  
   - Farmer sees history of past inputs + recommendations.  
   - Option to **clear history**.  

---

## 🧠 Recommendation Logic  

Currently **rule-based**:  
- If `pH < 5.5` → Rice, Potato  
- If `pH 6–7` + medium NPK → Wheat, Maize  
- If `moisture > 50%` → Paddy recommended  
- If `last crop = Wheat` → Suggest legumes for rotation (e.g., Soybean, Lentil)  

Future scope:  
- Use **Machine Learning model** (Random Forest, Neural Network).  
- Integrate **Weather APIs** & **Market price APIs**.  
- Continuous **feedback loop** from farmer dashboard.  

---

## 📸 UI/UX Highlights  

- 🌾 Modern **navbar** with branding & logout/dashboard buttons.  
- 🎨 Gradient backgrounds with **farm/agriculture-themed images**.  
- 📱 Fully responsive → Works on mobile & desktop.  
- 💡 Recommendation cards styled for readability.  

---

## 🚀 Future Enhancements  

- [ ] Add **AI/ML models** for advanced predictions  
- [ ] Weather & market integration  
- [ ] Mobile app version (React Native / Flutter)  
- [ ] Multi-language support (Hindi, Bengali, etc.)  
- [ ] Admin dashboard for analytics  
