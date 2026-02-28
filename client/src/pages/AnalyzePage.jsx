import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Package, Tag, Users, DollarSign, FileText, AlertCircle } from 'lucide-react';
import { analyzeProduct } from '../api/client';
import styles from './AnalyzePage.module.css';

const CATEGORIES = [
  'Electronics', 'Fashion', 'Health & Beauty', 'Food & Beverage',
  'Home & Living', 'Sports & Fitness', 'Gaming', 'Automotive',
  'Pet Products', 'Education', 'Finance & Fintech', 'Other',
];

const MARKETS = [
  'Gen Z (18-24)', 'Millennials (25-40)', 'Gen X (41-56)',
  'Boomers (57+)', 'All Ages', 'B2B',
];

const field = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.4 } }),
};

export default function AnalyzePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    productName: '', category: '', targetMarket: '', price: '', description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = { ...form, price: parseFloat(form.price) };
      const res = await analyzeProduct(payload);
      navigate(`/result/${res.data._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isValid = form.productName && form.category && form.targetMarket && form.price;

  return (
    <div className={styles.page}>
      {/* Hero */}
      <motion.div
        className={styles.hero}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.heroTag}>// AI-POWERED ANALYSIS</div>
        <h1 className={styles.heroTitle}>
          Hunt the Next<br />
          <span className={styles.heroAccent}>Viral Product</span>
        </h1>
        <p className={styles.heroSub}>
          Enter your product details. Our AI analyzes trend signals,
          competition density, and market demand in seconds.
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        className={styles.form}
        onSubmit={handleSubmit}
        initial="hidden"
        animate="show"
      >
        <div className={styles.formGrid}>
          {/* Product Name */}
          <motion.div className={styles.fieldFull} custom={0} variants={field}>
            <label className={styles.label}>
              <Package size={14} /> Product Name
            </label>
            <input
              className={styles.input}
              placeholder="e.g. Smart Posture Corrector Pro"
              value={form.productName}
              onChange={set('productName')}
              required
              maxLength={100}
            />
          </motion.div>

          {/* Category */}
          <motion.div className={styles.field} custom={1} variants={field}>
            <label className={styles.label}>
              <Tag size={14} /> Category
            </label>
            <select className={styles.select} value={form.category} onChange={set('category')} required>
              <option value="">Select category</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </motion.div>

          {/* Target Market */}
          <motion.div className={styles.field} custom={2} variants={field}>
            <label className={styles.label}>
              <Users size={14} /> Target Market
            </label>
            <select className={styles.select} value={form.targetMarket} onChange={set('targetMarket')} required>
              <option value="">Select market</option>
              {MARKETS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </motion.div>

          {/* Price */}
          <motion.div className={styles.field} custom={3} variants={field}>
            <label className={styles.label}>
              <DollarSign size={14} /> Price (USD)
            </label>
            <input
              className={styles.input}
              type="number"
              placeholder="e.g. 49.99"
              value={form.price}
              onChange={set('price')}
              min="0"
              step="0.01"
              required
            />
          </motion.div>

          {/* Description */}
          <motion.div className={styles.fieldFull} custom={4} variants={field}>
            <label className={styles.label}>
              <FileText size={14} /> Description <span className={styles.optional}>(optional)</span>
            </label>
            <textarea
              className={styles.textarea}
              placeholder="Brief product description — improves AI accuracy..."
              value={form.description}
              onChange={set('description')}
              rows={3}
              maxLength={500}
            />
          </motion.div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              className={styles.error}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <AlertCircle size={14} />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="submit"
          className={`${styles.submitBtn} ${loading ? styles.loading : ''}`}
          disabled={!isValid || loading}
          custom={5}
          variants={field}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            <>
              <span className={styles.spinner} />
              Analyzing with AI...
            </>
          ) : (
            <>
              <Zap size={16} />
              Run Trend Analysis
            </>
          )}
        </motion.button>
      </motion.form>
    </div>
  );
}
