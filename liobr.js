// libr.js

document.addEventListener('DOMContentLoaded', () => {

    // Yeh code wait karta hai ki poora HTML content load ho jaye, 
    // tabhi animation shuru karta hai.

    // GSAP ki madad se Page Reveal Animation with BLUR Effect
    gsap.fromTo(
        // Target elements: Header, Book Catalogue Section, Footer
        ['.main-header', '.catalogue-shelf', '.main-footer'], 
        
        // START state: elements will start from here
        { 
            opacity: 0,          // Invisible
            y: 30,               // 30 pixels niche se
            filter: 'blur(20px)' // Bahut zyada blurred
        }, 
        
        // END state: elements will animate to here
        { 
            opacity: 1,           // Fully visible
            y: 0,                 // Original position par
            filter: 'blur(0px)',  // Blur hat jayega (saaf)
            duration: 1.5,        // Dheere-dheere (1.5 seconds)
            ease: "power2.out",   
            stagger: 0.15         // Har element thode-thode gap par aayega
        }
    );
    
    // Yahan Book Card Hover ka code pehle tha, jo hata diya gaya hai.
    
});