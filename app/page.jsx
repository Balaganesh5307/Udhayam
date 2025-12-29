import styles from './home.module.css'
import PrizesSection from '../components/PrizesSection'
import MagicalStars from '../components/MagicalStars'
import MagicalCursor from '../components/MagicalCursor'
import CountdownTimer from '../components/CountdownTimer'

export default function Home() {
  // Target date for UDHAYAM '26 - March 6th 2026
  const eventDate = '2026-03-06T09:00:00'

  return (
    <main className={styles.main}>
      <MagicalCursor />
      <MagicalStars />
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navLogo}>
          <div className={styles.logoCircle}></div>
          <span className={styles.navBrand}>UDHAYAM</span>
        </div>

        <div className={styles.navLinks}>
          <a href="#" className={styles.navLink}>Home</a>
          <a href="#" className={styles.navLink}>Events</a>
          <a href="#" className={styles.navLink}>Schedule</a>
          <a href="#" className={styles.navLink}>Contact</a>
        </div>

        <div className={styles.navActions}>
          <button className={styles.signInBtn}>Sign In</button>
          <button className={styles.getStartedBtn}>Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.subLabel}>KIT-CBE</div>

        <h1 className={styles.heroTitle}>UDHAYAM</h1>

        <div className={styles.heroYear}>2 K 2 6</div>

        <div className={styles.heroDate}>
          MARCH 5TH – 6TH
        </div>
      </section>

      {/* Magical Wand Divider */}
      <div className={styles.wandDivider}>
        <img src="/magic wand.png" alt="Magical Wand Divider" className={styles.wandDividerImage} />
      </div>

      {/* Guess the Guest Section */}
      <section className={styles.guestSection}>
        <h2 className={styles.guestTitle}>GUESS THE GUEST ?</h2>

        <div className={styles.guestContainer}>
          <div className={styles.guestCard}>
            <img src="/guest_silhouette.png" alt="Mystery Guest 1" className={styles.guestImage} />
          </div>
          <div className={styles.guestCard}>
            <img src="/guest_silhouette.png" alt="Mystery Guest 2" className={styles.guestImage} />
          </div>
        </div>
      </section>

      {/* Magical Wand Divider */}
      <div className={styles.wandDivider}>
        <img src="/magic wand.png" alt="Magical Wand Divider" className={styles.wandDividerImage} />
      </div>

      {/* Prizes Section */}
      <PrizesSection />

      {/* Magical Wand Divider */}
      <div className={styles.wandDivider}>
        <img src="/magic wand.png" alt="Magical Wand Divider" className={styles.wandDividerImage} />
      </div>

      {/* Countdown Timer Section */}
      <CountdownTimer />
    </main>
  )
}