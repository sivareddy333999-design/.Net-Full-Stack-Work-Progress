
using System.Collections.Generic;
using System;

class BankAccount
{
    // Instance variables
    public long accountNumber;
    public string accountHolderName = "";
    public decimal balance;
    public string accountType = "";
    public int age;
    public char gender;
    public bool isActive;
    public List<Transaction> transactions = new List<Transaction>();
    public int pin;
public bool isLocked = false;

    // Static variables
    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;

    // Constant variables
    public const decimal MINIMUM_BALANCE = 500;
    public const decimal MAXIMUM_WITHDRAWAL = 25000;

    // Readonly field
    public readonly DateTime accountCreatedDate = DateTime.Now;

    public void CreateAccount()
    {
        
        Console.WriteLine("----- Create Bank Account -----");

        Console.Write("Enter Account Number: ");
        if (!long.TryParse(Console.ReadLine(), out accountNumber)
            || accountNumber <= 0)
        {
            Console.WriteLine("Invalid Account Number");
            return;
        }

        Console.Write("Enter Account Holder Name: ");
        accountHolderName = Console.ReadLine() ?? "";

        if (string.IsNullOrWhiteSpace(accountHolderName))
        {
            Console.WriteLine("Invalid Name");
            return;
        }

        Console.Write("Enter Age: ");
        if (!int.TryParse(Console.ReadLine(), out age) || age <= 0)
        {
            Console.WriteLine("Invalid Age");
            return;
        }

        Console.Write("Enter Gender (M/F): ");
        if (!char.TryParse(Console.ReadLine(), out gender))
        {
            Console.WriteLine("Invalid Gender");
            return;
        }

        Console.WriteLine("1. Savings Account");
        Console.WriteLine("2. Current Account");
        Console.WriteLine("3. Salary Account");

        Console.Write("Select Account Type: ");
        int.TryParse(Console.ReadLine(), out int choice);

        switch (choice)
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
                Console.WriteLine("Invalid Account Type");
                return;
        }
        Console.Write("Create a 4 Digit PIN: ");

if (!int.TryParse(Console.ReadLine(), out pin)
    || pin < 1000 || pin > 9999)
{
    Console.WriteLine("Invalid PIN");
    return;
}

        Console.Write("Enter Initial Balance: ");

        if (decimal.TryParse(Console.ReadLine(), out balance)
            && balance >= MINIMUM_BALANCE)
        {
            isActive = true;
            totalAccounts++;

            Console.WriteLine("Account Created Successfully!");
        }
        else
        {
            Console.WriteLine("Minimum Balance must be Rs.500");
        }
    }
    public string GetCustomerCategory()
    {
        if (balance >= 100000)
        {
            return "Platinum";
        }
        else if (balance >= 50000)
        {
            return "Gold";
        }
        else if (balance >= 10000)
        {
            return "Silver";
        }
        else
        {
            return "Regular";
        }
    }
    public void DisplayAccountDetails()
    {
        if (!isActive)
        {
            Console.WriteLine("Account is Inactive");
            return;
        }

        Console.WriteLine("\n==============================");
        Console.WriteLine("     BANK ACCOUNT DETAILS");
        Console.WriteLine("==============================");

        Console.WriteLine("Bank Name: " + bankName);
        Console.WriteLine("Account Number: " + accountNumber);
        Console.WriteLine("Account Holder: " + accountHolderName);
        Console.WriteLine("Account Type: " + accountType);
        Console.WriteLine("Age: " + age);
        Console.WriteLine("Gender: " + gender);
        Console.WriteLine("Balance: Rs." + balance);
        Console.WriteLine("Account Status: Active");
        Console.WriteLine("Customer Category: " + GetCustomerCategory());
        Console.WriteLine("Created Date: " + accountCreatedDate);
    }
   public void Deposit(decimal amount)
{
    if (!isActive)
    {
        Console.WriteLine("Account is Inactive");
        return;
    }

    if (amount > 0)
    {
        decimal previousBalance = balance;

        balance = balance + amount;

        totalTransactions++;

        AddTransaction("Deposit", amount);

        Console.WriteLine("\n----- Deposit Details -----");
        Console.WriteLine("Deposit Amount: Rs." + amount);
        Console.WriteLine("Previous Balance: Rs." + previousBalance);
        Console.WriteLine("Updated Balance: Rs." + balance);
        Console.WriteLine("Deposit Successful!");
    }
    else
    {
        Console.WriteLine("Invalid Deposit Amount");
    }
}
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
                        if (balance - amount >= MINIMUM_BALANCE)
                        {
                            decimal previousBalance = balance;

                            balance = balance - amount;

                            totalTransactions++;
                            AddTransaction("Withdrawal", amount);   

                            Console.WriteLine("\n----- Withdrawal Details -----");
                            Console.WriteLine("Withdrawal Amount: Rs." + amount);
                            Console.WriteLine("Previous Balance: Rs." + previousBalance);
                            Console.WriteLine("Updated Balance: Rs." + balance);

                            Console.WriteLine("Withdrawal Successful!");
                        }
                        else
                        {
                            Console.WriteLine("Maintain Minimum Balance of Rs.500");
                        }
                    }
                    else
                    {
                        Console.WriteLine("Insufficient Balance");
                    }
                }
                else
                {
                    Console.WriteLine("Maximum Withdrawal Limit is Rs.25000");
                }
            }
            else
            {
                Console.WriteLine("Invalid Withdrawal Amount");
            }
        }
        else
        {
            Console.WriteLine("Account is Inactive");
        }

    }
    public decimal CheckBalance()
    {
        return balance;
    }
    public void AddTransaction(string type, decimal amount)
    {
        Transaction transaction = new Transaction();

        transaction.transactionId = totalTransactions;
        transaction.transactionType = type;
        transaction.amount = amount;
        transaction.transactionDate = DateTime.Now;
        transaction.remainingBalance = balance;

        transactions.Add(transaction);
    }
    public void DisplayTransactions()
    {
        if (!isActive)
        {
            Console.WriteLine("Account is Inactive");
            return;
        }

        Console.WriteLine("\n===== TRANSACTION HISTORY =====");

        Console.WriteLine("Account Number: " + accountNumber);
        Console.WriteLine("Account Holder: " + accountHolderName);

        if (transactions.Count == 0)
        {
            Console.WriteLine("No Transactions Found");
            return;
        }

        foreach (Transaction transaction in transactions)
        {
            Console.WriteLine("-----------------------------");

            Console.WriteLine("Transaction ID: " +
                              transaction.transactionId);

            Console.WriteLine("Transaction Type: " +
                              transaction.transactionType);

            Console.WriteLine("Amount: Rs." +
                              transaction.amount);

            Console.WriteLine("Date and Time: " +
                              transaction.transactionDate);

            Console.WriteLine("Remaining Balance: Rs." +
                              transaction.remainingBalance);
        }
    }
    public decimal CalculateAnnualInterest(decimal amount, decimal rate)
    {
        decimal interest = (amount * rate) / 100;

        return interest;
    }
    public void CalculateInterest()
    {
        if (!isActive)
        {
            Console.WriteLine("Account is Inactive");
            return;
        }

        decimal rate = accountType switch
        {
            "Savings" => 4m,
            "Current" => 0m,
            "Salary" => 3.5m,
            _ => 0m
        };

        decimal interest = CalculateAnnualInterest(balance, rate);

        Console.WriteLine("\n----- Interest Details -----");

        Console.WriteLine("Account Type: " + accountType);
        Console.WriteLine("Interest Rate: " + rate + "%");
        Console.WriteLine("Annual Interest: Rs." + interest);
        Console.WriteLine("Original Balance: Rs." + balance);

        decimal futureBalance = balance;

        Console.WriteLine("\n----- 5 Years Balance Projection -----");

        for (int year = 1; year <= 5; year++)
        {
            futureBalance = futureBalance +
                            CalculateAnnualInterest(futureBalance, rate);

            Console.WriteLine("Year " + year + ": Rs." +
                              futureBalance.ToString("F2"));
        }
    }
    public void TransferAmount(BankAccount receiver, decimal amount)
    {
        if (!isActive || !receiver.isActive)
        {
            Console.WriteLine("Account is Inactive");
            return;
        }

        if (accountNumber == receiver.accountNumber)
        {
            Console.WriteLine("Cannot Transfer to Same Account");
            return;
        }

        if (amount <= 0)
        {
            Console.WriteLine("Invalid Transfer Amount");
            return;
        }

        if (amount > balance)
        {
            Console.WriteLine("Insufficient Balance");
            return;
        }

        if (balance - amount < MINIMUM_BALANCE)
        {
            Console.WriteLine("Maintain Minimum Balance of Rs.500");
            return;
        }

        balance = balance - amount;

        receiver.balance = receiver.balance + amount;

        totalTransactions++;

        AddTransaction("Transfer Sent", amount);

        receiver.AddTransaction("Transfer Received", amount);

        Console.WriteLine("\n----- Transfer Details -----");

        Console.WriteLine("Sender: " + accountHolderName);
        Console.WriteLine("Receiver: " + receiver.accountHolderName);
        Console.WriteLine("Transfer Amount: Rs." + amount);
        Console.WriteLine("Sender Balance: Rs." + balance);
        Console.WriteLine("Receiver Balance: Rs." + receiver.balance);

        Console.WriteLine("Transfer Successful!");
    }
public bool VerifyPin()
{
    if (!isActive || isLocked)
    {
        Console.WriteLine("Account is Inactive or Locked");
        return false;
    }

    int attempts = 0;
    bool isVerified = false;

    while (attempts < 3)
    {
        Console.Write("Enter Your PIN: ");

        if (int.TryParse(Console.ReadLine(), out int enteredPin)
            && enteredPin == pin)
        {
            Console.WriteLine("PIN Verified Successfully!");

            isVerified = true;

            break;
        }
        else
        {
            attempts++;

            Console.WriteLine("Incorrect PIN");

            Console.WriteLine("Remaining Attempts: " +
                              (3 - attempts));
        }
    }

    if (!isVerified)
    {
        isLocked = true;

        Console.WriteLine("Account Temporarily Locked");
    }

    return isVerified;
}
}