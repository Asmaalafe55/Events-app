import styles from './Banner.module.scss';
import images from '../../public/images/images';

const Banner = ({ start, end, reverse = false }) => {
  const sectionStyle = reverse ? styles.move_reverse : styles.move;

  return (
    <div className={styles.inner} dir="ltr">
      <div
        className={styles.wrapper}
        style={{
          transform: reverse ? 'translateX(-200%)' : undefined,
        }}
      >
        {[0, 1, 2].map((copy) => (
          <section className={sectionStyle} key={copy}>
            {images.slice(start, end).map((image, i) => (
              <img
                key={`${copy}-${i}`}
                src={image.src || image}
                width={150}
                height={150}
                alt={`event-${i}`}
              />
            ))}
          </section>
        ))}
      </div>
    </div>
  );
};

export { Banner };
