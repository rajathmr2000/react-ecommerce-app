import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const ShippingForm = ({ onSubmit, info }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(info || {
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    country: '',
    state: '',
    zip: '',
    optional: '',
    saveContact: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("inside sunmit")
    onSubmit(formData);
  };

  const handleContinueShippingClick = (e) => {
    navigate("/payment")
    handleSubmit(e)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          className="border p-3 flex-1"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          className="border p-3 flex-1"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
      </div>

      <input
        type="text"
        name="address"
        placeholder="Address"
        className="border p-3 w-full"
        value={formData.address}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="apartment"
        placeholder="Apartment, suite, etc (optional)"
        className="border p-3 w-full"
        value={formData.apartment}
        onChange={handleChange}
      />

      <input
        type="text"
        name="city"
        placeholder="City"
        className="border p-3 w-full"
        value={formData.city}
        onChange={handleChange}
        required
      />

      <div className="flex flex-col md:flex-row gap-4">
        <select
          name="country"
          className="border p-3 flex-1"
          value={formData.country}
          onChange={handleChange}
          required
        >
          <option value="">Country</option>
          <option value="India">India</option>
          <option value="US">United States</option>
        </select>

        <input
          type="text"
          name="state"
          placeholder="State"
          className="border p-3 flex-1"
          value={formData.state}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="zip"
          placeholder="Zipcode"
          className="border p-3 flex-1"
          value={formData.zip}
          onChange={handleChange}
          required
        />
      </div>

      <input
        type="text"
        name="optional"
        placeholder="Optional"
        className="border p-3 w-full"
        value={formData.optional}
        onChange={handleChange}
      />

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="saveContact"
          role="checksave"
          checked={formData.saveContact}
          onChange={handleChange}
        />
        <label>Save contact information</label>
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white p-3 font-semibold"
        onClick={handleContinueShippingClick}
      >
        Continue to shipping
      </button>
    </form>
  );
};

export default ShippingForm;
