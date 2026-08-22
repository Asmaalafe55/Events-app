import styles from './Skeleton.module.scss';

const SkeletonGrid = ({ count = 3 }) => (
  <div className={styles.grid}>
    {Array.from({ length: count }).map((_, index) => (
      <div className={styles.card} key={index}>
        <div className={styles.thumb} />
        <div className={styles.line} />
        <div className={`${styles.line} ${styles.short}`} />
      </div>
    ))}
  </div>
);

export default SkeletonGrid;
