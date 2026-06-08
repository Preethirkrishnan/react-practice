import React from "react";

const DataTable = ({ columns, data }) => {
  return (
    <table>
      <thead>
        <tr>
          {columns?.map((column) => (
            <th key={column.key}>{column.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data?.map((row) => (
          <tr key={row.id}>
            {columns?.map((column) => (
              <td key={column.key}>{column.render(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default React.memo(DataTable);
