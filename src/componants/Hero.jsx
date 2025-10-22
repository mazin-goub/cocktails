import { useEffect } from "react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import React from "react";

// Register the SplitText plugin
gsap.registerPlugin(SplitText);

export default function Hero() {
    useEffect(() => {
        // Ensure the DOM is ready before applying GSAP animations
        const heroSplit = new SplitText('.title', { type: 'chars, words' });
        const paragraphSplit = new SplitText('.subtitle', { type: 'lines' });

        // Add a class to each character for styling
        heroSplit.chars.forEach((char) => {
            char.classList.add('text-gradient');
        });

        gsap.from(heroSplit.chars, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,

        });

        gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 0.8,
        });

        gsap.timeline(
            {
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,

                },
            }
        )
        .to('.right-leaf', { y: 200, }, 0)
        .to('.left-leaf', { y: -200, }, 0)

        // Clean up SplitText instance on component unmount
        return () => {
            heroSplit.revert();
        };
    }, []);

    return (
        <>
            <section id="hero" className="noisy">
                <h1 className="title">
                    MOJITO
                </h1>

                <img src="/images/hero-left-leaf.png" alt="Left Leaf" className="left-leaf" />
                <img src="/images/hero-right-leaf.png" alt="Right Leaf" className="right-leaf" />

                <div className="body">
                    <div className="content">
                        <div className="space-y-5 hidden md:block">
                            <p>Cool. Crisp. Classic.</p>
                            <p className="subtitle">
                                Sip the Spirit
                                <br />
                                of Summer
                            </p>
                        </div>
                        <p className="view-cocktails">
                            <div className="subtitle">
                                Every cocktail on our menu is a blend of premium ingredients, creative flair, and timeless recipes — designed to delight your senses.
                            </div>
                            <a href="#cocktails">
                                View Cocktails
                            </a>
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}