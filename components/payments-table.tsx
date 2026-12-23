import { formatDate, formatMoney } from '@/lib/format'
import type { Payment } from '@/lib/types'

export function PaymentsTable({ payments, showId = true }: { payments: Payment[]; showId?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-border text-muted-foreground">
          <tr>
            {showId && <th scope="col" className="py-2 pr-4 font-medium">Reference</th>}
            <th scope="col" className="py-2 pr-4 font-medium">Date</th>
            <th scope="col" className="py-2 pr-4 font-medium">Description</th>
            <th scope="col" className="py-2 pr-4 font-medium">Category</th>
            <th scope="col" className="py-2 pr-4 font-medium">Provider</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Amount</th>
            <th scope="col" className="py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {payments.map((p) => (
            <tr key={p.id}>
              {showId && <td className="py-3 pr-4 font-mono text-xs">{p.id}</td>}
              <td className="py-3 pr-4 whitespace-nowrap">{formatDate(p.date)}</td>
              <td className="py-3 pr-4">{p.description}</td>
              <td className="py-3 pr-4 whitespace-nowrap">
                <span className={`rounded-sm px-1.5 py-0.5 text-xs font-medium ${p.category.startsWith('Journal') ? 'border border-border' : 'bg-secondary'}`}>
                  {p.category}
                </span>
              </td>
              <td className="py-3 pr-4 whitespace-nowrap">{p.provider}</td>
              <td className="py-3 pr-4 text-right tabular-nums">
                {p.category.startsWith('Journal') ? 'Paid to publisher' : formatMoney(p.amount, p.currency)}
              </td>
              <td className="py-3">{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
