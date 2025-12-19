document.addEventListener('DOMContentLoaded', () => {
    const commentInput = document.getElementById('new-comment');
    const addCommentBtn = document.getElementById('add-comment-btn');
    const commentsList = document.getElementById('comments-list');
    const approveBtn = document.getElementById('approve-btn');
    const sendBackBtn = document.getElementById('send-back-btn');
    
    // Function to add a comment
    addCommentBtn.addEventListener('click', () => {
        const commentText = commentInput.value.trim();
        
        if (commentText) {
            // Create a new list item
            const newComment = document.createElement('li');
            newComment.textContent = '• ' + commentText;
            
            // Add to the list
            commentsList.appendChild(newComment);
            
            // Clear the input
            commentInput.value = '';
            
            alert('Comment added successfully!');
        } else {
            alert('Please write a comment before adding.');
        }
    });

    // Basic functional alerts for action buttons
    approveBtn.addEventListener('click', () => {
        alert('Document Approved!');
        // Add actual approval logic here (e.g., API call)
    });

    sendBackBtn.addEventListener('click', () => {
        if (commentInput.value.trim() === "") {
             alert('Please add a comment detailing the required revisions before sending back.');
        } else {
            alert('Document sent back for revision!');
            // Add actual send back logic here (e.g., API call)
        }
    });
});