import { SPONSORS } from '../data/sponsors';
import { useVisibility } from '../hooks/useVisibility';
import './SponsorMarquee.css';

export const SponsorMarquee = () => {
    const { ref, isVisible } = useVisibility<HTMLElement>();
    const trackClass = `marquee-track${isVisible ? '' : ' marquee-paused'}`;
    const midpoint = Math.ceil(SPONSORS.length / 2);
    const rows = [SPONSORS.slice(0, midpoint), SPONSORS.slice(midpoint)];

    return (
        <section className="marquee-section" ref={ref}>
            <div className="container marquee-header reveal">
                <h2 className="marquee-title text-shimmer">Proud Sponsors of Dushahra</h2>
                <p className="marquee-subtitle">Supported by our generous community partners</p>
            </div>

            <div className="marquee-container reveal reveal-delay-200" aria-label="Sponsor logos">
                <div className="marquee-row">
                    <div className={trackClass}>
                        {rows[0].map(sponsor => (
                            <img src={sponsor.imgUrl} alt={sponsor.name ? `${sponsor.name} logo` : ''} className="sponsor-logo" key={`row1-${sponsor.id}`} width="180" height="80" loading="lazy" decoding="async" />
                        ))}
                        {rows[0].map(sponsor => (
                            <img src={sponsor.imgUrl} alt="" className="sponsor-logo" key={`row1-dup-${sponsor.id}`} width="180" height="80" loading="lazy" decoding="async" aria-hidden="true" />
                        ))}
                    </div>
                </div>
                <div className="marquee-row">
                    <div className={`${trackClass} marquee-track-reverse`} aria-hidden="true">
                        {rows[1].map(sponsor => (
                            <img src={sponsor.imgUrl} alt="" className="sponsor-logo" key={`row2-${sponsor.id}`} width="180" height="80" loading="lazy" decoding="async" />
                        ))}
                        {rows[1].map(sponsor => (
                            <img src={sponsor.imgUrl} alt="" className="sponsor-logo" key={`row2-dup-${sponsor.id}`} width="180" height="80" loading="lazy" decoding="async" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
