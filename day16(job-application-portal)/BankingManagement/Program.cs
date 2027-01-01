using System;

class Program
{
    static void Main(string[] args)
    {
        BankAccount account1 = new BankAccount();
        account1.CreateAccount();

        BankAccount account2 = new BankAccount();
        account2.CreateAccount();

        account1.DisplayAccountDetails();
        account2.DisplayAccountDetails();
        Console.WriteLine("\n----- PIN Verification -----");

        if (!account1.VerifyPin())
        {
            return;
        }

        // Deposit operation
        Console.Write("\nEnter Deposit Amount: ");

        if (decimal.TryParse(Console.ReadLine(), out decimal depositAmount))
        {
            account1.Deposit(depositAmount);
        }
        else
        {
            Console.WriteLine("Invalid Input");
        }

        // Withdrawal operation
        Console.Write("\nEnter Withdrawal Amount: ");

        if (decimal.TryParse(Console.ReadLine(), out decimal withdrawAmount))
        {
            account1.Withdraw(withdrawAmount);
        }
        else
        {
            Console.WriteLine("Invalid Input");
        }

        // Check balance
        Console.WriteLine("\n----- Balance Details -----");

        if (account1.isActive)
        {
            decimal currentBalance = account1.CheckBalance();

            Console.WriteLine("Account Holder: " + account1.accountHolderName);
            Console.WriteLine("Current Balance: Rs." + currentBalance);
        }
        else
        {
            Console.WriteLine("Account is Inactive");
        }
        account1.DisplayTransactions();

        account2.DisplayTransactions();
        account1.CalculateInterest();
        // Fund Transfer

        Console.Write("\nEnter Transfer Amount: ");

        if (decimal.TryParse(Console.ReadLine(), out decimal transferAmount))
        {
            account1.TransferAmount(account2, transferAmount);
        }
        else
        {
            Console.WriteLine("Invalid Input");
        }
        account1.DisplayAccountDetails();
        account2.DisplayAccountDetails();

        account1.DisplayTransactions();
        account2.DisplayTransactions();

        Console.WriteLine("\nTotal Accounts: " +
                          BankAccount.totalAccounts);

        Console.WriteLine("Total Transactions: " +
                          BankAccount.totalTransactions);

    }
    Console.WriteLine("\n----- PASS BY VALUE -----");

decimal sampleBalance = 10000;
decimal rate = 4;

decimal interest = BankOperations.CalculateAnnualInterest(
    sampleBalance, rate);

Console.WriteLine("Interest Amount: Rs." + interest);
Console.WriteLine("Original Balance: Rs." + sampleBalance);
    
    
}