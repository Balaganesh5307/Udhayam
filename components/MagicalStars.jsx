"use client"
import { useEffect, useState } from 'react'
import styles from '../app/home.module.css'

export default function MagicalStars() {
    const [stars, setStars] = useState([])
    const [dust, setDust] = useState([])
    const [shootingStar, setShootingStar] = useState(null)
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight
            const progress = Math.min(window.scrollY / totalHeight, 1)
            setScrollProgress(progress)
        }

        window.addEventListener('scroll', handleScroll)

        // Initial setup
        // Normal Stars
        const newStars = []
        for (let i = 0; i < 50; i++) {
            newStars.push({
                id: `star-${i}`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                size: `${Math.random() * 2 + 1}px`,
                delay: `${Math.random() * 3}s`,
                duration: `${Math.random() * 2 + 3}s`
            })
        }
        setStars(newStars)

        // Enchanted Dust
        const newDust = []
        for (let i = 0; i < 30; i++) {
            newDust.push({
                id: `dust-${i}`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                delay: `${Math.random() * 10}s`,
                duration: `${Math.random() * 10 + 10}s`
            })
        }
        setDust(newDust)

        // Shooting Star Loop
        const interval = setInterval(() => {
            setShootingStar({
                id: Date.now(),
                top: `${Math.random() * 50}%`, // Top half mostly
                left: `${Math.random() * 50}%`,
            })
            // Reset after animation
            setTimeout(() => setShootingStar(null), 2000)
        }, 6000) // Every 6 seconds

        return () => {
            window.removeEventListener('scroll', handleScroll)
            clearInterval(interval)
        }
    }, [])

    return (
        <>
            {/* 1. Night Base Layer (Deep Space) */}
            <div className={styles.nightOverlay} />

            {/* 2. Dawn Overlay (Bridge Layer: Purple/Pink) */}
            <div
                className={styles.dawnOverlay}
                style={{
                    // Peaks at 30% scroll, fades out by 60%
                    opacity: scrollProgress < 0.3
                        ? scrollProgress * 3.3 // 0 -> 1 
                        : Math.max(0, 1 - (scrollProgress - 0.3) * 3) // 1 -> 0
                }}
            />

            {/* 3. Day Overlay (Final Layer: Gold/Orange) */}
            <div
                className={styles.dayOverlay}
                style={{
                    // Starts fading in after 20%, full by 60%
                    opacity: Math.max(0, (scrollProgress - 0.2) * 1.5)
                }}
            />

            {/* 4. Cinematic Sun (Starts below horizon, rises smoothly) */}
            <div
                className={styles.sunContainer}
                style={{
                    top: '80%', // Starts deep below horizon
                    opacity: Math.min(scrollProgress * 3, 1), // Fades in quickly
                    transform: `
                        translate(-50%, -${Math.pow(scrollProgress, 0.8) * 100}vh) 
                        scale(${0.5 + scrollProgress * 0.5})
                    `, // Non-linear rise for dramatic effect
                }}
            >
                {/* Celestial Sun (Smooth, Ethereal, Magical) */}
                <div className={styles.celestialSun}>
                    <div className={styles.sunCore} />
                    <div className={styles.sunInnerGlow} />
                    <div className={styles.sunOuterGlow} />
                </div>

                {/* Cloud Silhouettes (Parallax) */}
                <div
                    className={styles.cloudSilhouette}
                    style={{ transform: `translateY(${scrollProgress * 200}px)` }}
                />
            </div>

            {/* 5. Stars (Fade Out Early) */}
            <div
                className={styles.starsContainer}
            >
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className={styles.star}
                        style={{
                            top: star.top,
                            left: star.left,
                            width: star.size,
                            height: star.size,
                            animationDelay: star.delay,
                            animationDuration: star.duration,
                            opacity: Math.max(1 - scrollProgress * 4, 0) // Fade out by 25% scroll (Dawn)
                        }}
                    />
                ))}

                {/* Dust turns from White (Star Dust) to Gold (Pollen) */}
                {dust.map((d) => (
                    <div
                        key={d.id}
                        className={styles.dust}
                        style={{
                            top: d.top,
                            left: d.left,
                            animationDelay: d.delay,
                            animationDuration: d.duration,
                            backgroundColor: scrollProgress > 0.2 ? '#ffd700' : '#fff', // Change closer to Dawn
                            boxShadow: scrollProgress > 0.2 ? '0 0 5px gold' : '0 0 5px white',
                            opacity: 0.8
                        }}
                    />
                ))}
                {shootingStar && (
                    <div
                        className={styles.shootingStar}
                        style={{
                            top: shootingStar.top,
                            left: shootingStar.left
                        }}
                    />
                )}
            </div>
        </>
    )
}
