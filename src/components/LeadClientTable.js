import React, { useMemo, useState } from 'react';
import { FixedSizeList as List } from 'react-window';
import './LeadClientTable.css';

const originalData = Array.from({ length: 2000 }, (_, i) => ({
  leadName: `Lead ${i + 1}`,
  clients: Array.from({ length: Math.floor(Math.random() * 5) + 1 }, (_, j) => ({
    name: `Client ${j + 1}`,
    email: `client${j + 1}@example.com`,
    status: Math.random() > 0.5 ? 'Active' : 'Inactive',
    joined: new Date(Date.now() - Math.random() * 1e10).toISOString().split('T')[0],
    phone: `+1-202-555-${String(1000 + j).padStart(4, '0')}`,
    address: `Street ${j + 1}, City ${j + 5}`,
    country: ['USA', 'India', 'Canada', 'UK', 'Germany'][Math.floor(Math.random() * 5)],
    lastUpdated: new Date(Date.now() - Math.random() * 1e9).toISOString().split('T')[0]
  }))
}));

const LeadClientTable = () => {
  const [leadFilter, setLeadFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const flattenedData = useMemo(() => {
    return originalData
      .filter(lead => lead.leadName.toLowerCase().includes(leadFilter.toLowerCase()))
      .map(lead => {
        const filteredClients =
          statusFilter === 'All'
            ? lead.clients
            : lead.clients.filter(c => c.status === statusFilter);

        if (filteredClients.length === 0) return null;

        return [
          { type: 'lead', lead },
          ...filteredClients.map(client => ({ type: 'client', client }))
        ];
      })
      .filter(Boolean)
      .flat();
  }, [leadFilter, statusFilter]);

  const Row = ({ index, style }) => {
    const item = flattenedData[index];

    if (item.type === 'lead') {
      return (
        <div className="table-row lead-row" style={style}>
          <div className="cell sticky-col lead-name" colSpan={8}>
            {item.lead.leadName}
          </div>
        </div>
      );
    }

    const c = item.client;
    return (
      <div
        className={`table-row client-row ${c.status === 'Inactive' ? 'inactive-row' : ''}`}
        style={style}
      >
        <div className="cell sticky-col">{c.name}</div>
        <div className="cell">{c.email}</div>
        <div className="cell">{c.status}</div>
        <div className="cell">{c.joined}</div>
        <div className="cell">{c.phone}</div>
        <div className="cell">{c.address}</div>
        <div className="cell">{c.country}</div>
        <div className="cell">{c.lastUpdated}</div>
      </div>
    );
  };

  return (
    <div className="table-container">
      <h2>Lead - Client Table</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Filter by lead name..."
          value={leadFilter}
          onChange={(e) => setLeadFilter(e.target.value)}
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

   {/* // Inside the JSX render: */}
<div className="virtual-scroll-wrapper">
  <div className="virtual-table-wrapper">
    <div className="table-header">
      <div className="cell sticky-col">Client Name</div>
      <div className="cell">Email</div>
      <div className="cell">Status</div>
      <div className="cell">Joined Date</div>
      <div className="cell">Phone</div>
      <div className="cell">Address</div>
      <div className="cell">Country</div>
      <div className="cell">Last Updated</div> {/* ✅ Ensure this is shown */}
    </div>

    <List
      height={600}
      itemCount={flattenedData.length}
      itemSize={45}
      width="100%"
    >
      {Row}
    </List>
  </div>
</div>

    </div>
  );
};

export default LeadClientTable;
