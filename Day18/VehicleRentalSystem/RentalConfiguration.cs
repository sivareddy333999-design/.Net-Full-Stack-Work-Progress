using System;

namespace VehicleRentalSystem
{
    public class RentalConfiguration
    {
        private static RentalConfiguration? instance;

        public string CurrencySymbol { get; private set; }
        public string SupportEmail { get; private set; }
        public decimal GstRate { get; private set; }
        public int MaxRentalDays { get; private set; }

        // Private Constructor prevents direct creation from outside the class
        private RentalConfiguration()
        {
            CurrencySymbol = "Rs.";
            SupportEmail = "support@primedrive.in";
            GstRate = Vehicle.GST_RATE;
            MaxRentalDays = Vehicle.MAX_RENTAL_DAYS;
            Console.WriteLine("[Private Constructor] RentalConfiguration object created internally.");
        }

        // Static method to create and return an object
        public static RentalConfiguration GetInstance()
        {
            if (instance == null)
            {
                instance = new RentalConfiguration();
            }
            return instance;
        }

        public void DisplayConfig()
        {
            Console.WriteLine($"Config -> Currency: {CurrencySymbol}, GST: {GstRate}%, Max Days: {MaxRentalDays}, Support: {SupportEmail}");
        }
    }
}
