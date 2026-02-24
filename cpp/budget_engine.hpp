#pragma once

#include <string>
#include <vector>

struct Transaction {
  std::string type;
  double amount;
  std::string category;
  std::string place;
  std::string date;
};

class BudgetEngine {
 public:
  bool Signup(const std::string& username, const std::string& password_hash);
  bool Login(const std::string& username, const std::string& password_hash) const;
  void AddIncome(double amount, const std::string& category, const std::string& place, const std::string& date);
  void AddExpense(double amount, const std::string& category, const std::string& place, const std::string& date);
  double Balance() const;
  std::vector<Transaction> History() const;

 private:
  std::string username_;
  std::string password_hash_;
  double balance_ = 0.0;
  std::vector<Transaction> history_;
};
