# Budget Tracker GUI (C++ Core)

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=2E8B57&center=true&vCenter=true&width=900&lines=C%2B%2B-Powered+Budget+Engine;Modern+GUI+Layer+for+Real-World+Tracking;Professional+Finance+Workflow+with+Clean+Architecture" alt="Typing animation" />
</p>

<p align="center">
  <img alt="C++" src="https://img.shields.io/badge/Core-C%2B%2B-00599C?logo=c%2B%2B&logoColor=white" />
  <img alt="Flask" src="https://img.shields.io/badge/API-Flask-000000?logo=flask&logoColor=white" />
  <img alt="Astro" src="https://img.shields.io/badge/Frontend-Astro-FF5D01?logo=astro&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/UI-React-61DAFB?logo=react&logoColor=111" />
</p>

> This is a **new repository** that serves as an enhanced version of the existing/original budget tracker, with **C++ as the business-logic foundation** and a modern web-based interface for usability and scale.

## Why This Version

This repository upgrades the original tracker into a production-style GUI application while preserving the core financial model from C++.

- C++ defines the budget engine and domain behavior
- Flask provides API/session orchestration
- Astro + React deliver a responsive user interface
- JSON persistence keeps the app lightweight and portable

## Architecture

```text
C++ Budget Engine (Domain Logic)
        |
        v
Flask API Layer (Auth, Session, Transaction Endpoints)
        |
        v
Astro + React GUI (Dashboard, Forms, History View)
        |
        v
JSON Data Store (per-user files in /data)
```

## C++-First Core

The C++ module is the foundation of the system design:

- `cpp/budget_engine.hpp`
- `cpp/budget_engine.cpp`

Main responsibilities:

- user signup/login model
- income/expense mutation on balance
- transaction history capture
- descending date-order history output

## Project Structure

```text
Budget-Tracker-GUI/
|- cpp/
|  |- budget_engine.hpp
|  |- budget_engine.cpp
|- src/
|  |- app.py
|  |- user.py
|  |- transaction.py
|- frontend/
|  |- src/
|  |- dist/
|- data/
|- README.md
```

## Features

- secure signup/login workflow
- add income and expense entries with metadata
- live balance updates
- history view sorted by latest date
- legacy API compatibility routes
- SPA-style GUI served by Flask

## Run Locally

### 1) Backend

```bash
pip install -r requirements.txt
python src/app.py
```

### 2) Frontend build

```bash
cd frontend
npm install
npm run build
cd ..
```

App URL:

```text
http://127.0.0.1:5000
```

## API Surface

- `POST /api/signup`
- `POST /api/login`
- `POST /api/logout`
- `GET /api/session`
- `POST /api/transactions`
- `GET /api/balance`
- `GET /api/history`

Legacy-compatible endpoints are also preserved (`/login`, `/signup`, `/add_income`, `/add_expense`, etc.).

## Design Note

Although this GUI version introduces Python and web technologies for delivery, the project identity remains rooted in **C++ domain modeling and financial logic**.

## Roadmap

- direct C++ integration via bindings (pybind11 or REST microservice)
- database-backed persistence option
- charts/analytics and monthly budgeting goals
- CI pipeline for linting/build validation

## License

This project is provided for educational and portfolio purposes. Add a formal license file if you plan to distribute publicly.
