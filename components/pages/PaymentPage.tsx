import React, { useState } from "react";

const PaymentPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvv: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let newErrors: { [key: string]: string } = {};

    (Object.entries(formData) as [string, string][]).forEach(([key, value]) => {
      if (value.trim() === "") {
        newErrors[key] = "This field is required";
      }
    });

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (formData.cardNumber && !/^\d{16}$/.test(formData.cardNumber)) {
      newErrors.cardNumber = "Card number must be 16 digits";
    }
    if (formData.cvv && !/^\d{3}$/.test(formData.cvv)) {
      newErrors.cvv = "CVV must be 3 digits";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccess(false);
    } else {
      setErrors({});
      setSuccess(true);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-6" style={{ backgroundColor: "#f5f5dc" }}>
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-4xl p-10 border border-gray-200">
        <h2 className="text-3xl font-bold mb-8 text-center text-[#005039]">
          Secure Payment
        </h2>

        {success ? (
          <div className="text-center text-green-600 font-bold text-xl">
            ✅ Thanks! Your payment has been submitted successfully.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {/* Billing Section */}
            <div className="col-span-1">
              <h3 className="font-semibold text-xl mb-6 text-[#005039] border-b pb-2">
                Billing Address
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                  />
                  {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                  />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                  />
                  {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                  />
                  {errors.city && <p className="text-red-500 text-sm">{errors.city}</p>}
                </div>

                <div className="flex gap-4">
                  <div className="w-1/2">
                    <label className="block text-sm font-medium mb-1">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                    />
                    {errors.state && <p className="text-red-500 text-sm">{errors.state}</p>}
                  </div>
                  <div className="w-1/2">
                    <label className="block text-sm font-medium mb-1">Zip Code</label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                    />
                    {errors.zip && <p className="text-red-500 text-sm">{errors.zip}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="col-span-1">
              <h3 className="font-semibold text-xl mb-6 text-[#005039] border-b pb-2">
                Payment Details
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                  />
                  {errors.cardNumber && <p className="text-red-500 text-sm">{errors.cardNumber}</p>}
                </div>

                <div className="flex gap-4">
                  <div className="w-1/2">
                    <label className="block text-sm font-medium mb-1">Exp Month</label>
                    <input
                      type="text"
                      name="expMonth"
                      value={formData.expMonth}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                    />
                    {errors.expMonth && <p className="text-red-500 text-sm">{errors.expMonth}</p>}
                  </div>
                  <div className="w-1/2">
                    <label className="block text-sm font-medium mb-1">Exp Year</label>
                    <input
                      type="text"
                      name="expYear"
                      value={formData.expYear}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                    />
                    {errors.expYear && <p className="text-red-500 text-sm">{errors.expYear}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#005039] bg-gray-50"
                  />
                  {errors.cvv && <p className="text-red-500 text-sm">{errors.cvv}</p>}
                </div>
              </div>
            </div>

            {/* Button */}
            <div className="col-span-2 text-center mt-8">
              <button
                type="submit"
                className="bg-[#005039] text-white py-3 px-12 rounded-full shadow-lg hover:bg-green-700 transition text-lg font-semibold"
              >
                Pay Now
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
