// This file contains the JavaScript code for the Vino Vibe landing page.
// It includes functionality for event listeners and dynamic content updates.

document.addEventListener('DOMContentLoaded', () => {
    const wineList = document.getElementById('wine-list');
    
    const wines = [
        { name: 'Emillo', price: '$150', description: 'A smooth wine.', image: 'https://images.unsplash.com/photo-1658754491350-e620df293b48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJvc2UlMjB3aW5lfGVufDB8fDB8fHww' },
        { name: 'Perak', price: '$200', description: 'A soft and fruity red wine.', image: 'https://images.unsplash.com/photo-1710371387042-09b9b313f8e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1lcmxvdCUyMHdpbmV8ZW58MHx8MHx8fDA%3D' },
        { name: 'Merlot', price: '$250', description: 'A full-bodied red wine with rich flavors.', image: 'https://images.unsplash.com/photo-1552620896-a6ac30992d63?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { name: 'Ata Rangi', price: '$180', description: 'A red wine with a delicate flavor.', image: 'https://images.unsplash.com/photo-1597808384145-4c5d48759943?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBpbm90JTIwbm9pciUyMHdpbmV8ZW58MHx8MHx8fDA%3D' },
        { name: 'Sauvignon Blanc', price: '$170', description: 'A crisp and refreshing white wine.', image: 'https://images.unsplash.com/photo-1642189941430-7073f85d7140?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2F1dmlub24lMjBibGFuYyUyMHdpbmV8ZW58MHx8MHx8fDA%3D' }
    ];

    wines.forEach(wine => {
        const wineItem = document.createElement('div');
        wineItem.classList.add('wine-item');
        wineItem.innerHTML = `
            <img src="${wine.image}" alt="${wine.name}" class="wine-img">
            <h3>${wine.name}</h3>
            <p>${wine.description}</p>
            <span>${wine.price}</span>
        `;
        wineList.appendChild(wineItem);
    });

    // Signup form functionality
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for signing up for Vino Vibe updates!');
            signupForm.reset();
        });
    }

    // Learn More button functionality
    const learnMoreBtn = document.getElementById('learn-more-btn');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            window.location.href = "#about";
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting Vino Vibe! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // FAQ toggle functionality
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
        });
    });
});