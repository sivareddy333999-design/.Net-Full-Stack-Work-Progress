using System;

namespace VehicleRentalSystem
{
    public class Bike : Vehicle
    {
        public const decimal HELMET_CHARGE = 100m;

        // Bike-specific properties
        public int EngineCapacity { get; set; }
        public bool HelmetAvailable { get; set; }
        public double Mileage { get; set; }

        public Bike(int vehicleId, string vehicleName, decimal rentalPricePerDay,
                    int engineCapacity, bool helmetAvailable, double mileage)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            this.EngineCapacity = engineCapacity;
            this.HelmetAvailable = helmetAvailable;
            this.Mileage = mileage;
        }

        public override string GetVehicleType()
        {
            return "Bike";
        }

        public override string GetExtraChargeLabel()
        {
            return "Helmet Charge";
        }

        public override decimal GetExtraCharge()
        {
            return HELMET_CHARGE;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + HELMET_CHARGE;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();
            Console.WriteLine($"Engine Capacity     : {this.EngineCapacity} cc");
            Console.WriteLine($"Helmet Available    : {(this.HelmetAvailable ? "Yes" : "No")}");
            Console.WriteLine($"Mileage             : {this.Mileage} km/l");
        }

        public void ShowBikeSpecs()
        {
            Console.WriteLine($"Bike Specs -> {VehicleName}: {EngineCapacity} cc, Mileage: {Mileage} km/l, Helmet: {(HelmetAvailable ? "Yes" : "No")}");
        }
    }
}
