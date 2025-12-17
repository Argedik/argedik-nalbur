import { TimelineStep } from "@/types/content";
import styles from "./timeline.module.scss";

type TimelineProps = {
  steps: TimelineStep[];
};

const Timeline = ({ steps }: TimelineProps) => (
  <section className={styles.section} id="surec">
    <header>
      <p className={styles.eyebrow}>Çalışma planı</p>
      <h2>Boyadan dijital rapora kadar</h2>
    </header>
    <div className={styles.timeline}>
      {steps.map((step) => (
        <article key={step.title}>
          <div>
            <h3>{step.title}</h3>
            <span>{step.duration}</span>
          </div>
          <p>{step.detail}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Timeline;
