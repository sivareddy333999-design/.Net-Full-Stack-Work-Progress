using System;

namespace VehicleRentalSystem
{
    public class Truck : Vehicle
    {
        public const decimal LOADING_CHARGE = 1000m;

        // Truck-specific properties
        public double LoadingCapacity { get; set; }
        public int NumberOfWheels { get; set; }
        public double MaximumLoad { get; set; }

        public Truck(int vehicleId, string vehicleName, decimal rentalPricePerDay,
                     double loadingCapacity, int numberOfWheels, double maximumLoad)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            this.LoadingCapacity = loadingCapacity;
            this.NumberOfWheels = numberOfWheels;
            this.MaximumLoad = maximumLoad;
        }

        public override string GetVehicleType()
        {
            return "Truck";
        }

        public override string GetExtraChargeLabel()
        {
            return "Loading Charge";
        }

        public override decimal GetExtraCharge()
        {
            return LOADING_CHARGE;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + LOADING_CHARGE;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();
            Console.WriteLine($"Loading Capacity    : {this.LoadingCapacity} tons");
            Console.WriteLine($"Number of Wheels    : {this.NumberOfWheels}");
            Console.WriteLine($"Maximum Load        : {this.MaximumLoad} kg");
        }

        public void ShowTruckLoadInfo()
        {
            Console.WriteLine($"Truck Load Info -> {VehicleName}: {LoadingCapacity} tons, {NumberOfWheels} wheels, Max Load: {MaximumLoad} kg");
        }
    }
}
