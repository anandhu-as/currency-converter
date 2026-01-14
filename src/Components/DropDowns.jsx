import React, { useContext } from "react";
import { CurrencyContext } from "../ContextApi/CurrencyContext";

const DropDowns = ({ title, currency, setCurrency }) => {
  const { currencies } = useContext(CurrencyContext);

  return (
    <div className="mt-3">
      <label
        htmlFor={title}
        className="block text-sm font-medium text-gray-700"
      >
        {title}:
      </label>
      <select
        id={title}
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-md"
      >
        {currencies.map((curr) => (
          <option key={curr} value={curr}>
            {curr}
          </option>
        ))}
      </select>
    </div>
  );
};
export default DropDowns;
