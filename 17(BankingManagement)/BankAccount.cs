using System;
using System.Collections.Generic;

namespace BankingManagement
{
    public class BankAccount
    {
        // Instance variables (separate copy for each object)
        public long accountNumber;
        public string accountHolderName;
        public decimal balance;
        public string accountType;
        public int age;
        public char gender;
        public bool isActive;

        // Static variables (shared across all objects)
        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        // Constant and Readonly fields
        public const decimal MINIMUM_BALANCE = 500m;
        public const decimal MAXIMUM_WITHDRAWAL = 25000m;
        public readonly DateTime accountCreatedDate;

        // Transaction history list for this account
        private List<Transaction> transactions = new List<Transaction>();

        public BankAccount()
        {
            accountCreatedDate = DateTime.Now;
            accountHolderName = "";
            accountType = "";
            isActive = false;
        }

        // 1. Instance Method: CreateAccount()
        public void CreateAccount()
        {
            Console.WriteLine("\n--- Enter New Account Details ---");

            // Account Number with validation
            while (true)
            {
                Console.Write("Enter 10-digit Account Number: ");
                if (long.TryParse(Console.ReadLine(), out long accNum) && ValidateAccountNumber(accNum))
                {
                    accountNumber = accNum;
                    break;
                }
                Console.WriteLine("Invalid account number. Please enter a valid 10-digit number.");
            }

            Console.Write("Enter Account Holder Name: ");
            accountHolderName = Console.ReadLine() ?? "Unknown";

            while (true)
            {
                Console.Write("Enter Age: ");
                if (int.TryParse(Console.ReadLine(), out int inputAge) && inputAge >= 18)
                {
                    age = inputAge;
                    break;
                }
                Console.WriteLine("Invalid age. Account holder must be at least 18 years old.");
            }

            // Using Console.Read() to read a character and display its integer (ASCII) value
            Console.Write("Enter Gender (M/F/O): ");
            int genderAscii = Console.Read();
            Console.ReadLine(); // Clear remaining newline from input buffer
            gender = char.ToUpper((char)genderAscii);
            Console.WriteLine($"Recorded Gender: {gender} (Character Integer Value: {genderAscii})");

            // switch statement to select Account Type
            Console.WriteLine("Select Account Type:");
            Console.WriteLine("1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.WriteLine("3. Salary Account");
            Console.Write("Enter choice (1-3): ");
            int.TryParse(Console.ReadLine(), out int typeChoice);

            switch (typeChoice)
            {
                case 1:
                    accountType = "Savings";
                    break;
                case 2:
                    accountType = "Current";
                    break;
                case 3:
                    accountType = "Salary";
                    break;
                default:
                    Console.WriteLine("Invalid choice. Defaulting to Savings Account.");
                    accountType = "Savings";
                    break;
            }

            while (true)
            {
                Console.Write($"Enter Initial Deposit (Min Rs. {MINIMUM_BALANCE}): ");
                if (decimal.TryParse(Console.ReadLine(), out decimal initialDeposit) && initialDeposit >= MINIMUM_BALANCE)
                {
                    balance = initialDeposit;
                    break;
                }
                Console.WriteLine($"Initial deposit must be at least Rs. {MINIMUM_BALANCE}.");
            }

            isActive = true;
            totalAccounts++;

            Console.WriteLine("\nAccount created successfully!");
            DisplayAccountDetails();
        }

        // 2. Instance Method: Deposit(amount) using if and if-else
        public void Deposit(decimal amount)
        {
            // if statement: Check if account is active
            if (!isActive)
            {
                Console.WriteLine("Warning: This account is inactive. Transaction cannot be processed.");
                return;
            }

            // if-else statement: Check if deposit amount > 0
            if (amount > 0)
            {
                decimal previousBalance = balance;

                // Demonstrating ref parameter
                UpdateBalance(ref balance, amount);

                totalTransactions++;
                transactions.Add(new Transaction(totalTransactions, "Deposit", amount, balance));

                Console.WriteLine("\n====================================");
                Console.WriteLine("        TRANSACTION DETAILS");
                Console.WriteLine("====================================");
                Console.WriteLine($"Transaction Type : Deposit");
                Console.WriteLine($"Deposit Amount   : Rs. {amount}");
                Console.WriteLine($"Previous Balance : Rs. {previousBalance}");
                Console.WriteLine($"Updated Balance  : Rs. {balance}");
                Console.WriteLine("\nTransaction Completed Successfully!");
            }
            else
            {
                Console.WriteLine("Error: Deposit amount must be greater than zero.");
            }
        }

        // 3. Instance Method: Withdraw(amount) using Nested if-else
        public void Withdraw(decimal amount)
        {
            if (isActive)
            {
                if (amount > 0)
                {
                    if (amount <= MAXIMUM_WITHDRAWAL)
                    {
                        if (amount <= balance)
                        {
                            if ((balance - amount) >= MINIMUM_BALANCE)
                            {
                                decimal previousBalance = balance;
                                UpdateBalance(ref balance, -amount);

                                totalTransactions++;
                                transactions.Add(new Transaction(totalTransactions, "Withdrawal", amount, balance));

                                Console.WriteLine("\n====================================");
                                Console.WriteLine("        TRANSACTION DETAILS");
                                Console.WriteLine("====================================");
                                Console.WriteLine($"Transaction Type  : Withdrawal");
                                Console.WriteLine($"Withdrawal Amount : Rs. {amount}");
                                Console.WriteLine($"Previous Balance  : Rs. {previousBalance}");
                                Console.WriteLine($"Updated Balance   : Rs. {balance}");
                                Console.WriteLine("\nTransaction Completed Successfully!");
                            }
                            else
                            {
                                Console.WriteLine($"Error: Minimum balance of Rs. {MINIMUM_BALANCE} must be maintained.");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Error: Insufficient balance.");
                        }
                    }
                    else
                    {
                        Console.WriteLine($"Error: Withdrawal amount exceeds maximum limit of Rs. {MAXIMUM_WITHDRAWAL}.");
                    }
                }
                else
                {
                    Console.WriteLine("Error: Withdrawal amount must be greater than zero.");
                }
            }
            else
            {
                Console.WriteLine("Warning: This account is inactive. Withdrawal denied.");
            }
        }

        // 4. Instance Method: CheckBalance()
        public decimal CheckBalance()
        {
            return balance;
        }

        // 5. Instance Method: GetCustomerCategory() using else-if ladder
        public string GetCustomerCategory()
        {
            if (balance >= 100000m)
            {
                return "Platinum";
            }
            else if (balance >= 50000m)
            {
                return "Gold";
            }
            else if (balance >= 10000m)
            {
                return "Silver";
            }
            else
            {
                return "Regular";
            }
        }

        // 6. Instance Method: DisplayAccountDetails()
        public void DisplayAccountDetails()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("        BANK ACCOUNT DETAILS");
            Console.WriteLine("====================================");
            Console.WriteLine($"Bank Name      : {bankName}");
            Console.WriteLine($"Account Number : {accountNumber}");
            Console.WriteLine($"Account Holder : {accountHolderName}");
            Console.WriteLine($"Age / Gender   : {age} / {gender}");
            Console.WriteLine($"Account Type   : {accountType} Account");
            Console.WriteLine($"Balance        : Rs. {balance}");
            Console.WriteLine($"Account Status : {(isActive ? "Active" : "Inactive")}");
            Console.WriteLine($"Customer Type  : {GetCustomerCategory()}");
            Console.WriteLine($"Created Date   : {accountCreatedDate:dd-MM-yyyy}");
        }

        // 7. Instance Method: DisplayTransactions() using foreach loop
        public void DisplayTransactions()
        {
            Console.WriteLine($"\n--- Transaction History for {accountHolderName} ({accountNumber}) ---");
            if (transactions.Count == 0)
            {
                Console.WriteLine("No transactions found.");
                return;
            }

            foreach (Transaction t in transactions)
            {
                Console.WriteLine($"ID: {t.TransactionId} | Type: {t.TransactionType,-12} | Amount: Rs. {t.Amount,-10} | Date: {t.TransactionDate:dd-MM-yyyy HH:mm} | Balance: Rs. {t.RemainingBalance}");
            }
        }

        // 8. Instance Method: CalculateInterest() using switch expression & for loop
        public void CalculateInterest()
        {
            // switch expression for interest rate
            decimal interestRate = accountType switch
            {
                "Savings" => 4.0m,
                "Current" => 0.0m,
                "Salary" => 3.5m,
                _ => 0.0m
            };

            // Pass by Value demonstration
            decimal annualInterest = CalculateAnnualInterest(balance, interestRate);
            Console.WriteLine("\n--- Annual Interest (Pass by Value Demo) ---");
            Console.WriteLine($"Balance          : Rs. {balance}");
            Console.WriteLine($"Interest Rate    : {interestRate}%");
            Console.WriteLine($"Interest Amount  : Rs. {annualInterest:F2}");
            Console.WriteLine($"Original Balance : Rs. {balance} (Unchanged)");

            // for loop: 5-year compound interest projection
            Console.WriteLine("\n--- 5-Year Projected Balance (Compound Interest) ---");
            decimal projectedBalance = balance;
            for (int year = 1; year <= 5; year++)
            {
                decimal yearlyInterest = (projectedBalance * interestRate) / 100m;
                projectedBalance += yearlyInterest;
                Console.WriteLine($"Year {year}: Rs. {projectedBalance:F2}");
            }
        }

        // 9. Fund Transfer Method
        public void TransferAmount(BankAccount receiver, decimal amount)
        {
            if (!this.isActive || receiver == null || !receiver.isActive)
            {
                Console.WriteLine("Error: Both sender and receiver accounts must be active.");
                return;
            }

            if (this.accountNumber == receiver.accountNumber)
            {
                Console.WriteLine("Error: Cannot transfer to the same account.");
                return;
            }

            if (amount <= 0)
            {
                Console.WriteLine("Error: Transfer amount must be greater than zero.");
                return;
            }

            if ((this.balance - amount) < MINIMUM_BALANCE)
            {
                Console.WriteLine($"Error: Insufficient funds. Minimum balance of Rs. {MINIMUM_BALANCE} must be maintained.");
                return;
            }

            // Deduct from sender and add to receiver
            this.balance -= amount;
            receiver.balance += amount;

            totalTransactions++;
            this.transactions.Add(new Transaction(totalTransactions, "Transfer Out", amount, this.balance));

            totalTransactions++;
            receiver.transactions.Add(new Transaction(totalTransactions, "Transfer In", amount, receiver.balance));

            Console.WriteLine("\nFund Transfer Completed Successfully!");
            Console.WriteLine($"Transferred Rs. {amount} from {this.accountHolderName} to {receiver.accountHolderName}.");
            Console.WriteLine($"Sender Updated Balance: Rs. {this.balance}");
        }

        // --- Method Parameter Demonstrations ---

        // Pass by Value
        public decimal CalculateAnnualInterest(decimal bal, decimal rate)
        {
            decimal interest = (bal * rate) / 100m;
            bal += interest; // Modifying local copy does not affect original balance
            return interest;
        }

        // ref Parameter
        public void UpdateBalance(ref decimal currentBalance, decimal transactionAmount)
        {
            currentBalance += transactionAmount;
        }

        // out Parameter
        public static void CalculateLoanDetails(
            decimal loanAmount,
            decimal annualRate,
            int years,
            out decimal totalInterest,
            out decimal totalRepayment,
            out decimal monthlyInstallment)
        {
            totalInterest = (loanAmount * annualRate * years) / 100m;
            totalRepayment = loanAmount + totalInterest;
            monthlyInstallment = totalRepayment / (years * 12);
        }

        // --- Static Methods ---

        public static void DisplayBankName()
        {
            Console.WriteLine($"Welcome to {bankName}");
        }

        public static void DisplayBankStatistics()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("          BANK STATISTICS");
            Console.WriteLine("====================================");
            Console.WriteLine($"Bank Name          : {bankName}");
            Console.WriteLine($"Total Accounts     : {totalAccounts}");
            Console.WriteLine($"Total Transactions : {totalTransactions}");
        }

        public static bool ValidateAccountNumber(long number)
        {
            return number >= 1000000000L && number <= 9999999999L;
        }

        public static void DisplayMenu()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("     BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");
            Console.WriteLine("1. Create Bank Account");
            Console.WriteLine("2. Deposit Amount");
            Console.WriteLine("3. Withdraw Amount");
            Console.WriteLine("4. Check Balance");
            Console.WriteLine("5. Display Account Details");
            Console.WriteLine("6. Display Transaction History");
            Console.WriteLine("7. Calculate Interest");
            Console.WriteLine("8. Transfer Amount");
            Console.WriteLine("9. Display Bank Statistics");
            Console.WriteLine("10. Exit");
            Console.Write("Enter your choice: ");
        }
    }
}
