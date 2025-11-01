import styles from "./index.module.scss";
import { SaasPro } from "@imperiohub/ui";
export default function Home() {
  return (
    <section className={styles.root}>
      <SaasPro.Home
        title="titulo"
        text="texto de prueba texto de prue batexto de prueba "
        button={{
          text: "crear",
          onClick: () => {
            console.log("crear cuenta");
            window.location.href = "http://localhost:3000/api/auth/google";
          },
        }}
      />
    </section>
  );
}
