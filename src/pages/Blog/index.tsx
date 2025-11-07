import { useNavigate } from "react-router-dom";
import styles from "./Blog.module.css";

export default function Blog() {
  const navigate = useNavigate();

  const handleNewArticle = () => {
    navigate("editor");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Blog</h1>
          <p className={styles.subtitle}>
            Crea y gestiona artículos para tu sitio web profesional
          </p>
        </div>
        <button className={styles.primaryButton} onClick={handleNewArticle}>
          <span className={styles.buttonIcon}>✍️</span>
          Nuevo Artículo
        </button>
      </header>

      <div className={styles.content}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📝</div>
          <h2>Aún no tienes artículos</h2>
          <p>Comienza a compartir tu conocimiento legal con tus clientes</p>
          <button className={styles.secondaryButton} onClick={handleNewArticle}>
            Crear tu primer artículo
          </button>
        </div>
      </div>
    </div>
  );
}
