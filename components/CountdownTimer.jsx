"use client"
import { useState, useEffect } from 'react'
import styles from '../app/home.module.css'

export default function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    })

    useEffect(() => {
        // Target date: March 5th, 2026 at 9:00 AM
        const targetDate = new Date('2026-03-05T09:00:00').getTime()

        const updateCountdown = () => {
            const now = new Date().getTime()
            const difference = targetDate - now

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24))
                const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
                const seconds = Math.floor((difference % (1000 * 60)) / 1000)

                setTimeLeft({ days, hours, minutes, seconds })
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
            }
        }

        updateCountdown()
        const interval = setInterval(updateCountdown, 1000)

        return () => clearInterval(interval)
    }, [])

    const formatNumber = (num) => {
        return num.toString().padStart(2, '0')
    }

    return (
        <section className={styles.countdownSection}>
            <h2 className={styles.countdownTitle}>EVENT BEGINS IN</h2>
            
            <div className={styles.hourglassContainer}>
                {/* Glow behind hourglass */}
                <div className={styles.hourglassGlow}></div>
                
                {/* Ornate Hourglass */}
                <div className={styles.hourglass}>
                    {/* Top Chamber */}
                    <div className={styles.hourglassTop}>
                        <div className={styles.sandTop}></div>
                    </div>
                    
                    {/* Central Column with Countdown */}
                    <div className={styles.hourglassCenter}>
                        <div className={styles.countdownDisplay}>
                            <div className={styles.countdownNumber}>
                                {formatNumber(timeLeft.days)}
                            </div>
                            <div className={styles.countdownSeparator}>:</div>
                            <div className={styles.countdownNumber}>
                                {formatNumber(timeLeft.hours)}
                            </div>
                            <div className={styles.countdownSeparator}>:</div>
                            <div className={styles.countdownNumber}>
                                {formatNumber(timeLeft.minutes)}
                            </div>
                            <div className={styles.countdownSeparator}>:</div>
                            <div className={styles.countdownNumber}>
                                {formatNumber(timeLeft.seconds)}
                            </div>
                        </div>
                        <div className={styles.countdownLabels}>
                            <span>DAYS</span>
                            <span>HRS</span>
                            <span>MIN</span>
                            <span>SEC</span>
                        </div>
                    </div>
                    
                    {/* Bottom Chamber */}
                    <div className={styles.hourglassBottom}>
                        <div className={styles.sandBottom}></div>
                    </div>
                    
                    {/* Gemstones */}
                    <div className={`${styles.gemstone} ${styles.gemstone1}`}></div>
                    <div className={`${styles.gemstone} ${styles.gemstone2}`}></div>
                    <div className={`${styles.gemstone} ${styles.gemstone3}`}></div>
                    <div className={`${styles.gemstone} ${styles.gemstone4}`}></div>
                </div>
            </div>
        </section>
    )
}

