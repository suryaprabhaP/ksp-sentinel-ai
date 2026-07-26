# 🚔 KSP Sentinel AI — Karnataka State Police Crime Intelligence Platform

<div align="center">

![KSP Sentinel AI](https://img.shields.io/badge/KSP-Sentinel%20AI-1a56db?style=for-the-badge&logo=shield&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask&logoColor=white)
![Zoho Catalyst](https://img.shields.io/badge/Zoho-Catalyst-E42527?style=for-the-badge&logo=zoho&logoColor=white)

**An AI-powered crime intelligence and analytics platform for the Karnataka State Police, built for the Zoho Datathon.**

[Features](#-features) • [Architecture](#-architecture) • [Setup](#-setup--installation) • [Running the App](#-running-the-application) • [API Reference](#-api-reference)

</div>

---

## 📋 Overview

**KSP Sentinel AI** is a comprehensive, full-stack AI command platform that empowers Karnataka State Police officers with real-time crime analytics, natural language querying, social media monitoring, and citizen complaint management.

The platform integrates:
- 🧠 **AI-powered natural language queries** over a structured crime database (SQLite)
- 🗺️ **Interactive crime heat maps** using Leaflet.js geospatial visualization
- 📊 **Division-wise analytics dashboards** for Bengaluru, Mysuru, Belagavi, and Kalaburagi
- 💬 **Real-time social feed monitoring** for crime-related social media signals
- 📋 **Citizen complaint portal** with case tracking
- 🤖 **Multi-agent RAG pipeline** for document intelligence (PDFs, datasets)
- 🔐 **Role-based access control** via Zoho Catalyst OAuth

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **AI Chatbot** | Natural language → SQL query engine powered by Google Gemini |
| 🗺️ **Crime Map** | Interactive Leaflet map with district-wise crime overlays |
| 📊 **Analytics Dashboards** | Division-level charts for crime trends, types, and patterns |
| 📱 **Social Feed Monitor** | Real-time crime signal detection from social media |
| 📋 **Complaint Portal** | Citizen FIR filing and tracking system |
| 🔒 **Secure Login** | Zoho Catalyst OAuth2 authentication |
| 🚨 **Panic SOS** | Emergency alert system for field officers |
| 📁 **Intelligence Vault** | Secure document storage and retrieval |
| 🧠 **RAG Engine** | Multi-document AI retrieval from PDFs & datasets |
| 📈 **Pattern Agent** | Automated crime pattern recognition and alerting |

---

## 🏗️ Architecture

```
ksp-sentinel-ai/
├── backend/                    # Python Flask API Server
│   ├── app.py                  # Flask application entry point
│   ├── routes.py               # API route blueprints (~65KB, all endpoints)
│   ├── llm.py                  # Google Gemini LLM interface
│   ├── rag_engine.py           # Multi-document RAG pipeline
│   ├── query_engine.py         # NL → SQL query builder
│   ├── database.py             # SQLite database handler
│   ├── analytics_agent.py      # Crime analytics AI agent
│   ├── pattern_agent.py        # Crime pattern detection agent
│   ├── memory_agent.py         # Conversation memory management
│   ├── mcp_social_server.py    # Social media MCP server
│   ├── ingestion.py            # Document ingestion pipeline
│   ├── prompts.py              # Centralized LLM system prompts
│   ├── config.py               # Environment & Catalyst OAuth config
│   ├── crime.db                # SQLite crime statistics database
│   ├── requirements.txt        # Python dependencies
│   └── .env.example            # Environment variables template
│
├── frontend/                   # React + Vite SPA
│   ├── src/
│   │   ├── App.jsx             # Main application router
│   │   ├── components/
│   │   │   ├── Login.jsx               # OAuth login screen
│   │   │   ├── Chatbot.jsx             # AI chat interface (~72KB)
│   │   │   ├── MainMap.jsx             # Leaflet crime map
│   │   │   ├── ComplaintPortal.jsx     # FIR complaint management
│   │   │   ├── SocialFeed.jsx          # Social media monitor
│   │   │   ├── Insights.jsx            # Analytics insights panel
│   │   │   ├── BengaluruHeadDashboard.jsx  # Bengaluru division dashboard
│   │   │   ├── MysuruHeadDashboard.jsx     # Mysuru division dashboard
│   │   │   ├── BelagaviHeadDashboard.jsx   # Belagavi division dashboard
│   │   │   ├── KalaburagiHeadDashboard.jsx # Kalaburagi division dashboard
│   │   │   ├── PanicSOS.jsx            # Emergency SOS system
│   │   │   ├── Vault.jsx               # Intelligence vault
│   │   │   └── ...
│   │   ├── index.css           # Global design system
│   │   └── main.jsx            # React entry point
│   ├── package.json
│   └── vite.config.js
│
├── scripts/                    # Data preprocessing scripts
│   ├── clean_and_merge.py      # Dataset cleaning & merging
│   ├── generate_synthetic_data.py  # Synthetic FIR generation
│   ├── extract_tables.py       # PDF table extraction
│   ├── validate_dataset.py     # Data quality validation
│   └── analyze_duplicates.py   # Duplicate detection
│
├── requirements.txt            # Root-level Python deps (RAG/ML)
└── README.md
```

---

## 🛠️ Setup & Installation

### Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| Python | ≥ 3.13 | Backend server |
| Node.js | ≥ 18.x | Frontend build |
| npm | ≥ 9.x | Package management |
| Git | Any | Version control |

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ksp-sentinel-ai.git
cd ksp-sentinel-ai
```

### 2. Backend Setup

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

### 3. Configure Environment Variables

```bash
# Copy the example env file
cp .env.example .env
```

Now edit `.env` and fill in your credentials:

```env
# Zoho Catalyst OAuth2 credentials
CATALYST_PROJECT_ID=54626000000013049
CATALYST_ORG_ID=60077159195
CATALYST_ACCESS_TOKEN=your_access_token_here
CATALYST_REFRESH_TOKEN=your_refresh_token_here
CATALYST_CLIENT_ID=your_client_id_here
CATALYST_CLIENT_SECRET=your_client_secret_here

# Google Gemini API Key (for AI features)
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Note:** Obtain a Google Gemini API key from [Google AI Studio](https://aistudio.google.com/). For Zoho Catalyst credentials, create a project at [Zoho Catalyst Console](https://catalyst.zoho.com/).

### 4. Database Setup

The `crime.db` SQLite database is included in the repository. To rebuild it from scratch:

```bash
python create_database.py
python ingest_datasets.py
```

### 5. Frontend Setup

```bash
cd ../frontend

# Install Node.js dependencies
npm install
```

---

## 🚀 Running the Application

### Development Mode (Recommended)

Run both servers simultaneously for development:

**Terminal 1 — Backend (Flask API):**
```bash
cd backend
# Activate venv if not already active
python app.py
```
The API server starts at **http://127.0.0.1:5000**

**Terminal 2 — Frontend (Vite Dev Server):**
```bash
cd frontend
npm run dev
```
The frontend starts at **http://localhost:5173**

### Production Mode

Build the React frontend and serve it via Flask:

```bash
# 1. Build frontend
cd frontend
npm run build

# 2. Start Flask (serves the built frontend + API)
cd ../backend
python app.py
```
Visit **http://127.0.0.1:5000** for the complete application.

---

## 🔌 API Reference

All API endpoints are served from the Flask backend at `http://127.0.0.1:5000`.

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/chat` | AI natural language query → crime statistics |
| `POST` | `/analytics` | Crime analytics agent queries |
| `GET`  | `/social-feed` | Social media crime signals |
| `POST` | `/complaint` | Submit citizen complaint / FIR |
| `GET`  | `/complaints` | List all complaints |
| `POST` | `/rag-query` | RAG document intelligence query |
| `GET`  | `/health` | Server health check |

### Example: Chat Query

```bash
curl -X POST http://127.0.0.1:5000/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "How many murder cases were reported in Bengaluru in 2025?"}'
```

**Response:**
```json
{
  "success": true,
  "intent": { "crime_type": "murder", "district": "Bengaluru", "year": 2025 },
  "sql": "SELECT COUNT(*) FROM crimes WHERE ...",
  "rows": [[42]],
  "answer": "There were 42 murder cases reported in Bengaluru in 2025."
}
```

---

## 🧪 Running Tests

```bash
cd backend

# Test LLM connectivity
python test_llm.py

# Test database operations
python test_database.py

# Test RAG pipeline
python test_rag_api.py

# Test full query pipeline
python test_pipeline.py
```

Root-level integration tests:
```bash
# Test Catalyst integration (51 documents)
python test_catalyst_51docs.py

# Test guardrails and node validation
python test_guardrails_and_nodes.py

# Test pattern recognition
python test_pattern_and_general.py
```

---

## 📊 Data & Datasets

The platform uses a curated crime statistics dataset for Karnataka:

- **`crime.db`** — SQLite database with structured crime records
- **`datathon_dataset/`** — Raw CSV datasets (crime reports, FIRs)
- **`zoho_data/`** — Zoho Catalyst platform data
- **`data_for_ai/`** — Pre-processed AI training data

The `scripts/` directory contains data preprocessing utilities:
- `clean_and_merge.py` — Merges multiple CSV sources and standardizes schema
- `generate_synthetic_data.py` — Generates realistic synthetic FIR records for testing
- `validate_dataset.py` — Data quality checks and validation reports
- `extract_tables.py` — Extracts tabular data from police PDF reports

---

## 🤖 AI & ML Components

### Natural Language → SQL Engine
The chatbot accepts free-form police queries (e.g., *"Show theft trends in Mysuru district for Q1 2025"*) and uses **Google Gemini** to:
1. Extract structured intent (crime type, location, date range)
2. Build parameterized SQL queries safely
3. Format results as human-readable answers

### RAG (Retrieval-Augmented Generation)
The `rag_engine.py` ingests police PDFs and datasets, embeds them using **sentence-transformers**, and enables semantic search over the document corpus.

### Multi-Agent System
- **Analytics Agent** — Generates statistical insights and trend analysis
- **Pattern Agent** — Detects emerging crime patterns and anomalies
- **Memory Agent** — Maintains conversation context across sessions
- **Social MCP Server** — Monitors social media for crime signals

---

## 🔧 Technology Stack

### Backend
| Technology | Purpose |
|---|---|
| Flask 3.0 | Web framework & API server |
| SQLite | Crime statistics database |
| Google Gemini API | LLM for NL→SQL & response generation |
| sentence-transformers | Text embeddings for RAG |
| Zoho Catalyst | Cloud platform & OAuth2 |
| pandas | Data processing |
| pypdf / pdfplumber | PDF document ingestion |

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool & dev server |
| Leaflet / react-leaflet | Interactive crime maps |
| Chart.js / react-chartjs-2 | Analytics charts & graphs |
| lucide-react | Icon library |
| jsPDF | PDF report export |

---

## 📁 Project Structure Notes

- **`backend/.env`** — Never commit this file. Contains secrets.
- **`backend/crime.db`** — Included in repo for demo purposes.
- **`backend/rag_store.json`** & **`rag_vectors.npy`** — Pre-computed RAG index (large files, excluded from git).
- **`frontend/dist/`** — Build output, excluded from git.
- **`frontend/node_modules/`** — Dependencies, excluded from git.

---

## 🏆 Datathon Context

This project was built for the **Zoho Datathon**, addressing the challenge of modernizing crime intelligence workflows for the Karnataka State Police. The solution demonstrates:

- End-to-end AI pipeline from raw crime data to actionable intelligence
- Secure, scalable architecture using Zoho Catalyst cloud platform
- Real-time analytics and natural language interfaces for non-technical officers
- Multi-modal data ingestion (CSV datasets + PDF police reports)

---

## 📄 License

This project is submitted as part of the Zoho Datathon competition. All rights reserved.

---

<div align="center">
Built with ❤️ for the Karnataka State Police | Zoho Datathon 2025
</div>
