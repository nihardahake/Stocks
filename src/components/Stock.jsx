import React, { useState, useEffect } from 'react';
import data from './data.json';

const Stock = () => {
  const [Stocks, setStocks] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [filteredStocks, setFilteredStocks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setStocks(data);
    setFilteredStocks(data);
    setLoading(false);
  }, []);

  const handleSearch = () => {
    setLoading(true);
    setError('');

    const conditions = query.split('AND').map(condition => {
      const parts = condition.trim().split(/\s*([<>=!]+)\s*/);
      if (parts.length !== 3) return null;
      return [parts[0].trim(), parts[1].trim(), parts[2].trim()];
    }).filter(Boolean);

    const fieldMap = {
      "Market Capitalization": "Market Capitalization (B)",
      "P/E Ratio": "P/E Ratio",
      "ROE": "ROE (%)",
      "Debt-to-Equity Ratio": "Debt-to-Equity Ratio",
      "Dividend Yield": "Dividend Yield (%)",
      "Revenue Growth": "Revenue Growth (%)",
      "EPS Growth": "EPS Growth (%)",
      "Current Ratio": "Current Ratio",
      "Gross Margin": "Gross Margin (%)",
    };

    const filtered = Stocks.filter(stock =>
      conditions.every(([field, operator, value]) => {
        const val = stock[fieldMap[field]];
        if (!val) return false;

        switch (operator) {
          case '>': return val > value;
          case '<': return val < value;
          case '=': return val === value;
          case '>=': return val >= value;
          case '<=': return val <= value;
          default: return false;
        }
      })
    );

    setFilteredStocks(filtered);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">

      {/* 🔥 Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">📊 Stock Intelligence Dashboard</h1>
        <p className="text-gray-400">Analyze stocks like a pro</p>
      </div>

      {/* 🔥 Search Section */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mb-6">
        <h2 className="text-lg font-semibold mb-3">🔍 Smart Query</h2>

        {error && (
          <div className="bg-red-500/20 p-3 rounded mb-3 text-red-300">
            {error}
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-4">
          <textarea
            placeholder="Example: Market Capitalization > 50 AND P/E Ratio < 20"
            className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-indigo-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button
            onClick={handleSearch}
            className="bg-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Run Query
          </button>
        </div>
      </div>

      {/* 🔥 Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-800 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">Total Stocks</p>
          <p className="text-xl font-bold">{Stocks.length}</p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">Filtered</p>
          <p className="text-xl font-bold">{filteredStocks.length}</p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">Query Status</p>
          <p className="text-green-400 font-bold">Active</p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">Mode</p>
          <p className="text-indigo-400 font-bold">AI Filter</p>
        </div>
      </div>

      {/* 🔥 Table */}
      <div className="bg-slate-800 rounded-2xl shadow-lg overflow-x-auto">
        {loading ? (
          <div className="p-10 text-center">Loading...</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-700 text-gray-300">
              <tr>
                <th className="p-3">Ticker</th>
                <th className="p-3">Market Cap</th>
                <th className="p-3">P/E</th>
                <th className="p-3">ROE</th>
                <th className="p-3">Growth</th>
              </tr>
            </thead>

            <tbody>
              {filteredStocks.slice(0, 20).map((stock, i) => (
                <tr key={i} className="border-b border-slate-700 hover:bg-slate-700/50">
                  <td className="p-3 font-semibold text-indigo-400">{stock.Ticker}</td>
                  <td className="p-3">{stock['Market Capitalization (B)']}</td>
                  <td className="p-3">{stock['P/E Ratio']}</td>
                  <td className="p-3 text-green-400">{stock['ROE (%)']}%</td>
                  <td className="p-3">{stock['Revenue Growth (%)']}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
};

export default Stock;