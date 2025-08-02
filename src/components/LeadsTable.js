import React from 'react';
import { useTable, useSortBy, useGlobalFilter } from 'react-table';
import leads from '../data/sampleData';
import './LeadsTable.css';

const flattenData = (leads) => {
  return leads.flatMap((lead) =>
    lead.clients.map((client, index) => ({
      leadId: lead.leadId,
      leadName: index === 0 ? lead.leadName : '', // show leadName only once
      clientName: client.clientName,
      clientEmail: client.clientEmail,
    }))
  );
};

function LeadsTable() {
  const data = React.useMemo(() => flattenData(leads), []);
  const columns = React.useMemo(() => [
    {
      Header: 'Lead Name',
      accessor: 'leadName',
    },
    {
      Header: 'Client Name',
      accessor: 'clientName',
    },
    {
      Header: 'Client Email',
      accessor: 'clientEmail',
    },
  ], []);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    setGlobalFilter,
    state
  } = useTable({ columns, data }, useGlobalFilter, useSortBy);

  return (
    <div>
      <input
        placeholder="Search..."
        value={state.globalFilter || ''}
        onChange={e => setGlobalFilter(e.target.value)}
        style={{ marginBottom: '10px', padding: '5px' }}
      />

      <table {...getTableProps()} className="my-table">
        <thead>
          {headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map(column => (
                <th {...column.getHeaderProps(column.getSortByToggleProps())}>
                  {column.render('Header')}
                  <span>{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}</span>
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody {...getTableBodyProps()}>
          {rows.map(row => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()}>
                {row.cells.map(cell => (
                  <td {...cell.getCellProps()}>{cell.render('Cell')}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default LeadsTable;
