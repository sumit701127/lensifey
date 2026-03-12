// DashboardStats.jsx
import React, { useState, useEffect } from "react";
import { 
  FiTrendingUp, 
  FiTrendingDown, 
  FiMoreVertical,
  FiRefreshCw,
  FiInfo,
  FiEye,
  FiEyeOff
} from 'react-icons/fi';
import "../css/DashboardStats.css"; // Import CSS for animations and additional styles

const DashboardStats = ({ 
  title, 
  value, 
  change, 
  icon, 
  color = "#4361ee",
  subtitle,
  trend,
  period = "This Month",
  loading = false,
  onClick,
  onRefresh,
  sparklineData,
  formatValue,
  variant = "default", // default, compact, detailed, card
  size = "md", // sm, md, lg
  comparison,
  target,
  progress,
  prefix = "",
  suffix = "",
  decimals = 0,
  tooltip,
  chart,
  animate = true
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentValue, setCurrentValue] = useState(value);

  const isPositive = change ? (typeof change === 'string' ? change.startsWith('+') : change > 0) : false;
  
  // Format number with commas and decimals
  const formatNumber = (num) => {
    if (num === undefined || num === null) return value;
    if (formatValue) return formatValue(num);
    
    const number = typeof num === 'string' ? parseFloat(num.replace(/[^0-9.-]/g, '')) : num;
    if (isNaN(number)) return num;
    
    return prefix + number.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
  };

  // Handle refresh with animation
  const handleRefresh = async (e) => {
    e.stopPropagation();
    if (!onRefresh) return;
    
    setIsRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  // Animate value changes
  useEffect(() => {
    if (animate && value !== currentValue) {
      const duration = 1000;
      const steps = 60;
      const stepValue = (parseFloat(value) - parseFloat(currentValue)) / steps;
      let step = 0;
      
      const interval = setInterval(() => {
        step++;
        if (step >= steps) {
          setCurrentValue(value);
          clearInterval(interval);
        } else {
          setCurrentValue(prev => parseFloat(prev) + stepValue);
        }
      }, duration / steps);
      
      return () => clearInterval(interval);
    } else {
      setCurrentValue(value);
    }
  }, [value, animate]);

  // Render sparkline (simple SVG line chart)
  const renderSparkline = () => {
    if (!sparklineData || sparklineData.length < 2) return null;
    
    const max = Math.max(...sparklineData);
    const min = Math.min(...sparklineData);
    const range = max - min || 1;
    const width = 80;
    const height = 30;
    const points = sparklineData.map((val, i) => {
      const x = (i / (sparklineData.length - 1)) * width;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');
    
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="sparkline">
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  // Render progress bar
  const renderProgress = () => {
    if (progress === undefined || target === undefined) return null;
    
    const percentage = Math.min((progress / target) * 100, 100);
    return (
      <div className="stat-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${percentage}%`,
              backgroundColor: color 
            }}
          />
        </div>
        <span className="progress-text">
          {formatNumber(progress)} / {formatNumber(target)}
        </span>
      </div>
    );
  };

  // Render comparison
  const renderComparison = () => {
    if (!comparison) return null;
    
    const diff = parseFloat(value) - parseFloat(comparison.value);
    const percentDiff = ((diff / parseFloat(comparison.value)) * 100).toFixed(1);
    const isDiffPositive = diff > 0;
    
    return (
      <div className="stat-comparison">
        <span className="comparison-label">vs {comparison.label}</span>
        <span className={`comparison-value ${isDiffPositive ? 'positive' : 'negative'}`}>
          {isDiffPositive ? '+' : ''}{percentDiff}%
        </span>
      </div>
    );
  };

  // Get size classes
  const sizeClasses = {
    sm: 'stat-sm',
    md: 'stat-md',
    lg: 'stat-lg'
  }[size];

  // Get variant classes
  const variantClasses = {
    default: 'stat-default',
    compact: 'stat-compact',
    detailed: 'stat-detailed',
    card: 'stat-card'
  }[variant];

  return (
    <div 
      className={`dashboard-stat ${sizeClasses} ${variantClasses} ${loading ? 'loading' : ''} ${onClick ? 'clickable' : ''}`}
      style={{ 
        '--stat-color': color,
        borderLeftColor: color 
      }}
      onClick={onClick}
    >
      {/* Main Content */}
      <div className="stat-main">
        <div className="stat-header">
          <div className="stat-title-wrapper">
            <h4 className="stat-title">
              {title}
              {tooltip && (
                <span className="tooltip-icon" data-tooltip={tooltip}>
                  <FiInfo size={14} />
                </span>
              )}
            </h4>
            {subtitle && <span className="stat-subtitle">{subtitle}</span>}
          </div>
          
          <div className="stat-actions">
            {onRefresh && (
              <button 
                className={`stat-action ${isRefreshing ? 'refreshing' : ''}`}
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <FiRefreshCw size={14} />
              </button>
            )}
            <button 
              className="stat-action"
              onClick={() => setIsVisible(!isVisible)}
            >
              {isVisible ? <FiEye size={14} /> : <FiEyeOff size={14} />}
            </button>
          </div>
        </div>

        {isVisible ? (
          <>
            <div className="stat-value-wrapper">
              <div className="stat-icon-wrapper" style={{ backgroundColor: `${color}15` }}>
                <span className="stat-icon" style={{ color }}>
                  {icon}
                </span>
              </div>
              
              <div className="stat-value-content">
                <div className="stat-value-row">
                  <p className="stat-value">
                    {loading ? (
                      <span className="skeleton-value">---</span>
                    ) : (
                      formatNumber(currentValue)
                    )}
                  </p>
                  
                  {change && (
                    <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
                      {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
                      <span>{typeof change === 'string' ? change : `${isPositive ? '+' : ''}${change}%`}</span>
                    </div>
                  )}
                </div>

                <span className="stat-period">{period}</span>
                
                {comparison && renderComparison()}
              </div>
            </div>

            {/* Sparkline */}
            {sparklineData && (
              <div className="stat-sparkline">
                {renderSparkline()}
              </div>
            )}

            {/* Progress Bar */}
            {renderProgress()}

            {/* Chart (if provided) */}
            {chart && (
              <div className="stat-chart">
                {chart}
              </div>
            )}

            {/* Trend Indicator */}
            {trend && (
              <div className="stat-trend">
                <div className="trend-bar" style={{ 
                  width: `${Math.abs(trend)}%`,
                  backgroundColor: trend > 0 ? '#10b981' : '#ef4444'
                }} />
                <span className="trend-label">
                  {trend > 0 ? '+' : ''}{trend}% trend
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="stat-hidden">
            <FiEyeOff size={20} />
            <span>Content hidden</span>
          </div>
        )}
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="stat-loading-overlay">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  );
};

// Preset variants for common use cases
export const RevenueStat = (props) => (
  <DashboardStats 
    {...props}
    variant="detailed"
    prefix="$"
    decimals={2}
    formatValue={(val) => `$${val.toLocaleString()}`}
  />
);

export const OrderStat = (props) => (
  <DashboardStats 
    {...props}
    variant="card"
    formatValue={(val) => val.toLocaleString()}
  />
);

export const CustomerStat = (props) => (
  <DashboardStats 
    {...props}
    variant="compact"
    formatValue={(val) => val.toLocaleString()}
  />
);

export default DashboardStats;