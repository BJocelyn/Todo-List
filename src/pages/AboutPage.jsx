import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <main className={styles.aboutPage}>
      <h2 className={styles.title}>About Todo List</h2>

      <p className={styles.introduction}>
        Todo List is an application that helps users organize,
        manage, and keep track of their daily tasks.
      </p>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>App Features</h3>

        <ul className={styles.list}>
          <li>Create new tasks.</li>
          <li>Edit existing tasks.</li>
          <li>Mark tasks as completed.</li>
          <li>Sort and filter tasks.</li>
          <li>Manage tasks with user authentication.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Technologies Used</h3>

        <ul className={styles.list}>
          <li>
            <strong>React:</strong> A JavaScript library for
            building user interfaces.
          </li>

          <li>
            <strong>React Router:</strong> A library for
            navigation between pages.
          </li>

          <li>
            <strong>Vite:</strong> A development tool that
            provides a fast development environment.
          </li>
        </ul>
      </section>
    </main>
  );
}

export default AboutPage;