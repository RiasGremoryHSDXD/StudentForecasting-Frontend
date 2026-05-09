<div align="center">

# 🎓 Student Performance Forecasting System

### AI-Powered Academic Outcome Prediction

[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://student-forecasting-frontend.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Made with HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()

A premium, modern web interface that predicts student academic performance using a **Random Forest Regression** model and provides personalized AI-driven counseling powered by **Llama 3.1** and **Gemini 2.5 Flash**.

[Live Demo](https://student-forecasting-frontend.vercel.app) · [Backend Repository](https://github.com/RiasGremoryHSDXD/StudentForecasting-Backend) · [Report Bug](https://github.com/RiasGremoryHSDXD/StudentForecasting-Frontend/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [System Architecture](#-system-architecture)
- [Features](#-features)
- [Input Features](#-input-features)
- [Output](#-output)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [Code of Conduct](#-code-of-conduct)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)

---

## 🔍 Overview

The **Student Performance Forecasting System** is a machine learning web application designed for the course **IT325 – Elective 2: Machine Learning** at the **University of Science and Technology of Southern Philippines (USTP)**.

It uses a **Random Forest Regression** model trained on the [Kaggle Student Lifestyle & GPA Prediction Dataset](https://www.kaggle.com/datasets/sarveshchhetri/student-lifestyle-vs-academic-performance-dataset) (8,000+ rows, 18 columns) to predict a student's **Final Score** and classify them into a **Grade Category**. After prediction, an **AI Counselor** provides personalized, actionable academic advice.

---

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER (Browser)                          │
│  Enters 9 student metrics into the form and clicks "Predict"    │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               │  HTTPS POST (JSON)
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (Vercel Static)                      │
│                                                                 │
│  ┌───────────┐  ┌───────────┐  ┌──────────────────────────┐    │
│  │ index.html│  │ style.css │  │ script.js                │    │
│  │ (Form UI) │  │ (Design)  │  │ (Fetch API → Backend)    │    │
│  └───────────┘  └───────────┘  └──────────────────────────┘    │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               │  fetch('https://backend.vercel.app/predict/')
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│               BACKEND (Vercel Serverless Python)                │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                   Django REST API                        │   │
│  │                                                          │   │
│  │  1. Receive 9 features from frontend                     │   │
│  │  2. Scale inputs with StandardScaler (scaler.joblib)     │   │
│  │  3. Predict Final Score with RandomForest (rf_model.joblib)│  │
│  │  4. Classify into Grade Category                         │   │
│  │  5. Send data to LLM for personalized advice             │   │
│  └──────────────────┬────────────────┬──────────────────────┘   │
│                     │                │                           │
│                     ▼                ▼                           │
│  ┌──────────────────────┐  ┌───────────────────────────┐       │
│  │  Groq API (Primary)  │  │  Gemini API (Fallback)    │       │
│  │  Llama 3.1 8B        │  │  Gemini 2.5 Flash         │       │
│  └──────────────────────┘  └───────────────────────────┘       │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               │  JSON Response
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                     FRONTEND (Results)                          │
│                                                                 │
│  ┌─────────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ Predicted Score  │  │ Grade Badge  │  │ AI Counselor     │  │
│  │ (animated)       │  │ (color-coded)│  │ (typewriter fx)  │  │
│  └─────────────────┘  └──────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow (Step by Step)

1. **User** fills in 9 student metrics in the web form
2. **Frontend** sends a `POST` request with JSON data to the backend API
3. **Backend** receives the data, scales it using `StandardScaler`, and feeds it to the `RandomForestRegressor`
4. The model outputs a **continuous Final Score** (0–100)
5. The score is binned into a **Grade Category** using predefined boundaries
6. The student profile + prediction is sent to an **LLM** (Groq Llama 3.1 → Gemini fallback) for personalized academic counseling
7. The **JSON response** (score, category, AI feedback) is returned to the frontend
8. The frontend **animates** the score, shows a color-coded grade badge, and types out the AI advice

---

## ✨ Features

- 🔮 **ML Prediction** — Random Forest Regression trained on 8,000+ student records
- 🤖 **AI Counselor** — Personalized academic advice via Llama 3.1 with Gemini 2.5 Flash fallback
- 🎨 **Premium UI** — Glassmorphism design with animated gradient blobs
- ⚡ **Animated Results** — Score counter animation and typewriter effect for AI feedback
- 📱 **Responsive** — Works seamlessly on desktop, tablet, and mobile
- 🌙 **Dark Mode** — Elegant dark theme with vibrant accent colors

---

## 📊 Input Features

The model uses **9 optimal features** selected through **Recursive Feature Elimination (RFE)**:

| # | Feature | Description | Range |
|---|---------|-------------|-------|
| 1 | **Age** | Student's age | 10 – 100 |
| 2 | **Hours Studied** | Weekly study hours | 0 – 100 |
| 3 | **Attendance** | Class attendance percentage | 0 – 100% |
| 4 | **Sleep Hours** | Daily sleep duration | 0 – 24 |
| 5 | **Stress Level** | Self-reported stress | 1 – 10 |
| 6 | **Screen Time** | Daily screen hours | 0 – 24 |
| 7 | **Previous GPA** | Prior academic GPA | 0.0 – 4.0 |
| 8 | **Tutoring Sessions** | Weekly tutoring count | 0 – 20 |
| 9 | **Exam Anxiety Score** | Self-reported exam anxiety | 1 – 10 |

---

## 📤 Output

The system returns three pieces of information:

| Output | Description |
|--------|-------------|
| **Predicted Final Score** | A continuous value (0–100) predicted by the Random Forest model |
| **Grade Category** | Categorical classification based on the score |
| **AI Counselor Advice** | Personalized 3–4 sentence guidance from an LLM |

### Grade Category Boundaries

| Category | Score Range | Color |
|----------|-----------|-------|
| 🔴 Needs Improvement | ≤ 74.9 | Red |
| 🟡 Average | 75.0 – 84.9 | Amber |
| 🔵 Good | 85.0 – 94.9 | Blue |
| 🟢 Excellent | ≥ 95.0 | Green |

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic page structure |
| **CSS3** | Glassmorphism design, animations, responsive grid |
| **JavaScript (ES6+)** | Fetch API, DOM manipulation, animations |
| **Google Fonts (Outfit)** | Modern typography |

### Backend ([Separate Repository](https://github.com/RiasGremoryHSDXD/StudentForecasting-Backend))
| Technology | Purpose |
|-----------|---------|
| **Django** | Python web framework & REST API |
| **Scikit-learn** | RandomForestRegressor & StandardScaler |
| **Groq API** | Llama 3.1 8B LLM (primary AI counselor) |
| **Google Gemini API** | Gemini 2.5 Flash (fallback AI counselor) |
| **Vercel** | Serverless Python deployment |

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- [Git](https://git-scm.com/) installed

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/RiasGremoryHSDXD/StudentForecasting-Frontend.git
   cd StudentForecasting-Frontend
   ```

2. **Open `templates/index.html`** in your browser
   ```bash
   # On Windows
   start templates/index.html

   # On macOS
   open templates/index.html
   ```

3. **Configure the backend URL** in `static/js/script.js`
   ```javascript
   // For local backend development:
   const BACKEND_URL = '';

   // For production (Vercel):
   const BACKEND_URL = 'https://student-forecasting-backend.vercel.app';
   ```

> **Note:** You also need the [Backend](https://github.com/RiasGremoryHSDXD/StudentForecasting-Backend) running for the prediction API to work.

---

## ☁️ Deployment

This project is deployed on **Vercel** as a static site.

### Deploy to Vercel

1. Fork or clone this repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the `StudentForecasting-Frontend` repository
4. Click **Deploy** — no build configuration or environment variables needed
5. Your site will be live in seconds!

The `vercel.json` file handles all routing automatically.

---

## 📁 Project Structure

```
StudentForecasting-Frontend/
├── templates/
│   └── index.html              # Main HTML page with form and result UI
├── static/
│   ├── css/
│   │   └── style.css           # All styling (glassmorphism, animations, responsive)
│   └── js/
│       └── script.js           # API calls, form handling, animations
├── vercel.json                 # Vercel deployment configuration
├── README.md                   # This file
├── LICENSE                     # MIT License
├── CODE_OF_CONDUCT.md          # Contributor Code of Conduct
└── CONTRIBUTING.md             # Contribution guidelines
```

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

---

## 📜 Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior via the Issues tab.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- **Dataset**: [Kaggle - Student Lifestyle & GPA Prediction Dataset](https://www.kaggle.com/datasets/sarveshchhetri/student-lifestyle-vs-academic-performance-dataset) by Sarvesh Chhetri
- **University**: University of Science and Technology of Southern Philippines (USTP)
- **Course**: IT325 – Elective 2: Machine Learning
- **ML Model**: Scikit-learn RandomForestRegressor
- **AI Models**: Groq Llama 3.1 8B & Google Gemini 2.5 Flash
- **Design**: Inspired by modern glassmorphism and dark mode UI trends

---

<div align="center">

**Built by [James Christopher C. Tagupa](https://github.com/RiasGremoryHSDXD)**

⭐ Star this repo if you found it helpful!

</div>
