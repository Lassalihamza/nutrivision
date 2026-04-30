# 🥗 NutriVision
              -{ This project was fully rebuilt from scratch by Lassali Hamza and Bessissa Farid using multiple AI-assisted development tools, following critical issues with the original implementation that rendered it non-functional. }-
![MIT License]
![React]
![Vite]
![Supabase]
![Gemini AI]
![TailwindCSS]

Note Regarding API Key & Live Deployment:
During the development of this project, the Google Gemini API key was automatically revoked by Google's security policy after being detected in the public GitHub repository. As a result, the AI analysis feature cannot be demonstrated directly through the repository. To overcome this limitation, the application has been fully deployed on Netlify, where the API key is securely stored as an environment variable. The live version of the application can be accessed and tested at:
https://splendid-crostata-8b041c.netlify.app


> AI-Powered Nutrition Analysis Dashboard with Supabase and Gemini Flash AI.

NutriVision is an intelligent, multilingual web application designed to help users track their meals and analyze nutritional content effortlessly. By leveraging Google's Gemini Flash AI, the app can process images of meals to identify ingredients, estimate weights, and calculate detailed macronutrients. Built with a modern React stack and backed by Supabase for secure data persistence, NutriVision offers a seamless, personalized dashboard for monitoring dietary progress across English, Arabic, and French.

---

## ✨ Features

- 📸 **AI Image Analysis** — Upload meal photos to automatically identify ingredients, estimate weights, and calculate calories, protein, carbs, and fats using Gemini Flash AI.
- 📊 **Nutrition Tracking** — View detailed breakdowns of individual meal components and track daily aggregated macronutrient totals against personal goals.
- 🕓 **Meal History** — Browse, search, and manage previously analyzed meals with a responsive image grid and detailed modal views.
- 📈 **Progress Analytics** — Visualize historical meal data over time with interactive charts (area charts for calorie trends, stacked bar charts for macro distribution).
- 🌍 **Multilingual Support** — Full i18n support for English, Arabic, and French, including automatic RTL (Right-to-Left) layout adjustments.
- 🔐 **Secure Authentication** — Email/password login and signup flows powered by Supabase Auth, ensuring users only access their own data.
- 📱 **Responsive UI** — A modern, animated interface built with Tailwind CSS and Framer Motion, featuring dark/light mode support.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 19, Vite | Core UI library and fast build tool/development server |
| Backend / DB | Supabase (PostgreSQL) | Secure data storage, Row Level Security (RLS), and API generation |
| Authentication | Supabase Auth | User registration, login, and session management |
| AI / API | Google Gemini Flash AI | Image recognition and nutritional data extraction via `@google/genai` |
| Styling | Tailwind CSS v4 | Utility-first CSS framework for responsive and custom designs |
| Animations | Framer Motion | Smooth page transitions and interactive UI elements |
| i18n | i18next, react-i18next | Multilingual support and language detection |
| Charts | Recharts | Data visualization for historical nutrition analytics |

---

## 📁 Project Structure

```
NVN/
├── src/
│   ├── components/     # Reusable UI components (AuthForm, Sidebar, Landing...)
│   ├── context/        # React Context providers (AuthContext)
│   ├── lib/            # Utility functions and integrations (supabase, gemini...)
│   ├── pages/          # Main application views (Dashboard, MealHistory, Analytics...)
│   ├── App.tsx         # Main application shell and routing logic
│   └── main.tsx        # React entry point
├── database.sql        # Supabase database schema and RLS policies
├── server.ts           # Express server for production serving and dev middleware
├── vite.config.ts      # Vite configuration
└── package.json        # Project dependencies and scripts
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18+
- A [Supabase]
- A [Google AI Studio](AIzaSyBnTHaggv5SA0DdY8QlS2DESUDT7baRKTY) API key

### 1. Clone the repository

```bash
git clone <git clone https://github.com/Lassalihamza/nutrivision.git>
cd NVN
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
# Gemini AI Configuration
GEMINI_API_KEY="AIzaSyBnTHaggv5SA0DdY8QlS2DESUDT7baRKTY"

# Supabase Configuration
SUPABASE_URL="https://xsuozwsklpbsqvbhkpam.supabase.co"
SUPABASE_ANON_KEY="sb_publishable_GdhGYDx_QOH486rqLMp10Q_jCv4erfJ"

# Vite Client-Side Variables
VITE_SUPABASE_URL="https://xsuozwsklpbsqvbhkpam.supabase.co"
VITE_SUPABASE_ANON_KEY="sb_publishable_GdhGYDx_QOH486rqLMp10Q_jCv4erfJ"

# Application URL
APP_URL="http://localhost:3000"
```

### 4. Database setup

Execute the SQL commands found in `database.sql` in your Supabase project's SQL Editor:

```sql
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  image_url TEXT,
  analysis JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
-- Run the rest of the policies from database.sql
```

### 5. Run the development server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

---

## 🔌 API Endpoints

| Method | Route | Description | Auth Required? |
|---|---|---|---|
| GET | `/api/health` | Health check endpoint returning `{ status: "ok" }` | No |
| * | `/*` | Serves the Vite SPA (production) or Vite middleware (dev) | No |

> Note: Data operations (CRUD for meals) and authentication are handled directly via the Supabase JS client.

---

## 🚀 Deployment

```bash
npm run build
```

1. Connect your GitHub repository to Vercel or Netlify.
2. Set the Build Command to `npm run build`.
3. Set the Output Directory to `dist`.
4. Add all environment variables from your `.env` file to the platform settings.
5. Deploy!

---

## 👥 Group Members

| Member Name | Role | Contribution |
|---|---|---|
| Lassali Hamza | Frontend Developer | Implemented UI components, routing, and responsive design |
| Bessissa Farid | Backend / DB Engineer | Configured Supabase schema, RLS policies, and Auth integration |
| Banona Safa | AI Integration Specialist | Integrated Gemini Flash AI, crafted prompts, and handled JSON parsing | 
| Sadki Amir | Data Visualization | Built Recharts analytics dashboards and historical data views | 
| Amor Alaa Waf | QA & i18n | Implemented multilingual support and conducted end-to-end testing | 

---

## 📄 License & Academic Notice

This project was developed as part of the **Web Development course (2025/2026)** at the **University of Laghouat**, Computer Science Department, under the supervision of **Dr. Sarra Boudouh**.
