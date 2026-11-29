import styles from "./skills.module.css";
import {skills} from "./skillsList"

export default function SkillsBento() {
  return (
    <section className={styles.skillsSection} aria-labelledby="skills-title">

      <div className={styles.bentoGrid} role="list">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div key={skill.name} className={`${styles.bentoSection} ${styles[skill.vertSpan]} ${styles[skill.horizSpan]} flex-vert`}>
              {Icon ? (
                <Icon aria-hidden="true" className={styles.skillIcon} />
              ) : (
                <img src={skill.logo} alt="" className={styles.skillIcon} />
              )}
              <span className={styles.skillText}>{skill.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
