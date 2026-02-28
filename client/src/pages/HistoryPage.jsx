import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, Trash2, ChevronRight, Filter } from 'lucide-react';
import { getPredictions, deletePrediction } from '../api/client';
import styles from './HistoryPage.module.css';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Health & Beauty', 'Gaming', 'Sports & Fitness', 'Other'];

export default function HistoryPage() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('date');

  const load = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== 'All') params.category = category;
      if (sort === 'trend') params.sort = 'trend';
      const res = await getPredictions(params);
      setPredictions(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [category, sort]);

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Delete this analysis?')) return;
    await deletePrediction(id);
    setPredictions(p => p.filter(x => x._id !== id));
  };

  const trendColor = (s) => s > 75 ? 'var(--accent-green)' : s > 50 ? 'var(--accent-cyan)' : 'var(--accent-orange)';
  const viralColor = { High: 'var(--accent-green)', Medium: 'var(--accent-orange)', Low: 'var(--accent-red)' };

  return (
    <div className={styles.page}>
      <div className={styles.titleRow}>
        <div>
          <div className={styles.tag}>// ANALYSIS HISTORY</div>
          <h1 className={styles.title}>Past Predictions</h1>
        </div>
        <div className={styles.controls}>
          <div className={styles.filterGroup}>
            <Filter size={12} />
            <select className={styles.select} value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className={styles.filterGroup}>
            <TrendingUp size={12} />
            <select className={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
              <option value="date">Newest First</option>
              <option value="trend">By Trend Score</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className={styles.loadingRow}>
          {[...Array(4)].map((_, i) => <div key={i} className={styles.skeleton} />)}
        </div>
      ) : predictions.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📭</div>
          <div>No analyses yet.</div>
          <Link to="/" className={styles.emptyLink}>Run your first analysis →</Link>
        </div>
      ) : (
        <motion.div
          className={styles.list}
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        >
          {predictions.map((p) => (
            <motion.div
              key={p._id}
              variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
            >
              <Link to={`/result/${p._id}`} className={styles.card}>
                <div className={styles.cardScore} style={{ color: trendColor(p.trendScore) }}>
                  {p.trendScore}
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardName}>{p.productName}</div>
                  <div className={styles.cardMeta}>
                    <span>{p.category}</span>
                    <span>·</span>
                    <span>{p.targetMarket}</span>
                    <span>·</span>
                    <span>${p.price}</span>
                  </div>
                </div>
                <div className={styles.cardRight}>
                  <span
                    className={styles.viralBadge}
                    style={{ color: viralColor[p.viralProbability], borderColor: viralColor[p.viralProbability] }}
                  >
                    {p.viralProbability}
                  </span>
                  <span className={styles.date}>
                    <Clock size={10} />
                    {new Date(p.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    className={styles.deleteBtn}
                    onClick={(e) => handleDelete(e, p._id)}
                    title="Delete"
                  >
                    <Trash2 size={13} />
                  </button>
                  <ChevronRight size={14} className={styles.arrow} />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
