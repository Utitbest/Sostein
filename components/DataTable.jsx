'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DataTable({
  title,
  columns,
  data,
  renderRow,
  className = '',
}) {
  return (
    <Card className="bg-card border-border overflow-hidden">
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="text-left px-6 py-3 text-sm font-semibold text-foreground"
                    style={{ width: column.width || 'auto' }}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No data available
                  </td>
                </tr>
              ) : (
                data.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-border hover:bg-accent/50 transition-colors"
                  >
                    {columns.map((column) => (
                      <td
                        key={`${idx}-${column.key}`}
                        className="px-6 py-4 text-sm"
                      >
                        {renderRow ? renderRow(row, column.key) : row[column.key]}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
