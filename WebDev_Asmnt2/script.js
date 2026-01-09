// ---- Mobile Menu Toggle-----

document.addEventListener('DOMContentLoaded', function() {
    //Menu toggle for mobile 
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

 if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');

  
            // === Change icon 
            const icon = this.querySelector('i');

            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times'); 
             } else {
                icon.classList.remove('fa-times')
                icon.classList.add('fa-bars'); 
                }
            }); 
        }


// ======= Package Filtering ======== 

const filterButton = document.getElementById('filter-button');
const packagesContainer = document.getElementById('packages-container'); 
const noResults = document.getElementById('no-results');  

if (filterButton && packagesContainer) {
    filterButton.addEventListener('click',filterPackages); 



function filterPackages() {
    const destination = document.getElementById('destination').value; 
    const duration = document.getElementById('duration').value; 
    const price = document.getElementById('price').value; 



const packages = packagesContainer.querySelectorAll('.package-card');
        let visibleCount = 0; 
        
        packages.forEach(package => {
            const packageDest = package.getAttribute('data-dest');
            const packageDur = package.getAttribute('data-dur');
            const packagePrice = parseInt(package.getAttribute('data-price'));

            let show = true; 

//== Check destination filter 
            if (destination !== 'all' && packageDest !== destination) {
                show = false; 
            }

//== Check duraion filter 
              if (duration !== 'all' && packageDur !== duration) {
                show = false; 
            }
//== Check price filter 
              if (price !== 'all' && packagePrice > parseInt (price)) {
                show = false; 
            }
if (show) { 
    package.style.display = 'block'; 
    visibleCount++; 
} else { 
    package. style.display = 'none'; 
}
        }); 

        // Show "no results" message if needed
        if (visibleCount === 0 && noResults) {
            noResults.classList.remove('hidden');
        } else if (noResults) { 
            noResults.classList.add('hidden');
        }
      }
    }

    // == Booking from Calculation ==

    const bookingForm = document.getElementById('booking-form');
    const totalPriceElement = document.getElementById('total-price');
        if (bookingForm && totalPriceElement) {
            const basePrice = 899; 
        function updateTotalPrice() {
     const travelers = parseInt(document.getElementById ('travelers').value);
     const roomType = document.getElementById ('room-type').value; 

     let roomSurcharge = 0; 
     if (roomType === 'single') roomSurcharge = 150; 
     if (roomType === 'suite') roomSurcharge = 300; 

     const total = (basePrice + roomSurcharge) * travelers; 
     totalPriceElement.textContent = `£${total}`;  
     
    }

// == Update price when form changes 

document.getElementById('travelers').addEventListener('change',updateTotalPrice);
document.getElementById('room-type').addEventListener('change',updateTotalPrice);

// Handle from submission 
bookingForm.addEventListener ('submit', function(event) {
    event.preventDefault();

// Get form Values 
    const email = document.getElementById('email').value; 
    const phone = document.getElementById('phone').value;
// Simple Validation 
    if (!email.includes('@')) {
        alert('please enter a valid email address')
        return;
    }
    if (phone.length <10) {
        alert('Please enter a valid phone number')
        return; 
    }
// Show succes message 
    alert ('Booking request submitted! Our team will contact you within 24 hours to complete your booking.');

// Reset form (optional)
    bookingForm.reset();
    updateTotalPrice();
}); 

// == Initial price calculation 
updateTotalPrice(); 

}
//==== Smooth scrolling for anchor links ===

 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(event) {
            const href = this.getAttribute('href');

 // Only smooth scroll for actual anchor links, not page links
            if (href !== '#' && href.startsWith('#')) {
                event.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (navMenu && navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        const icon = menuToggle.querySelector('i');
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                   }
            }
        }
        });
    }); 


// === Package detail links === 
// This hanldes the 'View details' buttons to show different packages 

    const detailButtons = document.querySelectorAll('.book-button[href*="package-detail.html"]');
    detailButtons.forEach(button => {
        button.addEventListener('click', function(event){
            //Don't prevent default if we want to go to the page
        //The page will handle which package to show
            });
        });
});















            
    
    


      

            












    
    
     
   
