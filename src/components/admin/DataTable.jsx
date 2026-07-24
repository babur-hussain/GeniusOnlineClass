import React from 'react';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';

export const DataTable = ({ columns, data, actions = [] }) => {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-secondary/5 border-b border-border">
              <th className="py-3 px-4 w-12 text-center">
                <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
              </th>
              {columns.map((col, i) => (
                <th key={i} className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider whitespace-nowrap">
                  {col.header}
                </th>
              ))}
              {actions.length > 0 && (
                <th className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-border hover:bg-secondary/5 transition-colors group">
                <td className="py-3 px-4 text-center">
                  <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
                </td>
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="py-3 px-4 text-sm text-text-primary whitespace-nowrap">
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="py-3 px-4 text-right whitespace-nowrap opacity-50 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center justify-end gap-2">
                      {actions.includes('view') && (
                        <button className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary/10 rounded transition-colors"><FaEye size={14} /></button>
                      )}
                      {actions.includes('edit') && (
                        <button className="p-1.5 text-text-secondary hover:text-accent hover:bg-accent/10 rounded transition-colors"><FaEdit size={14} /></button>
                      )}
                      {actions.includes('delete') && (
                        <button className="p-1.5 text-text-secondary hover:text-danger hover:bg-danger/10 rounded transition-colors"><FaTrash size={14} /></button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
            
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2} className="py-8 text-center text-text-secondary text-sm">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="py-3 px-4 border-t border-border bg-card flex justify-between items-center text-sm">
        <span className="text-text-secondary">Showing 1 to {data.length} of {data.length} entries</span>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-border rounded hover:bg-secondary/5 text-text-secondary disabled:opacity-50" disabled>Prev</button>
          <button className="px-3 py-1 border border-primary bg-primary text-white rounded">1</button>
          <button className="px-3 py-1 border border-border rounded hover:bg-secondary/5 text-text-secondary">2</button>
          <button className="px-3 py-1 border border-border rounded hover:bg-secondary/5 text-text-secondary">Next</button>
        </div>
      </div>
    </div>
  );
};
