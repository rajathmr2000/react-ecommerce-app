import { useEffect, useState } from 'react';

const PaymentForm = ({ info, onSubmit, disablePay  }) => {
  const [formData, setFormData] = useState(info || {
    cardholderName: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvc: '',
  });

  useEffect(()=>{
    setFormData(info)
  },[info])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Payment form submitted:', formData);
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <input
        type="text"
        name="cardholderName"
        placeholder="Cardholder Name"
        className="border p-3 rounded"
        value={formData?.cardholderName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="cardNumber"
        placeholder="Card Number"
        className="border p-3 rounded"
        value={formData?.cardNumber}
        onChange={handleChange}
        required
      />
      <div className="flex gap-2">
        <select
          name="expiryMonth"
          className="border p-3 rounded flex-1"
          value={formData?.expiryMonth}
          onChange={handleChange}
          role="month"
          required
        >
          <option value="">Month</option>
          <option value="01">01</option>
          <option value="02">02</option>
          <option value="03">03</option>
          <option value="04">04</option>
          <option value="05">05</option>
          <option value="06">06</option>
          <option value="07">07</option>
          <option value="08">08</option>
          <option value="09">09</option>
          <option value="10">10</option>
          <option value="11">11</option>
          <option value="12">12</option>
        </select>

        <select
          name="expiryYear"
          className="border p-3 rounded flex-1"
          value={formData?.expiryYear}
          onChange={handleChange}
          role="year"
          required
        >
          <option value="">Year</option>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
          <option value="2027">2027</option>
          <option value="2028">2028</option>
        </select>

        <input
          type="text"
          name="cvc"
          placeholder="CVC"
          className="border p-3 rounded w-24"
          value={formData?.cvc}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        className="bg-black text-white p-3 rounded disabled:bg-black-100"
        disabled={disablePay}
      >
        Pay with card
      </button>
    </form>
  );
};

export default PaymentForm;
