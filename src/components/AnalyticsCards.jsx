export default function AnalyticsCards({ customersList = [], currencySymbol = '$', currencyRate = 1 }) {
  const totalCustomers = customersList.length;
  const closedDeals = customersList.filter(c => c.status === 'Closed Deal').length;
  const activeLeads = customersList.filter(c => c.status === 'Lead').length;

  // Calculates total revenue based on localized rate variations
  const totalRevenue = customersList
    .filter(c => c.status === 'Closed Deal')
    .reduce((sum, c) => sum + (c.value || 0), 0);

  const localizedRevenue = Math.round(totalRevenue * currencyRate).toLocaleString();

  const stats = [
    { title: 'Closed Deal Revenue', value: `${currencySymbol}${localizedRevenue}` },
    { title: 'Total Contacts', value: totalCustomers },
    { title: 'Closed Deals', value: closedDeals },
    { title: 'Active Leads', value: activeLeads },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-6 shrink-0 select-none">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/60">
          <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">{stat.title}</p>
          <h2 className="text-2xl font-black text-slate-900 mt-1">{stat.value}</h2>
        </div>
      ))}
    </div>
  );
}
