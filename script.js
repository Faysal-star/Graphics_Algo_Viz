// Graphics Algorithm Visualizations Configuration
// Add new visualizations to this array

const visualizations = [
    {
        name: "Bresenham's Line Algorithm",
        description: "Interactive visualization of Bresenham's line drawing algorithm for all 8 octants with step-by-step calculations.",
        folder: "Bresenhams_Line_Algorithm",
        status: "Active"
    }
    // Add more visualizations here as you create them
    // Example:
    // {
    //     name: "DDA Line Algorithm",
    //     description: "Digital Differential Analyzer line drawing algorithm.",
    //     folder: "DDA_Line_Algorithm",
    //     status: "Active"
    // }
];

// Render visualization cards
function renderVisualizations() {
    const vizList = document.getElementById('vizList');
    
    if (visualizations.length === 0) {
        vizList.innerHTML = '<p style="text-align: center; color: #999;">No visualizations available yet.</p>';
        return;
    }
    
    visualizations.forEach(viz => {
        const card = document.createElement('a');
        card.className = 'viz-card';
        card.href = `${viz.folder}/`;
        
        card.innerHTML = `
            <h3>${viz.name}</h3>
            <p>${viz.description}</p>
            <span class="status">${viz.status}</span>
        `;
        
        vizList.appendChild(card);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', renderVisualizations);
