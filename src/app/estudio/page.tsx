import StudioHero from "./components/StudioHero";
import StudioAbout from "./components/StudioAbout";
import StudioPeople from "./components/StudioPeople";
import StudioApproach from "./components/StudioApproach";
import styles from "./page.module.css";

export default function StudioPage() {
  return (
    <main className={styles.page}>
      <StudioHero />
      <StudioAbout />
      <StudioPeople />
      <StudioApproach />
    </main>
  );
}
