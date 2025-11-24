import  styles  from './home.module.css';
import { Link } from "react-router-dom";
import { svg } from '../../hooks/useSvg';
import fakeApi from './fakeApi';
import { motion } from "framer-motion";

export default function Home() {
    const navLinks = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "Agendar Cita", path: "/appointments" },
    ];
    const pageVariants = {
        initial: { opacity: 0, y: 20 },
        in: { opacity: 1, y: 0 },
        out: { opacity: 0, y: -20 },
    };
    const Icon = svg();
  const { informacionPersonal } = fakeApi();
  return (
    <div className={styles.background}>
        <header className={`${styles.header}`}>
            <nav className={styles.nav}>
                <div className={styles.links}>
                <Link to={"/"} className={styles.links}>
                    <Icon.balanza width={"2rem"} height={"2rem"} className={styles.slideInLeft} />
                    <h3 className={`${styles.link} ${styles.flipIn}`}
                    >Pagina de abogados</h3>
                </Link>
                </div>
                <div className={styles.links}>
                {
                    navLinks.map((link) => (
                        <Link 
                        key={link.name}
                        to={link.path}
                        className={styles.link}    
                        >
                        {link.name}
                        </Link>
                    ))
                }
                </div>
                <div className={styles.links}>
                <Link to={"/"}>
                    <button className={`${styles.link} ${styles.button}`}
                    >Pagina de abogados</button>
                </Link>
                </div>
            </nav>
        </header>    
        <section className={styles.container}>
            <div className={styles.welcome}>
                <div>
                    <p className={`${styles.dominio}`}>@dominioImperioMental</p>
                </div>
                <div className={`${styles.portada}`}>
                    <h2 > 
                     Deja de perder clientes por tener herramientas desconectadas
                    </h2>
                    <p>Sitio web + Gestión de citas + Analíticas. Todo sincronizado, todo en un lugar. Para profesionales independientes que toman en serio su práctica.</p>
                </div>
            </div>

            <div className={styles.areas} >
                <div className={styles.linea}></div>
                <div className={styles.texto}>
                <h2>Areas</h2>
                </div>
                <div className={styles.linea}></div>
            </div>

            <section className={styles.containerPersonal}>
             {
                informacionPersonal.map((api, index) => (
                    <motion.div 
                    className={styles.areaInformacion} key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ 
                        duration: 0.5, 
                        delay: Math.min(index * 0.15, 0.6) // Máximo 0.6s de delay
                    }}
                    >
                        <div className={styles.circulo}>
                        {api.svg}
                        </div>
                        <h4 className={styles.titulo}>{api.titulo}</h4>
                    </motion.div>
                ))
             }
            </section>

            </section>

    </div>
  );
}
