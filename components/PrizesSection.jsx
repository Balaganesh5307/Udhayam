"use client"
import { useState, useEffect } from 'react'
import styles from '../app/home.module.css'

export default function PrizesSection() {
    const [count, setCount] = useState(0)
    const targetAmount = 1000000

    const [isVisible, setIsVisible] = useState(false)

    // Money Counter Animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                }
            },
            { threshold: 0.1 } // Trigger when 10% visible
        )

        const section = document.getElementById('prizes-section')
        if (section) observer.observe(section)

        return () => {
            if (section) observer.unobserve(section)
        }
    }, [])

    useEffect(() => {
        if (!isVisible) return

        let startTime;
        const duration = 2000; // 2 seconds

        const animateParams = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            setCount(Math.floor(progress * targetAmount));

            if (progress < 1) {
                requestAnimationFrame(animateParams);
            }
        };

        requestAnimationFrame(animateParams);
    }, [isVisible]);

    // Generate random coins
    const coins = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 60 + 20}%`, // constrained to center
        delay: `${Math.random() * 2}s`,
        duration: `${Math.random() * 1 + 1}s`
    }));

    return (
        <section
            id="prizes-section"
            className={`${styles.prizesSection} ${isVisible ? styles.visible : ''}`}
        >
            <h2 className={styles.prizesTitle}>PRIZES WORTH</h2>

            <div className={styles.potWrapper}>
                {/* Falling Coins Removed */}

                <div className={styles.moneyCounter}>
                    ₹ {count.toLocaleString()}
                </div>
            </div>
        </section>
    )
}
