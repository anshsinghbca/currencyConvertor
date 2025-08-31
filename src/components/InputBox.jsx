import React, { useId } from 'react'

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",
}) {
   const amountInputId = useId()

    return (
        <div className={`bg-white/80 p-4 rounded-lg text-sm flex items-end justify-between gap-2 shadow ${className}`}>
            {/* Left side: Amount input */}
            <div className="w-1/2">
                <label htmlFor={amountInputId} className="text-gray-600 mb-1 block font-medium">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-2 border-b border-gray-300 text-gray-900"
                    type="number"
                    placeholder="Enter amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>

            {/* Right side: Currency dropdown */}
            <div className="w-1/2 text-right">
                <label className="text-gray-600 mb-1 block font-medium">Currency Type</label>
                <select
                    className="rounded-lg px-3 py-2 bg-gray-100 cursor-pointer outline-none w-full"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                >
                    {currencyOptions.map((currency) => (
                        <option key={currency} value={currency}>
                            {currency.toUpperCase()}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default InputBox
