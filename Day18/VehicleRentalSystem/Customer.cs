using System;

namespace VehicleRentalSystem
{
    public class Customer
    {
        private string customerPin = "";

        // Auto-Implemented Properties
        public string CustomerName { get; set; }
        public string CustomerEmail { get; set; }
        public string PhoneNumber { get; set; }
        public int Age { get; set; }
        public string City { get; set; }

        // Write-Only Property (no get accessor; never displayed)
        public string CustomerPin
        {
            set
            {
                if (!string.IsNullOrEmpty(value) && value.Length == 4 && int.TryParse(value, out _))
                {
                    customerPin = value;
                    Console.WriteLine("Customer PIN set successfully. (Hidden for security)");
                }
                else
                {
                    Console.WriteLine("Invalid PIN! Customer PIN must contain exactly 4 digits.");
                }
            }
        }

        public Customer(string customerName, string customerEmail, string phoneNumber, int age, string city)
        {
            this.CustomerName = customerName;
            this.CustomerEmail = customerEmail;
            this.PhoneNumber = phoneNumber;
            this.Age = age;
            this.City = city;
        }

        public void DisplayCustomerDetails()
        {
            Console.WriteLine($"Name  : {CustomerName} | Email: {CustomerEmail} | Phone: {PhoneNumber} | Age: {Age} | City: {City}");
        }
    }
}
