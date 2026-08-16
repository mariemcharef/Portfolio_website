import React, { useState } from "react";
import styles from "./ProjectCard.module.css";

export const ProjectCard = ({ p: { title, images, description, skills, source, links } }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className={styles.container}>
      <div className={styles.imageWrapper}>
        <img
          src={images[currentImageIndex]}
          alt={`${title} - Image ${currentImageIndex + 1}`}
          className={styles.image}
          onClick={() => setIsZoomed(true)}
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              className={styles.navButton}
              aria-label="Previous project image"
            >
              &#8249;
            </button>
            <button
              type="button"
              onClick={nextImage}
              className={styles.navButton}
              style={{ right: "10px" }}
              aria-label="Next project image"
            >
              &#8250;
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className={styles.dots}>
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentImageIndex(idx)}
              className={`${styles.dot} ${
                idx === currentImageIndex ? styles.activeDot : ""
              }`}
              aria-label={`Go to image ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Zoomed Modal */}
      {isZoomed && (
        <div className={styles.modal} onClick={() => setIsZoomed(false)}>
          <img
            src={images[currentImageIndex]}
            alt={`${title} enlarged preview`}
            className={styles.zoomedImage}
          />
        </div>
      )}

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>

      <ul className={styles.skills}>
        {skills.map((s, id) => (
          <li key={id} className={styles.skill}>
            {s}
          </li>
        ))}
      </ul>

      <div className={styles.links}>
        {source && (
          <a
            href={source}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source
          </a>
        )}
        {links && (
          links.map((link, index) => (
          <a
            key={`${title}-link-${index}`}
            href={link}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Link
          </a>))
        )}
      </div>
    </div>
  );
};
