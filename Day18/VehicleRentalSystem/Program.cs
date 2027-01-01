using System;
using System.Collections.Generic;

namespace VehicleRentalSystem
{
    public class Program
    {
        public static void Main(string[] args)
        {
            RentalService service = new RentalService();

            // Start the menu-driven console application
            RunMenu(service);
        }

        private static void RunMenu(RentalService service)
        {
            bool running = true;

            while (running)
            {
                Console.WriteLine("\n========================================");
                Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
                Console.WriteLine("========================================\n");
                Console.WriteLine("1. Add Vehicle");
                Console.WriteLine("2. Display All Vehicles");
                Console.WriteLine("3. Display Available Vehicles");
                Console.WriteLine("4. Register Customer");
                Console.WriteLine("5. Search Vehicle");
                Console.WriteLine("6. Book Vehicle");
                Console.WriteLine("7. Return Vehicle");
                Console.WriteLine("8. Calculate Rental Bill");
                Console.WriteLine("9. Display Booking History");
                Console.WriteLine("10. Display Company Statistics");
                Console.WriteLine("11. Exit");
                Console.Write("\nEnter your choice: ");

                string? input = Console.ReadLine();
                if (!int.TryParse(input, out int choice))
                {
                    Console.WriteLine("Invalid input! Please enter a number between 1 and 11.");
                    continue;
                }

                Console.WriteLine();

                switch (choice)
                {
                    case 1:
                        HandleAddVehicle(service);
                        break;
                    case 2:
                        service.DisplayAllVehicles();
                        break;
                    case 3:
                        service.DisplayAvailableVehicles();
                        break;
                    case 4:
                        HandleRegisterCustomer(service);
                        break;
                    case 5:
                        HandleSearchVehicle(service);
                        break;
                    case 6:
                        HandleBookVehicle(service);
                        break;
                    case 7:
                        HandleReturnVehicle(service);
                        break;
                    case 8:
                        HandleCalculateRentalBill(service);
                        break;
                    case 9:
                        service.DisplayBookingHistory();
                        break;
                    case 10:
                        Vehicle.DisplayCompanyDetails();
                        Console.WriteLine();
                        Vehicle.DisplayStatistics();
                        break;
                    case 11:
                        Console.WriteLine("Thank you for using PrimeDrive Vehicle Rental System. Goodbye!");
                        running = false;
                        break;
                    default:
                        Console.WriteLine("Invalid choice! Please select between 1 and 11.");
                        break;
                }
            }
        }

        private static void HandleAddVehicle(RentalService service)
        {
            Console.WriteLine("Select Vehicle Type: 1. Car  2. Bike  3. Truck");
            Console.Write("Enter type: ");
            if (!int.TryParse(Console.ReadLine(), out int type) || type < 1 || type > 3)
            {
                Console.WriteLine("Invalid vehicle type!");
                return;
            }

            Console.Write("Enter Vehicle ID: ");
            if (!int.TryParse(Console.ReadLine(), out int id))
            {
                Console.WriteLine("Invalid Vehicle ID!");
                return;
            }

            Console.Write("Enter Vehicle Name: ");
            string name = Console.ReadLine() ?? "Unnamed";

            Console.Write("Enter Registration Number: ");
            string regNo = Console.ReadLine() ?? "N/A";

            Console.Write("Enter Vehicle Color: ");
            string color = Console.ReadLine() ?? "White";

            Console.Write("Enter Rental Price Per Day: ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal price) || price <= 0)
            {
                Console.WriteLine("Invalid rental price! Must be greater than zero.");
                return;
            }

            if (type == 1)
            {
                Console.Write("Enter Number of Seats: ");
                int.TryParse(Console.ReadLine(), out int seats);

                Console.Write("Enter Fuel Type (Petrol/Diesel/Electric): ");
                string fuel = Console.ReadLine() ?? "Petrol";

                Console.Write("Is AC Available (y/n): ");
                bool hasAC = (Console.ReadLine() ?? "").Trim().Equals("y", StringComparison.OrdinalIgnoreCase);

                Car car = new Car(id, name, price, seats > 0 ? seats : 5, fuel, hasAC)
                {
                    RegistrationNumber = regNo,
                    VehicleColor = color
                };
                service.AddVehicle(car);
            }
            else if (type == 2)
            {
                Console.Write("Enter Engine Capacity (cc): ");
                int.TryParse(Console.ReadLine(), out int cc);

                Console.Write("Is Helmet Available (y/n): ");
                bool helmet = (Console.ReadLine() ?? "").Trim().Equals("y", StringComparison.OrdinalIgnoreCase);

                Console.Write("Enter Mileage (km/l): ");
                double.TryParse(Console.ReadLine(), out double mileage);

                Bike bike = new Bike(id, name, price, cc > 0 ? cc : 150, helmet, mileage > 0 ? mileage : 40.0)
                {
                    RegistrationNumber = regNo,
                    VehicleColor = color
                };
                service.AddVehicle(bike);
            }
            else
            {
                Console.Write("Enter Loading Capacity (tons): ");
                double.TryParse(Console.ReadLine(), out double cap);

                Console.Write("Enter Number of Wheels: ");
                int.TryParse(Console.ReadLine(), out int wheels);

                Console.Write("Enter Maximum Load (kg): ");
                double.TryParse(Console.ReadLine(), out double maxLoad);

                Truck truck = new Truck(id, name, price, cap > 0 ? cap : 5.0, wheels > 0 ? wheels : 6, maxLoad > 0 ? maxLoad : 5000.0)
                {
                    RegistrationNumber = regNo,
                    VehicleColor = color
                };
                service.AddVehicle(truck);
            }
        }

        private static void HandleRegisterCustomer(RentalService service)
        {
            Console.Write("Enter Customer Name: ");
            string name = Console.ReadLine() ?? "Guest";

            Console.Write("Enter Email: ");
            string email = Console.ReadLine() ?? "guest@email.com";

            Console.Write("Enter Phone Number: ");
            string phone = Console.ReadLine() ?? "0000000000";

            Console.Write("Enter Age: ");
            if (!int.TryParse(Console.ReadLine(), out int age) || age < 18)
            {
                Console.WriteLine("Invalid age! Customer must be at least 18.");
                return;
            }

            Console.Write("Enter City: ");
            string city = Console.ReadLine() ?? "Unknown";

            // Using named arguments
            Customer customer = service.RegisterCustomer(
                city: city,
                customerName: name,
                phoneNumber: phone,
                age: age,
                email: email
            );

            Console.Write("Set a 4-digit Customer PIN: ");
            string pin = Console.ReadLine() ?? "";
            customer.CustomerPin = pin;
        }

        private static void HandleSearchVehicle(RentalService service)
        {
            Console.WriteLine("Search By: 1. Vehicle ID  2. Vehicle Name  3. Maximum Rental Price");
            Console.Write("Enter search option: ");
            if (!int.TryParse(Console.ReadLine(), out int option))
            {
                Console.WriteLine("Invalid option!");
                return;
            }

            if (option == 1)
            {
                Console.Write("Enter Vehicle ID: ");
                if (int.TryParse(Console.ReadLine(), out int id))
                {
                    Vehicle? found = service.SearchVehicle(id);
                    if (found != null)
                        found.DisplayVehicleDetails();
                    else
                        Console.WriteLine("Vehicle not found.");
                }
                else
                {
                    Console.WriteLine("Invalid ID!");
                }
            }
            else if (option == 2)
            {
                Console.Write("Enter Vehicle Name: ");
                string name = Console.ReadLine() ?? "";
                List<Vehicle> results = service.SearchVehicle(name);
                DisplaySearchResults(results);
            }
            else if (option == 3)
            {
                Console.Write("Enter Maximum Rental Price: ");
                if (decimal.TryParse(Console.ReadLine(), out decimal maxPrice))
                {
                    List<Vehicle> results = service.SearchVehicle(maxPrice);
                    DisplaySearchResults(results);
                }
                else
                {
                    Console.WriteLine("Invalid price!");
                }
            }
            else
            {
                Console.WriteLine("Invalid search option!");
            }
        }

        private static void DisplaySearchResults(List<Vehicle> results)
        {
            if (results.Count == 0)
            {
                Console.WriteLine("No matching vehicles found.");
                return;
            }

            foreach (Vehicle v in results)
            {
                v.DisplayVehicleDetails();
                Console.WriteLine();
            }
        }

        private static void HandleBookVehicle(RentalService service)
        {
            Console.Write("Enter Vehicle ID to book: ");
            if (!int.TryParse(Console.ReadLine(), out int vehicleId))
            {
                Console.WriteLine("Invalid Vehicle ID!");
                return;
            }

            Console.Write("Enter Customer Name: ");
            string customerName = Console.ReadLine() ?? "Guest";

            Console.Write("Enter Rental Days (1-30): ");
            if (!int.TryParse(Console.ReadLine(), out int days))
            {
                Console.WriteLine("Invalid rental days!");
                return;
            }

            Console.Write("Add Optional Extra Insurance Rs. 300? (y/n): ");
            bool insurance = (Console.ReadLine() ?? "").Trim().Equals("y", StringComparison.OrdinalIgnoreCase);

            Console.Write("Enter Discount Percentage (0 if none): ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal discount))
            {
                discount = 0m;
            }

            Console.Write("Add GPS Charge Rs. 200? (y/n): ");
            bool gps = (Console.ReadLine() ?? "").Trim().Equals("y", StringComparison.OrdinalIgnoreCase);

            decimal extraCharges = gps
                ? service.CalculateTotalAdditionalCharges(200m)
                : service.CalculateTotalAdditionalCharges();

            service.BookVehicle(vehicleId, customerName, days, insurance, discount, extraCharges);
        }

        private static void HandleReturnVehicle(RentalService service)
        {
            Console.Write("Enter Vehicle ID to return: ");
            if (!int.TryParse(Console.ReadLine(), out int vehicleId))
            {
                Console.WriteLine("Invalid Vehicle ID!");
                return;
            }

            service.ReturnVehicle(vehicleId);
        }

        private static void HandleCalculateRentalBill(RentalService service)
        {
            Console.Write("Enter Rental Price Per Day: ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal price) || price <= 0)
            {
                Console.WriteLine("Invalid rental price!");
                return;
            }

            Console.Write("Enter Number of Rental Days: ");
            if (!int.TryParse(Console.ReadLine(), out int days) || !Vehicle.ValidateRentalDays(days))
            {
                Console.WriteLine($"Invalid days! Must be between 1 and {Vehicle.MAX_RENTAL_DAYS}.");
                return;
            }

            service.CalculateRentalBill(price, days, out decimal baseAmount, out decimal gstAmount, out decimal finalAmount);

            Console.WriteLine("\n--- Rental Bill Estimate ---");
            Console.WriteLine($"Rental Price Per Day : Rs. {price:F2}");
            Console.WriteLine($"Rental Days          : {days}");
            Console.WriteLine($"Base Rental Amount   : Rs. {baseAmount:F2}");
            Console.WriteLine($"GST Amount ({Vehicle.GST_RATE}%)     : Rs. {gstAmount:F2}");
            Console.WriteLine($"Final Rental Amount  : Rs. {finalAmount:F2}");
        }

        // ============================================================
        // CONCEPT DEMONSTRATIONS (Covers All Mandatory Checklist Items)
        // ============================================================
        private static void RunConceptDemonstrations(RentalService service)
        {
            Console.WriteLine("========================================");
            Console.WriteLine("   CONCEPT DEMONSTRATIONS OVERVIEW");
            Console.WriteLine("========================================");

            // 1. Private Constructor (Singleton-style configuration)
            Console.WriteLine("\n--- 1. Private Constructor ---");
            // RentalConfiguration cfg = new RentalConfiguration(); // Not allowed (private constructor)
            RentalConfiguration config = RentalConfiguration.GetInstance();
            config.DisplayConfig();

            // 2. Constructor Chaining, Copy Constructor & Fields
            Console.WriteLine("\n--- 2. Constructors, Chaining, Copy Constructor & Fields ---");
            Vehicle vDefault = new Vehicle();
            Vehicle vTwoParam = new Vehicle(901, "Demo Hatchback");
            Vehicle vThreeParam = new Vehicle(902, "Demo Sedan", 1400m) { RegistrationNumber = "AP01DM9002" };
            Vehicle vCopy = new Vehicle(vThreeParam);

            Console.WriteLine($"Instance Copy Check -> Original ID: {vThreeParam.VehicleId}, Copy ID: {vCopy.VehicleId}, Copy Reg: {vCopy.RegistrationNumber}");
            Console.WriteLine($"Shared Static Field -> Vehicle.totalVehicles = {Vehicle.totalVehicles}");
            Console.WriteLine($"Readonly Field      -> Registered On: {vThreeParam.registrationDate:dd-MM-yyyy HH:mm:ss}");

            // 3. Properties (Read-Write Validation, Write-Only PIN, Computed Properties)
            Console.WriteLine("\n--- 3. Properties Validation & Computed Properties ---");
            vThreeParam.UpdateRentalPrice(-100m); // Invalid
            vThreeParam.UpdateRentalPrice(1600m); // Valid
            Console.WriteLine($"Updated Rental Price: Rs. {vThreeParam.RentalPricePerDay}");

            Customer demoCustomer = new Customer("Ananya Sharma", "ananya@email.com", "9988776655", 26, "Bengaluru");
            demoCustomer.CustomerPin = "12";   // Invalid
            demoCustomer.CustomerPin = "4829"; // Valid (write-only, never printed)

            Rental sampleRental = new Rental(9001, demoCustomer.CustomerName, vThreeParam, 3);
            Console.WriteLine($"Computed TotalRentalAmount: Rs. {sampleRental.TotalRentalAmount}, Computed GSTAmount: Rs. {sampleRental.GSTAmount}");

            // 4. Method Parameters (out, in, named, params, optional)
            Console.WriteLine("\n--- 4. Method Parameters (out, in, named, params, optional) ---");
            service.CalculateRentalBill(1000m, 5, out decimal baseAmt, out decimal gstAmt, out decimal finalAmt);
            Console.WriteLine($"[out] Base: Rs. {baseAmt}, GST: Rs. {gstAmt}, Final: Rs. {finalAmt}");

            decimal readOnlyPrice = 1500m;
            service.DisplayRentalPrice(in readOnlyPrice);

            // Named arguments in different orders
            service.RegisterCustomer(customerName: "Kiran Rao", email: "kiran@email.com", phoneNumber: "9123456780", age: 31, city: "Chennai");
            service.RegisterCustomer(city: "Pune", age: 27, phoneNumber: "9012345678", email: "meera@email.com", customerName: "Meera Nair");

            // params with 0, 2, 3, and 5 arguments
            Console.WriteLine($"[params - 0 args] Total: Rs. {service.CalculateTotalAdditionalCharges()}");
            Console.WriteLine($"[params - 2 args] Total: Rs. {service.CalculateTotalAdditionalCharges(100m, 500m)}");
            Console.WriteLine($"[params - 3 args] Total: Rs. {service.CalculateTotalAdditionalCharges(100m, 500m, 200m)}");
            Console.WriteLine($"[params - 5 args] Total: Rs. {service.CalculateTotalAdditionalCharges(100m, 500m, 200m, 150m, 50m)}");

            // Optional parameters (required only, all params, named + optional)
            Console.WriteLine("\n[Optional Params] Booking with required parameters only:");
            service.BookVehicle(102, "Kiran Rao");
            service.ReturnVehicle(102);

            Console.WriteLine("\n[Optional Params] Booking with all parameters (matches sample invoice):");
            service.BookVehicle(101, "Ravi Kumar", 3, false, 10m);
            service.ReturnVehicle(101);

            Console.WriteLine("\n[Optional Params] Booking with named + optional parameters:");
            service.BookVehicle(vehicleId: 201, customerName: "Meera Nair", discountPercentage: 5m);
            service.ReturnVehicle(201);

            // 5. Method Overloading (Compile-Time Polymorphism)
            Console.WriteLine("\n--- 5. Method Overloading (Static & Non-Static) ---");
            Console.WriteLine($"[Static] CalculateBill(1500)             = Rs. {RentalService.CalculateBill(1500m)}");
            Console.WriteLine($"[Static] CalculateBill(1500, 3)          = Rs. {RentalService.CalculateBill(1500m, 3)}");
            Console.WriteLine($"[Static] CalculateBill(1500, 3, 10%)     = Rs. {RentalService.CalculateBill(1500m, 3, 10m)}");

            Vehicle? byId = service.SearchVehicle(101);
            List<Vehicle> byName = service.SearchVehicle("Creta");
            List<Vehicle> byPrice = service.SearchVehicle(1000m);
            Console.WriteLine($"[Search] By ID 101: {byId?.VehicleName} | By Name 'Creta': {byName.Count} match(es) | Max Rs. 1000: {byPrice.Count} match(es)");

            service.DisplayBooking(1001, "Ravi Kumar");
            service.DisplayBooking("Ravi Kumar", 1001);

            // 6. Type Casting (Implicit, Explicit, Upcasting, Downcasting) & Runtime Polymorphism
            Console.WriteLine("\n--- 6. Type Casting & Runtime Polymorphism ---");

            // Implicit Type Casting
            byte smallByte = 25;
            int byteToInt = smallByte;
            long intToLong = byteToInt;
            double intToDouble = byteToInt;
            char grade = 'A';
            int charToInt = grade;
            Console.WriteLine($"[Implicit] byte({smallByte}) -> int({byteToInt}) -> long({intToLong}) -> double({intToDouble:F1}) | char('{grade}') -> int({charToInt})");

            // Explicit Type Casting
            double originalDouble = 1599.85;
            int doubleToInt = (int)originalDouble;
            decimal originalDecimal = 4500.75m;
            int decimalToInt = (int)originalDecimal;
            long largeLong = 100000L;
            int longToInt = (int)largeLong;
            int asciiCode = 66;
            char intToChar = (char)asciiCode;
            Console.WriteLine($"[Explicit] double({originalDouble}) -> int({doubleToInt}) | decimal({originalDecimal}) -> int({decimalToInt})");
            Console.WriteLine($"[Explicit] long({largeLong}) -> int({longToInt}) | int({asciiCode}) -> char('{intToChar}')");

            // Upcasting & Runtime Polymorphism
            Vehicle carRef = new Car(401, "Demo Car", 1500m, 5, "Petrol", true) { RegistrationNumber = "AP01CA0401" };
            Vehicle bikeRef = new Bike(402, "Demo Bike", 500m, 200, true, 42.0) { RegistrationNumber = "AP01BK0402" };
            Vehicle truckRef = new Truck(403, "Demo Truck", 3000m, 8.0, 6, 8000.0) { RegistrationNumber = "AP01TR0403" };

            Console.WriteLine($"[Upcasting / Runtime Polymorphism] 2-Day Rental -> Car: Rs. {carRef.CalculateRental(2)}, Bike: Rs. {bikeRef.CalculateRental(2)}, Truck: Rs. {truckRef.CalculateRental(2)}");

            // Safe Downcasting using 'is' pattern matching
            if (carRef is Car downcastCar)
            {
                downcastCar.ShowCarFeatures();
            }
            if (bikeRef is Bike downcastBike)
            {
                downcastBike.ShowBikeSpecs();
            }
            if (truckRef is Truck downcastTruck)
            {
                downcastTruck.ShowTruckLoadInfo();
            }

            // Preventing InvalidCastException
            if (bikeRef is Car invalidCar)
            {
                invalidCar.ShowCarFeatures();
            }
            else
            {
                Console.WriteLine("[Safe Downcasting] Prevented InvalidCastException: bikeRef is not a Car.");
            }
        }
    }
}
