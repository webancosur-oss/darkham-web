import Image from "next/image";

import styles from "./ProjectGallery.module.css";

interface ProjectGalleryProps {
  images: {
    src: string;
    alt: string;
  }[];
}

export default function ProjectGallery({
  images,
}: ProjectGalleryProps) {
  return (
    <section className={styles.gallery}>
      <div className={styles.heading}>
        <span>Galería</span>

        <span>
          {images.length.toString().padStart(2, "0")} imágenes
        </span>
      </div>

      <div className={styles.grid}>
        {images.map((image, index) => (
          <figure
            key={`${image.src}-${index}`}
            className={`${styles.item} ${
              index % 5 === 0
                ? styles.wide
                : index % 3 === 0
                  ? styles.tall
                  : ""
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              
              sizes="(max-width: 768px) 100vw, 70vw"
              className={styles.image}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}