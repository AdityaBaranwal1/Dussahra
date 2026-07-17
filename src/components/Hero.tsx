import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

import { useVisibility } from '../hooks/useVisibility';
import { EVENT_INFO } from '../data/event-info';
import { BowArrowIcon } from './icons/CulturalIcons';
import './Hero.css';

const RamasArrow = lazy(() => import('../game/RamasArrow/RamasArrow'));

gsap.registerPlugin(SplitText);

/**
 * Hero background slideshow — "Glass Plate" treatment.
 * Full-bleed photos breathe behind a frosted dark-glass card that guarantees
 * text contrast whether the slide behind is dark or pale.
 *
 * To swap in the real client photos: drop the files in `public/images/` and
 * edit this array (objectPosition tunes the crop focal point per image).
 */
const HERO_SLIDES = [
    { src: '/images/herobgv3.webp', position: 'center 20%', alt: 'Dushahra festival celebration' },
    { src: '/images/ram-leela.jpg', position: 'center 30%', alt: 'Ram Leela performance' },
    { src: '/images/cultural-programs.jpg', position: 'center 35%', alt: 'Cultural programs on stage' },
];

const SLIDE_INTERVAL_MS = 5000;

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const Hero = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0, hours: 0, minutes: 0, seconds: 0
    });

    const [current, setCurrent] = useState(0);
    // Bumped on manual navigation so the autoplay interval restarts cleanly.
    const [navNonce, setNavNonce] = useState(0);

    const [gameOpen, setGameOpen] = useState(false);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const taglineRef = useRef<HTMLParagraphElement>(null);
    const editionRef = useRef<HTMLSpanElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const { ref: heroVisRef, isVisible } = useVisibility<HTMLElement>();

    // Gate the countdown interval — only tick when hero is visible
    useEffect(() => {
        const targetDate = new Date(EVENT_INFO.targetDateISO).getTime();

        if (!isVisible) return;

        const tick = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000)
                });
            }
        };

        tick(); // immediate tick on becoming visible
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, [isVisible]);

    // Slideshow autoplay — paused when offscreen or when reduced motion is preferred
    useEffect(() => {
        if (!isVisible || prefersReducedMotion() || HERO_SLIDES.length < 2) return;

        const id = setInterval(() => {
            setCurrent(c => (c + 1) % HERO_SLIDES.length);
        }, SLIDE_INTERVAL_MS);
        return () => clearInterval(id);
    }, [isVisible, navNonce]);

    const goToSlide = (i: number) => {
        setCurrent(i);
        setNavNonce(n => n + 1); // restart the autoplay timer from this slide
    };

    // C2: SplitText character reveal on hero title
    useEffect(() => {
        if (!titleRef.current) return;

        let ctx = gsap.context(() => {
            const split = new SplitText(titleRef.current, {
                type: 'chars',
                charsClass: 'hero-char',
            });

            gsap.set(split.chars, { opacity: 0, y: 50 });

            const tl = gsap.timeline({ delay: 0.3 });

            tl.from(editionRef.current, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: 'power3.out',
            });

            tl.to(split.chars, {
                opacity: 1,
                y: 0,
                stagger: 0.04,
                duration: 0.6,
                ease: 'power3.out',
            }, '-=0.3');

            tl.from(taglineRef.current, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: 'power2.out',
            }, '-=0.1');

            tl.from(subtitleRef.current, {
                opacity: 0,
                y: 15,
                duration: 0.6,
                ease: 'power2.out',
            }, '-=0.4');
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="hero-container" ref={heroVisRef}>
            {/* Full-bleed photo slideshow */}
            <div className="hero-slideshow" aria-hidden="true">
                {HERO_SLIDES.map((slide, i) => (
                    <div
                        key={slide.src}
                        className={`hero-slide${i === current ? ' is-active' : ''}${isVisible ? '' : ' hero-slide-paused'}`}
                    >
                        <img
                            src={slide.src}
                            alt=""
                            loading={i === 0 ? 'eager' : 'lazy'}
                            fetchPriority={i === 0 ? 'high' : 'low'}
                            decoding="async"
                            style={{ objectPosition: slide.position }}
                        />
                    </div>
                ))}
            </div>
            {/* Soft vignette — lets the photos breathe instead of a heavy scrim */}
            <div className="hero-vignette"></div>

            <div className="hero-content container">
                {/* Frosted dark-glass plate: guarantees text contrast over any slide */}
                <div className="hero-glass">
                    <span ref={editionRef} className="hero-edition">{EVENT_INFO.editionLabel}</span>
                    <h1 ref={titleRef} className="hero-title">Dushahra 2026</h1>
                    <p ref={taglineRef} className="hero-tagline">The Night of Triumph</p>
                    <p ref={subtitleRef} className="hero-subtitle">October 10th 2026 | Edison, New Jersey</p>
                    <p className="hero-rain-date">Rain Date: {EVENT_INFO.rainDate}</p>

                    <div className="hero-ctas">
                        <Link to="/booth-booking" className="btn btn-primary hero-btn btn-ripple btn-glow">Book a Booth</Link>
                        <Link to="/events" className="btn btn-secondary hero-btn hero-btn-outline btn-ripple">View Schedule</Link>
                    </div>

                    <button
                        className="hero-game-link"
                        onClick={() => setGameOpen(true)}
                    >
                        <BowArrowIcon size={16} />
                        <span>Play Rama's Arrow</span>
                    </button>

                    <div className="countdown-container" aria-live="polite" aria-label="Countdown to Dushahra 2026">
                        <div className="countdown-box">
                            <span className="countdown-num">{timeLeft.days}</span>
                            <span className="countdown-label">Days</span>
                        </div>
                        <div className="countdown-box">
                            <span className="countdown-num">{timeLeft.hours}</span>
                            <span className="countdown-label">Hours</span>
                        </div>
                        <div className="countdown-box">
                            <span className="countdown-num">{timeLeft.minutes}</span>
                            <span className="countdown-label">Mins</span>
                        </div>
                        <div className="countdown-box">
                            <span className="countdown-num">{timeLeft.seconds}</span>
                            <span className="countdown-label">Secs</span>
                        </div>
                    </div>
                </div>

                {gameOpen && (
                    <Suspense fallback={null}>
                        <RamasArrow onClose={() => setGameOpen(false)} />
                    </Suspense>
                )}
            </div>

            {/* Slide navigation dots */}
            <div className="hero-dots" role="tablist" aria-label="Choose hero slide">
                {HERO_SLIDES.map((slide, i) => (
                    <button
                        key={slide.src}
                        className={`hero-dot${i === current ? ' is-active' : ''}`}
                        onClick={() => goToSlide(i)}
                        role="tab"
                        aria-selected={i === current}
                        aria-label={`Show slide ${i + 1}: ${slide.alt}`}
                        tabIndex={i === current ? 0 : -1}
                    />
                ))}
            </div>
        </section>
    );
};
