import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Clock, Zap } from 'lucide-react';
import { getPrediction } from '../api/client';
import ScoreGauge from '../components/charts/ScoreGauge';
import CityChart from '../components/charts/CityChart';
import TrendRadar from '../components/charts/TrendRadar';
import MetricCard from '../components/ui/MetricCard';
import styles from './ResultPage.module.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function ResultPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getPrediction(id)
      .then(res => setData(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;
  if (!data) return null;

  const viralColor = { High: 'var(--accent-green)', Medium: 'var(--accent-orange)', Low: 'var(--accent-red)' }[data.viralProbability];
  const riskColor = { Low: 'var(--accent-green)', Medium: 'var(--accent-orange)', High: 'var(--accent-orange)', 'Very High': 'var(--accent-red)' }[data.riskLevel];

  return (
    <motion.div className={styles.page} variants={container} initial="hidden" animate="show">
      {/* Back */}
      <motion.div variants={item}>
        <Link to="/" className={styles.back}>
          <ArrowLeft size={14} /> New Analysis
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div className={styles.header} variants={item}>
        <div>
          <div className={styles.headerTag}>
            <Cpu size={12} />
            {data.engineUsed === 'openai' ? 'GPT-4o-mini Analysis' : 'Rule-Based Analysis'}
            &nbsp;·&nbsp; {data.processingTime}ms
          </div>
          <h1 className={styles.title}>{data.productName}</h1>
          <div className={styles.meta}>
            <span className={styles.metaChip}>{data.category}</span>
            <span className={styles.metaChip}>{data.targetMarket}</span>
            <span className={styles.metaChip}>${data.price}</span>
          </div>
        </div>
        <div className={styles.trendScoreBig}>
          <div className={styles.trendScoreValue} style={{
            color: data.trendScore > 75 ? 'var(--accent-green)'
              : data.trendScore > 50 ? 'var(--accent-cyan)'
              : 'var(--accent-orange)'
          }}>
            {data.trendScore}
          </div>
          <div className={styles.trendScoreLabel}>Trend Score</div>
        </div>
      </motion.div>

      {/* AI Insight */}
      <motion.div className={styles.insight} variants={item}>
        <div className={styles.insightTag}>
          <Zap size={12} /> AI INSIGHT
        </div>
        <p className={styles.insightText}>{data.aiInsight}</p>
      </motion.div>

      {/* Metric Cards */}
      <motion.div className={styles.metricsGrid} variants={item}>
        <MetricCard
          label="Viral Probability"
          value={data.viralProbability}
          color={viralColor}
          icon="🔥"
        />
        <MetricCard
          label="Competition Score"
          value={`${data.competitionScore}/100`}
          color="var(--accent-blue)"
          icon="⚔️"
          sub={data.competitionScore > 75 ? 'Highly Competitive' : data.competitionScore > 50 ? 'Moderate' : 'Blue Ocean'}
        />
        <MetricCard
          label="Risk Level"
          value={data.riskLevel}
          color={riskColor}
          icon="⚠️"
        />
        <MetricCard
          label="Suggested Price"
          value={`$${data.suggestedPriceMin} – $${data.suggestedPriceMax}`}
          color="var(--accent-purple)"
          icon="💰"
          sub="Optimal range"
        />
      </motion.div>

      {/* Charts Row */}
      <motion.div className={styles.chartsRow} variants={item}>
        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Trend Score Gauge</div>
          <ScoreGauge score={data.trendScore} />
        </div>
        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Market Radar</div>
          <TrendRadar data={data} />
        </div>
      </motion.div>

      {/* City Chart */}
      <motion.div className={styles.chartCardFull} variants={item}>
        <div className={styles.chartTitle}>Top 5 Cities by Demand</div>
        <CityChart cities={data.topCities} />
      </motion.div>

      {/* Timestamp */}
      <motion.div className={styles.footer} variants={item}>
        <Clock size={12} />
        Analyzed {new Date(data.createdAt).toLocaleString()}
        &nbsp;·&nbsp; ID: {data._id}
      </motion.div>
    </motion.div>
  );
}

function LoadingScreen() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 20 }}>
      <div style={{ width: 48, height: 48, border: '3px solid rgba(0,245,212,0.2)', borderTopColor: 'var(--accent-cyan)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <div style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>Loading prediction...</div>
    </div>
  );
}

function ErrorScreen({ message }) {
  return (
    <div style={{ textAlign: 'center', padding: 60 }}>
      <div style={{ color: 'var(--accent-red)', marginBottom: 12, fontSize: 24 }}>⚠️</div>
      <div style={{ color: 'var(--text-secondary)' }}>{message}</div>
      <Link to="/" style={{ color: 'var(--accent-cyan)', marginTop: 20, display: 'inline-block' }}>← Go back</Link>
    </div>
  );
}
