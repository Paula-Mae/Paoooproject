document.addEventListener('DOMContentLoaded', () => {
    // Sample Data (Matching the data shown in the image and adding more for functionality)
    const proposals = [
        {
            title: "Proposal Title", // Matching the image
            submitter: "Jake Sy", // Matching the image
            department: "IT", // Matching the image
            status: "Pending Evaluation", // Matching the image
            revision: 0, // Matching the image
            isSample: true // Flag to apply the specific row styling
        },
        {
            title: "Development of AI Chatbot",
            submitter: "Maria Reyes",
            department: "Engineering",
            status: "Approved",
            revision: 2,
            isSample: false
        },
        {
            title: "Study on Local Flora",
            submitter: "Dr. Santos",
            department: "Science",
            status: "Under Revision",
            revision: 5,
            isSample: false
        },
        {
            title: "New Network Security Protocol",
            submitter: "Ken Chavez",
            department: "IT",
            status: "Pending Evaluation",
            revision: 1,
            isSample: false
        }
    ];

    const tableBody = document.querySelector('#proposals-table tbody');

    // Function to render the table rows
    window.renderProposals = function(data) {
        tableBody.innerHTML = ''; // Clear existing rows

        data.forEach(proposal => {
            const row = tableBody.insertRow();
            
            // Apply specific class for the first row from the image
            if (proposal.isSample) {
                row.classList.add('sample-data');
            }

            row.insertCell().textContent = proposal.title;
            row.insertCell().textContent = proposal.submitter;
            row.insertCell().textContent = proposal.department;
            row.insertCell().textContent = proposal.status;
            row.insertCell().textContent = proposal.revision;
            
            // Action Cell
            const actionCell = row.insertCell();
            actionCell.innerHTML = `
                <a href="#">[View]</a>
                <a href="#">[Comments]</a>
            `;
        });
    }

    // Function to handle Search and Filter
    window.filterProposals = function() {
        const searchText = document.getElementById('search-input').value.toLowerCase();
        const departmentFilter = document.getElementById('filter-department').value;

        const filteredData = proposals.filter(proposal => {
            const matchesSearch = 
                proposal.title.toLowerCase().includes(searchText) ||
                proposal.submitter.toLowerCase().includes(searchText) ||
                proposal.status.toLowerCase().includes(searchText);

            const matchesDepartment = departmentFilter === 'All' || proposal.department === departmentFilter;

            return matchesSearch && matchesDepartment;
        });

        renderProposals(filteredData);
    }

    // Initial render of the data
    renderProposals(proposals);
});