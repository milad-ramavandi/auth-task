import Button from "@/components/button";
import styles from "./page.module.scss";

const HomePage = () => {
  return (
    <main className={`${styles.container}`}>
      <p>Wellcome to auth task</p>
      <Button label="Go to Login" href="/auth" />
    </main>
  );
};

export default HomePage;
