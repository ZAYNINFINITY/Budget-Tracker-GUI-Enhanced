from datetime import date


class Date:
    def __init__(self, day=1, month=1, year=2000):
        self.day = day
        self.month = month
        self.year = year

    def to_iso(self):
        return f"{self.year:04d}-{self.month:02d}-{self.day:02d}"

    @classmethod
    def from_iso(cls, date_text):
        parsed = date.fromisoformat(date_text)
        return cls(day=parsed.day, month=parsed.month, year=parsed.year)

    def to_dict(self):
        return {"day": self.day, "month": self.month, "year": self.year}

    def from_dict(self, data):
        self.day = data["day"]
        self.month = data["month"]
        self.year = data["year"]


class Transaction:
    def __init__(self):
        self.amount = 0.0
        self.category = ""
        self.place = ""
        self.date = date.today().isoformat()

    def to_dict(self):
        return {
            "amount": self.amount,
            "category": self.category,
            "place": self.place,
            "date": self.date,
        }

    def from_dict(self, data):
        self.amount = float(data["amount"])
        self.category = data["category"]
        self.place = data["place"]

        # Backward compatibility with previously saved {"day","month","year"} objects.
        raw_date = data.get("date", date.today().isoformat())
        if isinstance(raw_date, dict):
            parsed = Date()
            parsed.from_dict(raw_date)
            self.date = parsed.to_iso()
        else:
            self.date = str(raw_date)


class Income(Transaction):
    def __init__(self):
        super().__init__()


class Expense(Transaction):
    def __init__(self):
        super().__init__()
