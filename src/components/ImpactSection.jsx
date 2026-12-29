import { impactMetrics, instagramInsights } from '../data/portfolioData';
import { useCountUp } from '../hooks/useMotion';

function MetricCard({ metric, index }) {
  const { ref, value } = useCountUp(metric.target, {
    duration: 1300,
    decimals: metric.decimals || 0,
  });

  return (
    <div className="kpi-card" ref={ref} data-reveal={`delay-${(index % 2) + 1}`}>
      <div className="kpi-card__value">
        {metric.prefix}
        {value}
        {metric.suffix}
      </div>
      <div className="kpi-card__label">{metric.label}</div>
    </div>
  );
}

export default function ImpactSection() {
  return (
    <section id="impact" className="section section--bordered">
      <div className="container">
        <div className="section-header" data-reveal="">
          <div>
            <span className="eyebrow">Kāli India / Selected Results</span>
            <h2 className="section-title">
              Impact at a{' '}
              <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                glance
              </span>
            </h2>
          </div>
          <p className="section-lead">
            A creative mind backed by measurable outcomes across organic discovery,
            audience growth, qualified demand, and influenced revenue.
          </p>
        </div>

        <div className="impact-grid">
          <div className="kpi-grid">
            {impactMetrics.map((metric, idx) => (
              <MetricCard key={metric.id} metric={metric} index={idx} />
            ))}
          </div>

          <aside className="insights-card" data-reveal="delay-2" aria-label="Instagram Professional Dashboard insights">
            <div className="insights-card__top">
              <h3 className="insights-card__title">Social Insights</h3>
              <span className="insights-card__period">{instagramInsights.period}</span>
            </div>

            <div className="insights-card__rows">
              {instagramInsights.rows.map((row) => (
                <div className="insight-pill" key={row.label}>
                  <span className="insight-pill__val">{row.value}</span>
                  <span className="insight-pill__lbl">{row.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
