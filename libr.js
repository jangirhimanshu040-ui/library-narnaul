// app.js file

window.addEventListener('DOMContentLoaded', () => {

    // GSAP Timeline ka use karke sequence define karte hain
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

    // 1. Logo Fade In (Same as before)
    tl.to('.preloader-logo', {
        opacity: 1,
        duration: 0.8,
        delay: 0.5 
    })

    // 2. Logo Fade Out and Scale (Same as before)
    .to('.preloader-logo', {
        opacity: 0,
        scale: 1.5,
        duration: 0.5
    })

    // 3. Preloader Fade Out (New: No slide, only fade)
    .to('.preloader', {
        opacity: 0, // Poora preloader fade out ho jayega
        duration: 1,
        onComplete: () => {
            // Animation khatam hone ke baad preloader ko DOM se hata do
            document.querySelector('.preloader').style.display = 'none';
        }
    }, "-=0.2") // Pichle step se thoda pehle shuru karo for smoothness

    // 4. Main Content Reveal (New: Blur and Fade Effect)
    .fromTo(['.main-header', '.hero-section', '.main-footer'], 
        { 
            opacity: 0, 
            filter: 'blur(20px)', // Shuru mein content bahut zyada blurred hoga
            visibility: 'hidden' 
        }, // Shuru ki state
        { 
            opacity: 1, 
            filter: 'blur(0px)', // Blur zero ho jayega (clear)
            visibility: 'visible',
            duration: 1.5, // Lambi duration for soft, cinematic reveal
            stagger: 0.2 // Elements thoda delay se aayein
        }, 
        "-=0.5" // Preloader ke fade out ke beech mein shuru karo
    );
});