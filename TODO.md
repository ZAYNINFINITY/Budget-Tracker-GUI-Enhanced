# Budget Tracker GUI Conversion TODO

## Overview

Convert the C++ CLI Budget Tracker to a Python-based GUI application. Start with a web-based GUI using HTML/JS for interface and animations, then later integrate into a desktop app with PyQt5.

## Features to Implement

- User authentication (signup/login)
- Add income/expense transactions
- View current balance
- View transaction history
- Local data persistence (JSON instead of text files)
- JS animations for smooth UI interactions

## Project Structure

- `src/`: Python backend logic
- `ui/`: HTML/JS/CSS frontend
- `data/`: JSON data storage

## Tasks

### 1. Set Up Project Structure

- [x] Create `Budget-Tracker-GUI` directory
- [x] Create subdirectories: `src/`, `ui/`, `data/`
- [ ] Create `requirements.txt` with dependencies (Flask for web GUI, later PyQt5 for desktop)

### 2. Convert Core Logic to Python

- [ ] Create `src/transaction.py`: Classes for Date, Transaction, Income, Expense
- [ ] Create `src/user.py`: User class with auth, transaction management, JSON persistence

### 3. Create Web GUI with Flask

- [ ] Create `src/app.py`: Flask app to serve HTML pages and handle API endpoints
- [ ] Create `ui/login.html`: Signup/login page with JS animations
- [ ] Create `ui/dashboard.html`: Main dashboard with forms, balance display, history table, JS animations
- [ ] Create `ui/styles.css`: Modern styling
- [ ] Create `ui/animations.js`: Animation functions (fade, slide, counter animations)

### 4. Integrate Features

- [ ] Authentication: Flask routes for signup/login, session management
- [ ] Add Transactions: API endpoints to add income/expense, update balance
- [ ] View Data: Endpoints to fetch balance and history, display with animations
- [ ] Persistence: Save/load user data as JSON files

### 5. Testing and Refinement

- [ ] Test all features: signup, login, add transactions, view data
- [ ] Ensure animations work smoothly
- [ ] Verify data persistence across sessions

### 6. Later: Desktop Integration

- [ ] Integrate with PyQt5 and QWebEngineView for desktop app
- [ ] Replace Flask with PyQt5 backend communication

## Notes

- Start with web GUI using Flask to serve HTML/JS.
- Use JS for animations (e.g., fade-in forms, animate balance changes).
- Ensure no impact on original C++ files.
- Data stored in `data/{username}.json` with structure: {"password": "hash", "balance": float, "transactions": [{"type": "income/expense", "amount": float, "category": str, "place": str, "date": "YYYY-MM-DD"}, ...]}
