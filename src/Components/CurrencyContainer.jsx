import React, { useContext } from "react";
import DropDowns from "./DropDowns";
import { IoSwapHorizontalSharp } from "react-icons/io5";
import { CurrencyContext } from "../ContextApi/CurrencyContext";
const CurrencyContainer = () => {
  const {
    fromCurrency,
    toCurrency,
    setFromCurrency,
    setToCurrency,
    convertedAmount,
    amount,
    setAmount,
    base,
    convertCurrency,
  } = useContext(CurrencyContext);

  return (
    <div className="rounded-lg shadow-sm w-xl mx-auto my-10 p-3">
      <h1 className="text-center text-3xl text-slate-500">
        Currency Converter
      </h1>
      <DropDowns
        title="From"
        currency={fromCurrency}
        setCurrency={setFromCurrency}
      />
      <div className="flex justify-center my-4">
        <button
          onClick={() => {
            setFromCurrency(toCurrency);
            setToCurrency(fromCurrency);
          }}
          className="
      flex items-center justify-center
      w-12 h-12
      cursor-pointer
      rounded-full
      bg-indigo-100 text-indigo-600
      hover:bg-indigo-600 hover:text-white
      transition-all duration-300
      hover:rotate-180
      shadow-md
    "
        >
          <IoSwapHorizontalSharp size={24} />
        </button>
      </div>
      <DropDowns title="To" currency={toCurrency} setCurrency={setToCurrency} />

      <div>
        <label className="block text-sm font-bold text-gray-800">Amount:</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md shadow-sm mt-1  hover:ring-2 hover:ring-indigo-500"
        />
      </div>

      <div className="flex justify-end mt-6">
        <button
          onClick={convertCurrency}
          className="px-5 py-3 bg-indigo-600 rounded-md text-white hover:bg-indigo-700 hover:ring-2 cursor-pointer hover:ring-green-500"
        >
          Convert
        </button>
      </div>

      {convertedAmount && (
        <div className="mt-4 text-lg font-medium text-right text-green-500">
          Converted Amount : {convertedAmount} <span> {base}</span>
        </div>
      )}
    </div>
  );
};

export default CurrencyContainer;
