import json
from pathlib import Path
from werkzeug.security import check_password_hash, generate_password_hash
from transaction import Income, Expense

class User:
    def __init__(self):
        self.username = ""
        self.password_hash = ""
        self.balance = 0.0
        self.incomes = []
        self.expenses = []

    def _get_data_file(self):
        base_dir = Path(__file__).resolve().parent.parent
        data_dir = base_dir / "data"
        data_dir.mkdir(parents=True, exist_ok=True)
        return data_dir / f"{self.username}.json"

    def signup(self, username, password):
        if not username or not password:
            return False

        self.username = username.strip()
        if self._get_data_file().exists():
            return False

        self.password_hash = generate_password_hash(password)
        self.balance = 0.0
        self.incomes = []
        self.expenses = []
        self.save_data()
        return True

    def login(self, username, password):
        self.username = username.strip()
        if self.load_data():
            return check_password_hash(self.password_hash, password)
        return False

    def add_income(self, income):
        self.incomes.append(income)
        self.balance += income.amount
        self.save_data()

    def add_expense(self, expense):
        self.expenses.append(expense)
        self.balance -= expense.amount
        self.save_data()

    def view_balance(self):
        return self.balance

    def view_history(self):
        history = []
        for inc in self.incomes:
            history.append({"type": "income", **inc.to_dict()})
        for exp in self.expenses:
            history.append({"type": "expense", **exp.to_dict()})

        # ISO dates sort lexicographically, latest first.
        return sorted(history, key=lambda x: x.get("date", ""), reverse=True)

    def save_data(self):
        data = {
            "password": self.password_hash,
            "balance": self.balance,
            "incomes": [inc.to_dict() for inc in self.incomes],
            "expenses": [exp.to_dict() for exp in self.expenses]
        }
        with open(self._get_data_file(), "w", encoding="utf-8") as f:
            json.dump(data, f)

    def load_data(self):
        try:
            with open(self._get_data_file(), "r", encoding="utf-8") as f:
                data = json.load(f)
            self.password_hash = data["password"]
            self.balance = float(data.get("balance", 0.0))
            self.incomes = []
            for inc_data in data.get("incomes", []):
                inc = Income()
                inc.from_dict(inc_data)
                self.incomes.append(inc)
            self.expenses = []
            for exp_data in data.get("expenses", []):
                exp = Expense()
                exp.from_dict(exp_data)
                self.expenses.append(exp)
            return True
        except FileNotFoundError:
            return False
