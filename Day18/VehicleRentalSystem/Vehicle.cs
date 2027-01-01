using System;

namespace VehicleRentalSystem
{
    public class Vehicle
    {
        // Instance fields
        private int vehicleId;
        private decimal rentalPricePerDay;
        private bool isAvailable;

        // Static fields (shared across all Vehicle objects)
        public static string companyName;
        public static int totalVehicles;
        public static int totalBookings;
        public static decimal totalRevenue;

        // Constant fields
        public const decimal GST_RATE = 18m;
        public const int MAX_RENTAL_DAYS = 30;

        // Readonly field (initialized in constructor)
        public readonly DateTime registrationDate;

        // Read-Only Property
        public int VehicleId
        {
            get { return vehicleId; }
        }

        // Auto-Implemented Properties
        public string VehicleName { get; set; }
        public string VehicleColor { get; set; }

        // Init-Only Property
        public string RegistrationNumber { get; init; } = "UNASSIGNED";

        // Read-Write Property with validation
        public decimal RentalPricePerDay
        {
            get { return rentalPricePerDay; }
            set
            {
                if (value <= 0)
                {
                    Console.WriteLine("Invalid rental price! Price must be greater than zero.");
                }
                else
                {
                    rentalPricePerDay = value;
                }
            }
        }

        public bool IsAvailable
        {
            get { return isAvailable; }
        }

        // Static Constructor (runs once when Vehicle class is first accessed)
        static Vehicle()
        {
            companyName = "PrimeDrive Vehicle Rentals";
            totalVehicles = 0;
            totalBookings = 0;
            totalRevenue = 0m;
        }

        // 1. Parameterless Constructor (chained to 3-parameter constructor)
        public Vehicle() : this(0, "Default Vehicle", 500m)
        {
        }

        // 2. Two-Parameter Constructor (chained to 3-parameter constructor)
        public Vehicle(int vehicleId, string vehicleName) : this(vehicleId, vehicleName, 500m)
        {
        }

        // 3. Three-Parameter Constructor (core initialization)
        public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
        {
            this.vehicleId = vehicleId;
            this.VehicleName = vehicleName;
            this.VehicleColor = "White";
            this.isAvailable = true;
            this.registrationDate = DateTime.Now;

            if (rentalPricePerDay <= 0)
            {
                this.rentalPricePerDay = 500m;
            }
            else
            {
                this.rentalPricePerDay = rentalPricePerDay;
            }

            totalVehicles++;
        }

        // 4. Copy Constructor (copies configuration and assigns a new unique ID)
        public Vehicle(Vehicle existingVehicle)
            : this(existingVehicle.vehicleId + 500 + totalVehicles, existingVehicle.VehicleName, existingVehicle.rentalPricePerDay)
        {
            this.VehicleColor = existingVehicle.VehicleColor;
            this.RegistrationNumber = existingVehicle.RegistrationNumber + "-COPY";
        }

        // Static Methods
        public static void DisplayCompanyDetails()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("           COMPANY DETAILS");
            Console.WriteLine("========================================");
            Console.WriteLine($"Company Name        : {companyName}");
            Console.WriteLine($"GST Rate            : {GST_RATE}%");
            Console.WriteLine($"Max Rental Days     : {MAX_RENTAL_DAYS} days");
        }

        public static void DisplayStatistics()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("          COMPANY STATISTICS");
            Console.WriteLine("========================================");
            Console.WriteLine($"Company Name        : {companyName}");
            Console.WriteLine($"Total Vehicles      : {totalVehicles}");
            Console.WriteLine($"Total Bookings      : {totalBookings}");
            Console.WriteLine($"Total Revenue       : Rs. {totalRevenue:F2}");
        }

        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100m;
        }

        public static bool ValidateRentalDays(int days)
        {
            return days >= 1 && days <= MAX_RENTAL_DAYS;
        }

        // Virtual helper for vehicle type and extra charge
        public virtual string GetVehicleType()
        {
            return "Vehicle";
        }

        public virtual string GetExtraChargeLabel()
        {
            return "Extra Charge";
        }

        public virtual decimal GetExtraCharge()
        {
            return 0m;
        }

        // Non-Static Methods
        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("           VEHICLE DETAILS");
            Console.WriteLine("========================================");
            Console.WriteLine($"Vehicle ID          : {this.vehicleId}");
            Console.WriteLine($"Vehicle Name        : {this.VehicleName}");
            Console.WriteLine($"Vehicle Type        : {this.GetVehicleType()}");
            Console.WriteLine($"Registration Number : {this.RegistrationNumber}");
            Console.WriteLine($"Color               : {this.VehicleColor}");
            Console.WriteLine($"Rental Price/Day    : Rs. {this.rentalPricePerDay}");
            Console.WriteLine($"Registered On       : {this.registrationDate:dd-MM-yyyy}");
            Console.WriteLine($"Availability        : {(this.isAvailable ? "Available" : "Rented")}");
        }

        public void RentVehicle()
        {
            this.isAvailable = false;
        }

        public void ReturnVehicle()
        {
            this.isAvailable = true;
        }

        public virtual decimal CalculateRental(int days)
        {
            return this.rentalPricePerDay * days;
        }

        public void UpdateRentalPrice(decimal price)
        {
            this.RentalPricePerDay = price;
        }
    }
}
