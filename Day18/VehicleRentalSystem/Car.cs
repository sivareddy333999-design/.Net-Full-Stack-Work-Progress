using System;

namespace VehicleRentalSystem
{
    public class Car : Vehicle
    {
        public const decimal INSURANCE_CHARGE = 500m;

        // Car-specific properties
        public int NumberOfSeats { get; set; }
        public string FuelType { get; set; }
        public bool IsACAvailable { get; set; }

        public Car(int vehicleId, string vehicleName, decimal rentalPricePerDay,
                   int numberOfSeats, string fuelType, bool isACAvailable)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            this.NumberOfSeats = numberOfSeats;
            this.FuelType = fuelType;
            this.IsACAvailable = isACAvailable;
        }

        public override string GetVehicleType()
        {
            return "Car";
        }

        public override string GetExtraChargeLabel()
        {
            return "Insurance Charge";
        }

        public override decimal GetExtraCharge()
        {
            return INSURANCE_CHARGE;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + INSURANCE_CHARGE;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();
            Console.WriteLine($"Number of Seats     : {this.NumberOfSeats}");
            Console.WriteLine($"Fuel Type           : {this.FuelType}");
            Console.WriteLine($"AC Available        : {(this.IsACAvailable ? "Yes" : "No")}");
        }

        public void ShowCarFeatures()
        {
            Console.WriteLine($"Car Features -> {VehicleName}: {NumberOfSeats} seats, {FuelType}, AC: {(IsACAvailable ? "Yes" : "No")}");
        }
    }
}
