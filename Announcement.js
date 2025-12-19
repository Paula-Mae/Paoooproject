/*document.addEventListener('DOMContentLoaded', function() {
    // 1. I-highlight ang "Announcements" link
    const activeLink = document.getElementById('announcements-link');
    if (activeLink) {
        activeLink.classList.add('active'); 
    }

    / 2. Mag-set up ng event listener para sa "Forward" button
    const forwardButtons = document.querySelectorAll('.forward-button');
    forwardButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Ito ay isang simpleng pop-up na magpapahiwatig na na-forward na ang announcement
            alert("Announcement successfully forwarded!"); 
            console.log("Announcement forwarded.");
        });
    });
});
*/





document.addEventListener('DOMContentLoaded', function() {
    // 1. I-highlight ang "Announcements" link
    const activeLink = document.getElementById('announcements-link');
    if (activeLink) {
        activeLink.classList.add('active'); 
    }

    // 2. Mag-set up ng event listener para sa "Forward" button
    const forwardButtons = document.querySelectorAll('.forward-button');
    forwardButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Ito ay isang simpleng pop-up na magpapahiwatig na na-forward na ang announcement
            alert("Announcement successfully forwarded!"); 
            console.log("Announcement forwarded.");
        });
    });
});