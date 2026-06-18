import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { formatDateTime } from "../../utils/formatters.js";

export function TransactionTable({ transactions }) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-slate-50">
            <tr className="text-left text-sm text-slate-500">
              <th className="table-cell font-semibold">Type</th>
              <th className="table-cell font-semibold">Change Amount</th>
              <th className="table-cell font-semibold">Previous Stock</th>
              <th className="table-cell font-semibold">New Stock</th>
              <th className="table-cell font-semibold">Created At</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const isIncrease = transaction.type === "INCREASE";

              return (
                <tr key={transaction.id} className="border-t border-slate-100 bg-white">
                  <td className="table-cell">
                    <div
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${
                        isIncrease
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-rose-50 text-rose-500"
                      }`}
                    >
                      {isIncrease ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                      {transaction.type}
                    </div>
                  </td>
                  <td className="table-cell">{transaction.changeAmount}</td>
                  <td className="table-cell">{transaction.previousStock}</td>
                  <td className="table-cell">{transaction.newStock}</td>
                  <td className="table-cell text-slate-500">{formatDateTime(transaction.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
