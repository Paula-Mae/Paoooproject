document.addEventListener('DOMContentLoaded', function() {
    const notificationsLink = document.querySelector('.nav-menu li.active a');
    
    // Example of a basic functional action:
    notificationsLink.addEventListener('click', function(e) {
        // In a real application, this would trigger an API call to refresh notifications
        console.log("Notifications link clicked. Attempting to refresh data...");
        // e.preventDefault(); // Uncomment this line if you don't want the link to follow its href="#"
    });

    // You can add a function here to dynamically load notification data:
    // function loadNotifications() {
    //     // Fetch data and insert it into the .notifications-list
    // }
    // loadNotifications();
});