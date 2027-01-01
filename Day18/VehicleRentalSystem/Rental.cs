using System;

namespace VehicleRentalSystem
{
    public class Rental
    {
        public int BookingId { get; set; }
        public string CustomerName { get; set; }
        public Vehicle Vehicle { get; set; }
        public int RentalDays { get; set; }
        public bool InsuranceRequired { get; set; }
        public decimal AdditionalCharges { get; set; }
        public decimal DiscountPercentage { get; set; }
        public DateTime BookingDate { get; set; }
        public bool IsReturned { get; set; }

        // Computed Properties (expression-bodied)
        public decimal TotalRentalAmount => Vehicle.RentalPricePerDay * RentalDays;
        public decimal GSTAmount => TotalRentalAmount * Vehicle.GST_RATE / 100m;

        // Full invoice calculations using overridden CalculateRental()
        public decimal ExtraCharge => Vehicle.GetExtraCharge();
        public decimal OptionalInsuranceCharge => InsuranceRequired ? 300m : 0m;
        public decimal Subtotal => Vehicle.CalculateRental(RentalDays) + OptionalInsuranceCharge + AdditionalCharges;
        public decimal DiscountAmount => Subtotal * DiscountPercentage / 100m;
        public decimal TaxableAmount => Subtotal - DiscountAmount;
        public decimal InvoiceGSTAmount => Vehicle.CalculateGST(TaxableAmount);
        public decimal FinalRentalAmount => TaxableAmount + InvoiceGSTAmount;

        public Rental(int bookingId, string customerName, Vehicle vehicle, int rentalDays,
                      bool insuranceRequired = false, decimal discountPercentage = 0m, decimal additionalCharges = 0m)
        {
            this.BookingId = bookingId;
            this.CustomerName = customerName;
            this.Vehicle = vehicle;
            this.RentalDays = rentalDays;
            this.InsuranceRequired = insuranceRequired;
            this.DiscountPercentage = discountPercentage;
            this.AdditionalCharges = additionalCharges;
            this.BookingDate = DateTime.Now;
            this.IsReturned = false;
        }

        public void DisplayInvoice()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("            RENTAL INVOICE");
            Console.WriteLine("========================================");
            Console.WriteLine($"Booking ID          : {BookingId}");
            Console.WriteLine($"Customer Name       : {CustomerName}");
            Console.WriteLine($"Vehicle Name        : {Vehicle.VehicleName}");
            Console.WriteLine($"Rental Days         : {RentalDays}");
            Console.WriteLine();
            Console.WriteLine($"Base Rental Amount  : Rs. {TotalRentalAmount:F0}");
            Console.WriteLine($"{Vehicle.GetExtraChargeLabel(),-20}: Rs. {ExtraCharge:F0}");

            if (OptionalInsuranceCharge > 0)
            {
                Console.WriteLine($"Extra Insurance     : Rs. {OptionalInsuranceCharge:F0}");
            }

            if (AdditionalCharges > 0)
            {
                Console.WriteLine($"Additional Charges  : Rs. {AdditionalCharges:F0}");
            }

            Console.WriteLine($"Subtotal            : Rs. {Subtotal:F0}");

            if (DiscountPercentage > 0)
            {
                Console.WriteLine($"Discount ({DiscountPercentage}%)      : Rs. {DiscountAmount:F0}");
            }

            Console.WriteLine($"Taxable Amount      : Rs. {TaxableAmount:F0}");
            Console.WriteLine($"GST ({Vehicle.GST_RATE}%)           : Rs. {InvoiceGSTAmount:F0}");
            Console.WriteLine("----------------------------------------");
            Console.WriteLine($"Final Rental Amount : Rs. {FinalRentalAmount:F0}");
            Console.WriteLine("----------------------------------------");
        }
    }
}
