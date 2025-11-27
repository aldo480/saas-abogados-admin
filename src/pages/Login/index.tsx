import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Login.module.css";
import { svg } from "../../hooks/useSvg";
import { motion } from "framer-motion";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const icon = svg();
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleGoogleLogin = () => {
    login();
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.hero}>
          <div className={styles.badge}>
            <icon.balanza width={"2rem"} height={"2rem"} />
            <span>Para Abogados Profesionales</span>
          </div>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Deja de perder clientes por tener herramientas{" "}
            <span className={styles.highlight}>desconectadas</span>
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Sitio web + Gestión de citas + Analíticas. Todo sincronizado en un
            solo lugar. Para profesionales independientes que toman en serio su
            práctica.
          </motion.p>

          <motion.button
            className={styles.ctaButton}
            onClick={handleGoogleLogin}
            aria-label="Iniciar sesión con Google"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <svg
              className={styles.googleIcon}
              viewBox="0 0 24 24"
              width="20"
              height="20"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Comenzar con Google
          </motion.button>

          <p className={styles.disclaimer}>
            Gratis durante los primeros 30 días. Sin tarjeta de crédito
            requerida.
          </p>
        </div>

        <div className={styles.features}>
          <motion.div
            className={styles.feature}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className={styles.featureIcon}>
              <icon.articulos width={"5rem"} height={"5rem"} fill="#fff" />
            </div>
            <h3>Blog Profesional</h3>
            <p>
              Publica artículos y comparte tu expertise con clientes potenciales
            </p>
          </motion.div>

          <motion.div
            className={styles.feature}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={styles.featureIcon}>
              <icon.calendario2 width={"5rem"} height={"5rem"} fill="#fff" />
            </div>
            <h3>Gestión de Citas</h3>
            <p>
              Controla tu agenda y las reuniones con tus clientes de forma
              eficiente
            </p>
          </motion.div>

          <motion.div
            className={styles.feature}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={styles.featureIcon}>
              <icon.analiticas width={"5rem"} height={"5rem"} fill="#fff" />
            </div>
            <h3>Analíticas</h3>
            <p>
              Monitorea el rendimiento de tu sitio web y toma decisiones
              informadas
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
