function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "green",
  trend,
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div>
          <p className="stat-title">{title}</p>
          <h2>{value}</h2>
          {subtitle && <span className="stat-subtitle">{subtitle}</span>}
        </div>

        <div className={`stat-icon ${color}`}>
          {Icon && <Icon size={23} />}
        </div>
      </div>

      {trend && <div className="stat-trend">{trend}</div>}
    </div>
  );
}

export default StatCard;