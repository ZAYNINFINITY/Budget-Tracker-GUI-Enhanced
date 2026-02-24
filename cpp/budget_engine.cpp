#include "budget_engine.hpp"

#include <algorithm>

bool BudgetEngine::Signup(const std::string& username, const std::string& password_hash) {
  if (username.empty() || password_hash.empty()) {
    return false;
  }
  username_ = username;
  password_hash_ = password_hash;
  balance_ = 0.0;
  history_.clear();
  return true;
}

bool BudgetEngine::Login(const std::string& username, const std::string& password_hash) const {
  return username == username_ && password_hash == password_hash_;
}

void BudgetEngine::AddIncome(double amount, const std::string& category, const std::string& place, const std::string& date) {
  balance_ += amount;
  history_.push_back({"income", amount, category, place, date});
}

void BudgetEngine::AddExpense(double amount, const std::string& category, const std::string& place, const std::string& date) {
  balance_ -= amount;
  history_.push_back({"expense", amount, category, place, date});
}

double BudgetEngine::Balance() const {
  return balance_;
}

std::vector<Transaction> BudgetEngine::History() const {
  std::vector<Transaction> sorted = history_;
  std::sort(
      sorted.begin(),
      sorted.end(),
      [](const Transaction& left, const Transaction& right) { return left.date > right.date; });
  return sorted;
}
