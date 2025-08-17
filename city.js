document.addEventListener('DOMContentLoaded', function() {
    // This will be used later to dynamically load city data
    // For now, it's static as requested
    
    // Get city name from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const cityParam = urlParams.get('city');
    
    // If we have a city parameter, we could use it to fetch specific data
    if (cityParam) {
        console.log(`Loading data for ${cityParam}`);
        // In a real implementation, we would fetch city data here
    }
    
    // Initialize any animations
    ScrollReveal().reveal('.city-section', {
        delay: 200,
        distance: '50px',
        origin: 'bottom',
        interval: 100
    });
});