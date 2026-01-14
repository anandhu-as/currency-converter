import { createContext, useState, useEffect } from "react";
import React from "react";
export const CurrencyContext = createContext(null);
export const CurrencyContextProvider = ({ children }) => {
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [currencies, setCurrencies] = useState([]);
  const [amount, setAmount] = useState(100);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [base, setBase] = useState("");
  const fetchCurrencies = async () => {
    //to fetch currencies.....
    const response = await fetch("https://api.frankfurter.app/currencies");
    const data = await response.json();
    setCurrencies(Object.keys(data));
  };

  const convertCurrency = async () => {
    //to convert currencies
    const response = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
    );
    const data = await response.json();
    setBase(data.base);
    console.log(data.base);
    setConvertedAmount(data.rates[toCurrency]);
  };

  useEffect(() => {
    fetchCurrencies();
  }, []);

  return (
    <CurrencyContext.Provider
      value={{
        fromCurrency,
        toCurrency,
        currencies,
        amount,
        convertedAmount,
        setFromCurrency,
        setToCurrency,
        setAmount, 
        convertCurrency,
        base,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};
