const MONTHLY = [
  { month: 'Aug', total: 18, resolved: 14 },
  { month: 'Sep', total: 24, resolved: 18 },
  { month: 'Oct', total: 30, resolved: 22 },
  { month: 'Nov', total: 22, resolved: 20 },
  { month: 'Dec', total: 28, resolved: 21 },
  { month: 'Jan', total: 35, resolved: 25 },
];

const CATEGORIES = [
  { name: 'Technical', count: 42, color: '#3b82f6' },
  { name: 'Billing', count: 28, color: '#f59e0b' },
  { name: 'Service', count: 19, color: '#10b981' },
  { name: 'Product', count: 15, color: '#6366f1' },
  { name: 'Other', count: 9, color: '#ef4444' },
];

const max = Math.max(...MONTHLY.map(m => m.total));
const catMax = Math.max(...CATEGORIES.map(c => c.count));

export default function Statistics() {
  return (
    <div style={styles.container}>
      <h2>Statistics & Reports</h2>

      {/* Summary Cards */}
      <div style={styles.statsRow}>
        {[
          { label: 'Total Complaints', value: 113, color: '#6366f1', icon: '📋' },
          { label: 'Resolved', value: 85, color: '#10b981', icon: '✅' },
          { label: 'Pending', value: 20, color: '#f59e0b', icon: '⏳' },
          { label: 'Rejected', value: 8, color: '#ef4444', icon: '❌' },
          { label: 'Avg. Resolution', value: '2.4 days', color: '#3b82f6', icon: '⚡' },
        ].map(s => (
          <div key={s.label} style={{ ...styles.statCard, borderTop: `4px solid ${s.color}` }}>
            <div style={styles.statIcon}>{s.icon}</div>
            <div style={{ fontSize: '26px', fontWeight: 'bold', color: s.color }}>{s.value}</div>
            <div style={{ color: '#666', fontSize: '13px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={styles.chartsRow}>
        {/* Monthly Bar Chart */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Monthly Complaints</h3>
          <div style={styles.barChart}>
            {MONTHLY.map(m => (
              <div key={m.month} style={styles.barGroup}>
                <div style={styles.barWrap}>
                  <div style={{ ...styles.bar, height: `${(m.total / max) * 140}px`, background: '#3b82f6' }} title={`Total: ${m.total}`} />
                  <div style={{ ...styles.bar, height: `${(m.resolved / max) * 140}px`, background: '#10b981' }} title={`Resolved: ${m.resolved}`} />
                </div>
                <div style={styles.barLabel}>{m.month}</div>
              </div>
            ))}
          </div>
          <div style={styles.legend}>
            <span style={styles.legendItem}><span style={{ ...styles.dot, background: '#3b82f6' }} />Total</span>
            <span style={styles.legendItem}><span style={{ ...styles.dot, background: '#10b981' }} />Resolved</span>
          </div>
        </div>

        {/* Category Breakdown */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>By Category</h3>
          {CATEGORIES.map(c => (
            <div key={c.name} style={styles.catRow}>
              <div style={styles.catLabel}>{c.name}</div>
              <div style={styles.catBarWrap}>
                <div style={{ ...styles.catBar, width: `${(c.count / catMax) * 100}%`, background: c.color }} />
              </div>
              <div style={styles.catCount}>{c.count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolution Rate */}
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>Resolution Rate: 75.2%</h3>
        <div style={styles.progressWrap}>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: '75.2%' }} />
          </div>
          <span style={styles.progressLabel}>75.2%</span>
        </div>
        <div style={styles.rateRow}>
          {[['Resolved', 85, '#10b981'], ['In Progress', 20, '#3b82f6'], ['Rejected', 8, '#ef4444']].map(([l, v, c]) => (
            <div key={l} style={styles.rateItem}>
              <div style={{ fontSize: '22px', fontWeight: 'bold', color: c }}>{v}</div>
              <div style={{ color: '#666', fontSize: '13px' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' },
  statsRow: { display: 'flex', gap: '16px', margin: '20px 0', flexWrap: 'wrap' },
  statCard: { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 6px rgba(0,0,0,0.1)', flex: '1', minWidth: '130px', textAlign: 'center' },
  statIcon: { fontSize: '28px', marginBottom: '8px' },
  chartsRow: { display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' },
  chartCard: { background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 6px rgba(0,0,0,0.1)', flex: '1', minWidth: '280px', marginBottom: '20px' },
  chartTitle: { marginBottom: '20px', color: '#1e293b' },
  barChart: { display: 'flex', alignItems: 'flex-end', gap: '16px', height: '160px', paddingBottom: '8px' },
  barGroup: { display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 },
  barWrap: { display: 'flex', gap: '4px', alignItems: 'flex-end' },
  bar: { width: '18px', borderRadius: '4px 4px 0 0', transition: 'height 0.3s' },
  barLabel: { fontSize: '12px', color: '#666', marginTop: '6px' },
  legend: { display: 'flex', gap: '16px', marginTop: '12px' },
  legendItem: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#555' },
  dot: { width: '10px', height: '10px', borderRadius: '50%', display: 'inline-block' },
  catRow: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' },
  catLabel: { width: '80px', fontSize: '14px', color: '#333' },
  catBarWrap: { flex: 1, background: '#f1f5f9', borderRadius: '4px', height: '12px' },
  catBar: { height: '12px', borderRadius: '4px', transition: 'width 0.3s' },
  catCount: { width: '30px', fontSize: '14px', fontWeight: 'bold', color: '#333' },
  progressWrap: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' },
  progressBar: { flex: 1, background: '#f1f5f9', borderRadius: '8px', height: '16px' },
  progressFill: { height: '16px', background: 'linear-gradient(90deg, #1a73e8, #10b981)', borderRadius: '8px' },
  progressLabel: { fontWeight: 'bold', color: '#1a73e8' },
  rateRow: { display: 'flex', gap: '32px' },
  rateItem: { textAlign: 'center' },
};
