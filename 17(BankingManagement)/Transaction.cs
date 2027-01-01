using System;

namespace BankingManagement
{
    public class Transaction
    {
        public int TransactionId { get; set; }
        public string TransactionType { get; set; }
        public decimal Amount { get; set; }
        public DateTime TransactionDate { get; set; }
        public decimal RemainingBalance { get; set; }

        public Transaction(int id, string type, decimal amount, decimal remainingBalance)
        {
            TransactionId = id;
            TransactionType = type;
            Amount = amount;
            TransactionDate = DateTime.Now;
            RemainingBalance = remainingBalance;
        }
    }
}
