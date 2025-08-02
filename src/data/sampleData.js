// 2000 leads, each with 3 clients
const leads = Array.from({ length: 2000 }, (_, leadIndex) => ({
  leadId: leadIndex + 1,
  leadName: `Lead ${leadIndex + 1}`,
  clients: Array.from({ length: 3 }, (_, clientIndex) => ({
    clientId: `${leadIndex + 1}-${clientIndex + 1}`,
    clientName: `Client ${clientIndex + 1}`,
    clientEmail: `client${clientIndex + 1}@lead${leadIndex + 1}.com`,
  }))
}));

export default leads;
