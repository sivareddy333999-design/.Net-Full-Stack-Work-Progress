using System;
using System.Collections.Generic;

namespace BankingManagement
{
    class Program
    {
        static List<BankAccount> accounts = new List<BankAccount>();

        static void Main(string[] args)
        {
            Console.Clear();
            BankAccount.DisplayBankName();

            // while loop & break: PIN Verification (Max 3 attempts)
            if (!VerifyPin())
            {
                Console.WriteLine("Account Temporarily Locked.");
                Console.WriteLine("Press any key to exit...");
                Console.ReadKey();
                return;
            }

            int choice = 0;

            // do-while loop: Display menu at least once until Exit
            do
            {
                BankAccount.DisplayMenu();

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Invalid input! Please enter a number between 1 and 10.");
                    PauseAndClear();
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        BankAccount newAccount = new BankAccount();
                        newAccount.CreateAccount();
                        accounts.Add(newAccount);
                        break;

                    case 2:
                        HandleDeposit();
                        break;

                    case 3:
                        BankAccount? withdrawAcc = FindAccount();
                        if (withdrawAcc != null)
                        {
                            Console.Write("Enter Withdrawal Amount: ");
                            if (decimal.TryParse(Console.ReadLine(), out decimal withdrawAmt))
                            {
                                withdrawAcc.Withdraw(withdrawAmt);
                            }
                            else
                            {
                                Console.WriteLine("Invalid amount entered.");
                            }
                        }
                        break;

                    case 4:
                        BankAccount? balAcc = FindAccount();
                        if (balAcc != null)
                        {
                            Console.WriteLine($"\nCurrent Balance for {balAcc.accountHolderName}: Rs. {balAcc.CheckBalance()}");
                        }
                        break;

                    case 5:
                        BankAccount? detailAcc = FindAccount();
                        if (detailAcc != null)
                        {
                            detailAcc.DisplayAccountDetails();
                        }
                        break;

                    case 6:
                        BankAccount? histAcc = FindAccount();
                        if (histAcc != null)
                        {
                            histAcc.DisplayTransactions();
                        }
                        break;

                    case 7:
                        HandleInterestAndLoan();
                        break;

                    case 8:
                        HandleTransfer();
                        break;

                    case 9:
                        BankAccount.DisplayBankStatistics();
                        break;

                    case 10:
                        Console.WriteLine("Thank you for using Banking Management System. Goodbye!");
                        break;

                    default:
                        Console.WriteLine("Invalid menu option! Please select between 1 and 10.");
                        break;
                }

                if (choice == 10)
                {
                    break; // break statement to exit the menu loop
                }

                PauseAndClear();

            } while (choice != 10);

            Console.WriteLine("Press any key to close...");
            Console.ReadKey();
        }

        // while loop with break for PIN authentication
        static bool VerifyPin()
        {
            const int correctPin = 1234; // Sample PIN for practice
            int attempts = 0;
            int maxAttempts = 3;

            Console.WriteLine("(Sample PIN for testing: 1234)");
            while (attempts < maxAttempts)
            {
                Console.Write($"Enter Account PIN (Attempt {attempts + 1}/{maxAttempts}): ");
                if (int.TryParse(Console.ReadLine(), out int enteredPin) && enteredPin == correctPin)
                {
                    Console.WriteLine("PIN Verified Successfully!\n");
                    break; // Stop PIN verification after successful authentication
                }

                attempts++;
                Console.WriteLine("Incorrect PIN.");
            }

            return attempts < maxAttempts;
        }

        // Helper to find an account by account number
        static BankAccount? FindAccount(string prompt = "Enter Account Number: ")
        {
            if (accounts.Count == 0)
            {
                Console.WriteLine("No accounts exist yet. Please create an account first (Option 1).");
                return null;
            }

            Console.Write(prompt);
            if (!long.TryParse(Console.ReadLine(), out long accNum))
            {
                Console.WriteLine("Invalid account number format.");
                return null;
            }

            foreach (BankAccount acc in accounts)
            {
                if (acc.accountNumber == accNum)
                {
                    return acc;
                }
            }

            Console.WriteLine("Account not found.");
            return null;
        }

        // Demonstrates single or multiple deposits using 'continue' to skip invalid amounts
        static void HandleDeposit()
        {
            BankAccount? acc = FindAccount();
            if (acc == null) return;

            Console.Write("How many deposits do you want to make? ");
            if (!int.TryParse(Console.ReadLine(), out int count) || count <= 0)
            {
                Console.WriteLine("Invalid number of deposits.");
                return;
            }

            for (int i = 1; i <= count; i++)
            {
                Console.Write($"Enter Deposit Amount #{i}: ");
                if (!decimal.TryParse(Console.ReadLine(), out decimal amount) || amount <= 0)
                {
                    Console.WriteLine("Invalid amount! Skipping this transaction...");
                    continue; // continue statement skips invalid amounts and processes the rest
                }

                acc.Deposit(amount);
            }
        }

        // Demonstrates Interest Calculation (Pass by Value) and Loan Calculation (out Parameter)
        static void HandleInterestAndLoan()
        {
            BankAccount? acc = FindAccount();
            if (acc != null)
            {
                acc.CalculateInterest();
            }

            Console.Write("\nWould you like to calculate Loan Details as well? (y/n): ");
            string? reply = Console.ReadLine();
            if (reply != null && reply.Trim().ToLower() == "y")
            {
                Console.Write("Enter Loan Amount (Rs.): ");
                decimal.TryParse(Console.ReadLine(), out decimal loanAmt);

                Console.Write("Enter Annual Interest Rate (%): ");
                decimal.TryParse(Console.ReadLine(), out decimal rate);

                Console.Write("Enter Loan Duration (Years): ");
                int.TryParse(Console.ReadLine(), out int years);

                if (loanAmt > 0 && rate > 0 && years > 0)
                {
                    BankAccount.CalculateLoanDetails(
                        loanAmt,
                        rate,
                        years,
                        out decimal totalInterest,
                        out decimal totalRepayment,
                        out decimal monthlyInstallment);

                    Console.WriteLine("\n--- Loan Details (out Parameter Demo) ---");
                    Console.WriteLine($"Loan Amount         : Rs. {loanAmt}");
                    Console.WriteLine($"Interest Rate       : {rate}%");
                    Console.WriteLine($"Duration            : {years} Years");
                    Console.WriteLine($"Total Interest      : Rs. {totalInterest:F2}");
                    Console.WriteLine($"Total Repayment     : Rs. {totalRepayment:F2}");
                    Console.WriteLine($"Monthly Installment : Rs. {monthlyInstallment:F2}");
                }
                else
                {
                    Console.WriteLine("Invalid loan details entered.");
                }
            }
        }

        // Handles Fund Transfer between two BankAccount objects
        static void HandleTransfer()
        {
            if (accounts.Count < 2)
            {
                Console.WriteLine("At least 2 accounts are required to perform a transfer. Please create another account.");
                return;
            }

            BankAccount? sender = FindAccount("Enter Sender Account Number: ");
            if (sender == null) return;

            BankAccount? receiver = FindAccount("Enter Receiver Account Number: ");
            if (receiver == null) return;

            Console.Write("Enter Transfer Amount: ");
            if (decimal.TryParse(Console.ReadLine(), out decimal amount))
            {
                sender.TransferAmount(receiver, amount);
            }
            else
            {
                Console.WriteLine("Invalid transfer amount.");
            }
        }

        static void PauseAndClear()
        {
            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
            Console.Clear();
        }
    }
}
