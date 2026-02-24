import os
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory, session

from transaction import Expense, Income
from user import User

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIST_DIR = BASE_DIR / "frontend" / "dist"

app = Flask(__name__, static_folder=None)
app.secret_key = os.getenv("FLASK_SECRET_KEY", "change-me-in-production")
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"


def _payload():
    return request.get_json(silent=True) or request.form


def _current_user():
    username = session.get("username")
    if not username:
        return None

    user = User()
    user.username = username
    if user.load_data():
        return user
    return None


def _auth_required():
    user = _current_user()
    if user is None:
        return None, (jsonify({"success": False, "message": "Unauthorized"}), 401)
    return user, None


@app.post("/api/signup")
def signup():
    data = _payload()
    username = str(data.get("username", "")).strip()
    password = str(data.get("password", ""))

    user = User()
    if user.signup(username, password):
        session["username"] = username
        return jsonify({"success": True, "username": username})

    return (
        jsonify(
            {
                "success": False,
                "message": "Signup failed. Username may already exist or input is invalid.",
            }
        ),
        400,
    )


@app.post("/api/login")
def login():
    data = _payload()
    username = str(data.get("username", "")).strip()
    password = str(data.get("password", ""))

    user = User()
    if user.login(username, password):
        session["username"] = username
        return jsonify({"success": True, "username": username})

    return jsonify({"success": False, "message": "Invalid credentials"}), 401


@app.post("/api/logout")
def logout():
    session.pop("username", None)
    return jsonify({"success": True})


@app.get("/api/session")
def session_status():
    username = session.get("username")
    return jsonify({"loggedIn": bool(username), "username": username})


def _add_transaction_from_payload(data):
    user, err = _auth_required()
    if err:
        return err

    tx_type = str(data.get("type", "")).lower()
    amount = data.get("amount")
    category = str(data.get("category", "")).strip()
    place = str(data.get("place", "")).strip()
    tx_date = str(data.get("date", "")).strip()

    try:
        amount_value = float(amount)
    except (TypeError, ValueError):
        return jsonify({"success": False, "message": "Amount must be a valid number."}), 400

    if amount_value <= 0:
        return jsonify({"success": False, "message": "Amount must be greater than zero."}), 400

    if not category or not place or not tx_date:
        return jsonify({"success": False, "message": "Category, place, and date are required."}), 400

    if tx_type == "income":
        tx = Income()
        tx.amount = amount_value
        tx.category = category
        tx.place = place
        tx.date = tx_date
        user.add_income(tx)
    elif tx_type == "expense":
        tx = Expense()
        tx.amount = amount_value
        tx.category = category
        tx.place = place
        tx.date = tx_date
        user.add_expense(tx)
    else:
        return jsonify({"success": False, "message": "Type must be 'income' or 'expense'."}), 400

    return jsonify({"success": True, "balance": user.view_balance()})


@app.post("/api/transactions")
def add_transaction():
    return _add_transaction_from_payload(_payload())


@app.get("/api/balance")
def get_balance():
    user = _current_user()
    if user is None:
        return jsonify({"balance": 0.0})
    return jsonify({"balance": user.view_balance()})


@app.get("/api/history")
def get_history():
    user = _current_user()
    if user is None:
        return jsonify({"history": []})
    return jsonify({"history": user.view_history()})


# Legacy endpoints retained for compatibility with the original static UI.
@app.post("/signup")
def legacy_signup():
    return signup()


@app.post("/login")
def legacy_login():
    return login()


@app.post("/add_income")
def legacy_income():
    data = request.form.to_dict()
    data["type"] = "income"
    return _add_transaction_from_payload(data)


@app.post("/add_expense")
def legacy_expense():
    data = request.form.to_dict()
    data["type"] = "expense"
    return _add_transaction_from_payload(data)


@app.get("/get_balance")
def legacy_balance():
    return get_balance()


@app.get("/get_history")
def legacy_history():
    return get_history()


@app.get("/logout")
def legacy_logout():
    session.pop("username", None)
    return jsonify({"success": True})


@app.get("/")
@app.get("/<path:path>")
def serve_frontend(path=""):
    if str(path).startswith("api/"):
        return jsonify({"success": False, "message": "Not Found"}), 404

    if not FRONTEND_DIST_DIR.exists():
        return (
            jsonify(
                {
                    "success": False,
                    "message": "Frontend build not found. Run: cd frontend && npm install && npm run build",
                }
            ),
            500,
        )

    target = FRONTEND_DIST_DIR / path
    if path and target.exists() and target.is_file():
        return send_from_directory(FRONTEND_DIST_DIR, path)

    return send_from_directory(FRONTEND_DIST_DIR, "index.html")


if __name__ == "__main__":
    app.run(debug=True)
