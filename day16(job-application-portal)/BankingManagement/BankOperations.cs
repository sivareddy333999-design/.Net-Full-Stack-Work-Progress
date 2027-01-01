using System;

class BankOperations
{
    // Pass by Value
    public static decimal CalculateAnnualInterest(decimal balance, decimal rate)
    {
        decimal interest = (balance * rate) / 100;

        return interest;
    }

    // ref Parameter
    public static void UpdateBalance(ref decimal balance, decimal amount)
    {
        balance = balance + amount;
    }

    // out Parameters
    public static void CalculateLoanDetails(
        decimal loanAmount,
        decimal rate,
        int years,
        out decimal totalInterest,
        out decimal totalRepayment,
        out decimal monthlyInstallment)
    {
        totalInterest = (loanAmount * rate * years) / 100;

        totalRepayment = loanAmount + totalInterest;

        monthlyInstallment = totalRepayment / (years * 12);
    }

    // Static Method
    public static void DisplayBankName()
    {
        Console.WriteLine("Bank Name: " + BankAccount.bankName);
    }

    // Static Method
    public static void DisplayBankStatistics()
    {
        Console.WriteLine("\n----- BANK STATISTICS -----");

        Console.WriteLine("Bank Name: " + BankAccount.bankName);

        Console.WriteLine("Total Accounts: " +
                          BankAccount.totalAccounts);

        Console.WriteLine("Total Transactions: " +
                          BankAccount.totalTransactions);
    }

    // Account Number Validation
    public static bool ValidateAccountNumber(long number)
    {
        return number > 0;
    }
}