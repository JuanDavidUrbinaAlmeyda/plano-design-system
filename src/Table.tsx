import type { ReactNode } from 'react';

export interface Column<Row> {
  id: string;
  label: string;
  /** Numbers go to the right, so they line up. */
  number?: boolean;
  cell: (row: Row) => ReactNode;
}

/** A plain table. If it's wider than its place it scrolls by itself, also with the keyboard. */
export function DataTable<Row>({ caption, columns, rows, rowKey }: { caption: string; columns: Column<Row>[]; rows: Row[]; rowKey: (row: Row, index: number) => string }) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto rounded-control border border-line">
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-canvas text-ink-soft">
          <tr>
            {columns.map((c) => (
              <th key={c.id} scope="col" className={`px-3 py-2 font-semibold whitespace-nowrap ${c.number ? 'text-right' : 'text-left'}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, i) => (
            <tr key={rowKey(row, i)}>
              {columns.map((c) => (
                <td key={c.id} className={`px-3 py-2.5 max-sm:whitespace-nowrap ${c.number ? 'figures text-right' : ''}`}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
