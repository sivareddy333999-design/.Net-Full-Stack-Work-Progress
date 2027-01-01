using System;
using System.Collections.Generic;

namespace VehicleRentalSystem
{
    public class RentalService
    {
        private List<Vehicle> vehicles = new List<Vehicle>();
        private List<Customer> customers = new List<Customer>();
        private List<Rental> bookings = new List<Rental>();
        private int nextBookingId = 1001;

        public RentalService()
        {
            SeedSampleData();
        }

        private void SeedSampleData()
        {
            // At least two objects for each vehicle type (Upcasting: stored in List<Vehicle>)
            vehicles.Add(new Car(101, "Hyundai Creta", 1500m, 5, "Petrol", true)
            {
                RegistrationNumber = "AP39AB1234",
                VehicleColor = "Silver"
            });

            vehicles.Add(new Car(102, "Maruti Swift", 1200m, 5, "Petrol", true)
            {
                RegistrationNumber = "TS09CD5678",
                VehicleColor = "Red"
            });

            vehicles.Add(new Bike(201, "Royal Enfield Classic 350", 500m, 350, true, 35.0)
            {
                RegistrationNumber = "KA01EF4321",
                VehicleColor = "Black"
            });

            vehicles.Add(new Bike(202, "Honda Activa 6G", 350m, 110, true, 50.0)
            {
                RegistrationNumber = "MH12GH8765",
                VehicleColor = "Blue"
            });

            vehicles.Add(new Truck(301, "Tata Prima 4028", 3000m, 10.0, 6, 10000.0)
            {
                RegistrationNumber = "TN07IJ2468",
                VehicleColor = "Yellow"
            });

            vehicles.Add(new Truck(302, "Ashok Leyland Ecomet", 2500m, 7.5, 6, 7500.0)
            {
                RegistrationNumber = "DL04KL1357",
                VehicleColor = "White"
            });

            // Sample customer
            Customer sampleCustomer = new Customer("Ravi Kumar", "ravi.kumar@email.com", "9876543210", 29, "Hyderabad");
            customers.Add(sampleCustomer);
        }

        public List<Vehicle> GetAllVehicles()
        {
            return vehicles;
        }

        public void AddVehicle(Vehicle vehicle)
        {
            vehicles.Add(vehicle);
            Console.WriteLine($"Vehicle '{vehicle.VehicleName}' (ID: {vehicle.VehicleId}) added successfully!");
        }

        public void DisplayAllVehicles()
        {
            if (vehicles.Count == 0)
            {
                Console.WriteLine("No vehicles available in the system.");
                return;
            }

            foreach (Vehicle v in vehicles)
            {
                // Runtime polymorphism: invokes overridden DisplayVehicleDetails()
                v.DisplayVehicleDetails();
                Console.WriteLine();
            }
        }

        public void DisplayAvailableVehicles()
        {
            bool found = false;
            foreach (Vehicle v in vehicles)
            {
                if (v.IsAvailable)
                {
                    v.DisplayVehicleDetails();
                    Console.WriteLine();
                    found = true;
                }
            }

            if (!found)
            {
                Console.WriteLine("No vehicles are currently available for rent.");
            }
        }

        // ============================================================
        // METHOD PARAMETERS
        // ============================================================

        // 1. out Parameter (void return type)
        public void CalculateRentalBill(decimal rentalPricePerDay, int rentalDays,
                                        out decimal baseRentalAmount, out decimal gstAmount, out decimal finalRentalAmount)
        {
            baseRentalAmount = rentalPricePerDay * rentalDays;
            gstAmount = Vehicle.CalculateGST(baseRentalAmount);
            finalRentalAmount = baseRentalAmount + gstAmount;
        }

        // 2. in Parameter (read-only reference parameter)
        public void DisplayRentalPrice(in decimal rentalPrice)
        {
            // rentalPrice = 2000m; // Compile-time error: Cannot assign to 'in' parameter because it is read-only.
            Console.WriteLine($"Rental Price (read-only 'in' parameter): Rs. {rentalPrice:F2}");
        }

        // 3. Named Arguments target method
        public Customer RegisterCustomer(string customerName, string email, string phoneNumber, int age, string city)
        {
            Customer customer = new Customer(customerName, email, phoneNumber, age, city);
            customers.Add(customer);
            Console.WriteLine($"Customer '{customerName}' registered successfully!");
            return customer;
        }

        // 4. params Parameter
        public decimal CalculateTotalAdditionalCharges(params decimal[] charges)
        {
            decimal total = 0m;
            foreach (decimal charge in charges)
            {
                total += charge;
            }
            return total;
        }

        // 5. Optional Parameters
        public Rental? BookVehicle(int vehicleId, string customerName,
                                   int rentalDays = 1, bool insuranceRequired = false,
                                   decimal discountPercentage = 0m, decimal additionalCharges = 0m)
        {
            Vehicle? vehicle = SearchVehicle(vehicleId);
            if (vehicle == null)
            {
                Console.WriteLine($"Vehicle with ID {vehicleId} not found.");
                return null;
            }

            if (!vehicle.IsAvailable)
            {
                Console.WriteLine($"Vehicle '{vehicle.VehicleName}' (ID: {vehicleId}) is currently not available.");
                return null;
            }

            if (!Vehicle.ValidateRentalDays(rentalDays))
            {
                Console.WriteLine($"Invalid rental duration! Days must be between 1 and {Vehicle.MAX_RENTAL_DAYS}.");
                return null;
            }

            if (discountPercentage < 0 || discountPercentage > 100)
            {
                Console.WriteLine("Invalid discount percentage! Must be between 0 and 100.");
                return null;
            }

            Rental rental = new Rental(nextBookingId++, customerName, vehicle, rentalDays,
                                       insuranceRequired, discountPercentage, additionalCharges);

            vehicle.RentVehicle();
            bookings.Add(rental);

            Vehicle.totalBookings++;
            Vehicle.totalRevenue += rental.FinalRentalAmount;

            rental.DisplayInvoice();
            Console.WriteLine("\nVehicle Booked Successfully!");
            return rental;
        }

        public void ReturnVehicle(int vehicleId)
        {
            Vehicle? vehicle = SearchVehicle(vehicleId);
            if (vehicle == null)
            {
                Console.WriteLine($"Vehicle with ID {vehicleId} not found.");
                return;
            }

            if (vehicle.IsAvailable)
            {
                Console.WriteLine($"Vehicle '{vehicle.VehicleName}' is already available.");
                return;
            }

            vehicle.ReturnVehicle();

            for (int i = bookings.Count - 1; i >= 0; i--)
            {
                if (bookings[i].Vehicle.VehicleId == vehicleId && !bookings[i].IsReturned)
                {
                    bookings[i].IsReturned = true;
                    break;
                }
            }

            Console.WriteLine($"Vehicle '{vehicle.VehicleName}' (ID: {vehicleId}) returned successfully and is now available.");
        }

        public void DisplayBookingHistory()
        {
            if (bookings.Count == 0)
            {
                Console.WriteLine("No bookings found yet.");
                return;
            }

            Console.WriteLine("========================================");
            Console.WriteLine("            BOOKING HISTORY");
            Console.WriteLine("========================================");
            foreach (Rental r in bookings)
            {
                string status = r.IsReturned ? "Returned" : "Active";
                Console.WriteLine($"Booking ID: {r.BookingId} | Customer: {r.CustomerName} | Vehicle: {r.Vehicle.VehicleName} | Days: {r.RentalDays} | Final: Rs. {r.FinalRentalAmount:F2} | Status: {status}");
            }
        }

        // ============================================================
        // METHOD OVERLOADING
        // ============================================================

        // 1. Variation in Number of Parameters (Static Method Overloading)
        public static decimal CalculateBill(decimal price)
        {
            return price;
        }

        public static decimal CalculateBill(decimal price, int days)
        {
            return price * days;
        }

        public static decimal CalculateBill(decimal price, int days, decimal discount)
        {
            decimal total = price * days;
            decimal discountAmount = total * discount / 100m;
            return total - discountAmount;
        }

        // 2. Variation in Data Types (Non-Static Method Overloading)
        public Vehicle? SearchVehicle(int vehicleId)
        {
            foreach (Vehicle v in vehicles)
            {
                if (v.VehicleId == vehicleId)
                    return v;
            }
            return null;
        }

        public List<Vehicle> SearchVehicle(string vehicleName)
        {
            List<Vehicle> result = new List<Vehicle>();
            foreach (Vehicle v in vehicles)
            {
                if (v.VehicleName.Contains(vehicleName, StringComparison.OrdinalIgnoreCase))
                {
                    result.Add(v);
                }
            }
            return result;
        }

        public List<Vehicle> SearchVehicle(decimal maximumRentalPrice)
        {
            List<Vehicle> result = new List<Vehicle>();
            foreach (Vehicle v in vehicles)
            {
                if (v.RentalPricePerDay <= maximumRentalPrice)
                {
                    result.Add(v);
                }
            }
            return result;
        }

        // 3. Variation in Order of Parameters (Non-Static Method Overloading)
        public void DisplayBooking(int bookingId, string customerName)
        {
            Console.WriteLine($"[By ID first]   Booking ID: {bookingId} -> Customer: {customerName}");
        }

        public void DisplayBooking(string customerName, int bookingId)
        {
            Console.WriteLine($"[By Name first] Customer: {customerName} -> Booking ID: {bookingId}");
        }
    }
}
