// Bresenham's Line Algorithm - All 8 Octants Implementation

const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');

const GRID_SIZE = 20;
const CELL_SIZE = canvas.width / GRID_SIZE;

// Octant preset examples
const octantPresets = {
    1: { x1: 2, y1: 3, x2: 17, y2: 9 },    // dx > 0, dy > 0, dx >= dy
    2: { x1: 3, y1: 2, x2: 9, y2: 17 },    // dx > 0, dy > 0, dy > dx
    3: { x1: 16, y1: 2, x2: 10, y2: 17 },  // dx < 0, dy > 0, |dy| > |dx|
    4: { x1: 17, y1: 3, x2: 2, y2: 9 },    // dx < 0, dy > 0, |dx| >= |dy|
    5: { x1: 17, y1: 16, x2: 2, y2: 10 },  // dx < 0, dy < 0, |dx| >= |dy|
    6: { x1: 16, y1: 17, x2: 10, y2: 2 },  // dx < 0, dy < 0, |dy| > |dx|
    7: { x1: 3, y1: 17, x2: 9, y2: 2 },    // dx > 0, dy < 0, |dy| > |dx|
    8: { x1: 2, y1: 16, x2: 17, y2: 10 }   // dx > 0, dy < 0, |dx| >= |dy|
};

// Octant descriptions
const octantDescriptions = {
    1: 'dx > 0, dy > 0, |dx| ≥ |dy| (gentle slope, right-up)',
    2: 'dx > 0, dy > 0, |dy| > |dx| (steep slope, right-up)',
    3: 'dx < 0, dy > 0, |dy| > |dx| (steep slope, left-up)',
    4: 'dx < 0, dy > 0, |dx| ≥ |dy| (gentle slope, left-up)',
    5: 'dx < 0, dy < 0, |dx| ≥ |dy| (gentle slope, left-down)',
    6: 'dx < 0, dy < 0, |dy| > |dx| (steep slope, left-down)',
    7: 'dx > 0, dy < 0, |dy| > |dx| (steep slope, right-down)',
    8: 'dx > 0, dy < 0, |dx| ≥ |dy| (gentle slope, right-down)'
};

// Octant characteristics for display
const octantCharacteristics = {
    1: { nature: 'Gentle Slope (0 ≤ m ≤ 1)', step: 'x++' },
    2: { nature: 'Steep Slope (m > 1)', step: 'y++' },
    3: { nature: 'Steep Slope (m < -1)', step: 'y++' },
    4: { nature: 'Gentle Slope (-1 ≤ m < 0)', step: 'x--' },
    5: { nature: 'Gentle Slope (0 ≤ m ≤ 1)', step: 'x--' },
    6: { nature: 'Steep Slope (m > 1)', step: 'y--' },
    7: { nature: 'Steep Slope (m < -1)', step: 'y--' },
    8: { nature: 'Gentle Slope (-1 ≤ m < 0)', step: 'x++' }
};

// Algorithm code for each octant
const algorithmCodes = {
    1: `// Octant 1: dx > 0, dy > 0, dx >= dy
dx = x2 - x1
dy = y2 - y1
p = 2*dy - dx

Plot(x1, y1)
for k = 0 to dx-1:
    x = x + 1
    if p < 0:
        p = p + 2*dy
    else:
        y = y + 1
        p = p + 2*dy - 2*dx
    Plot(x, y)`,

    2: `// Octant 2: dx > 0, dy > 0, dy > dx
dx = x2 - x1
dy = y2 - y1
p = 2*dx - dy

Plot(x1, y1)
for k = 0 to dy-1:
    y = y + 1
    if p < 0:
        p = p + 2*dx
    else:
        x = x + 1
        p = p + 2*dx - 2*dy
    Plot(x, y)`,

    3: `// Octant 3: dx < 0, dy > 0, |dy| > |dx|
dx = x2 - x1, dy = y2 - y1
p = 2*|dx| - dy

Plot(x1, y1)
for k = 0 to dy-1:
    y = y + 1
    if p < 0:
        p = p + 2*|dx|
    else:
        x = x - 1
        p = p + 2*|dx| - 2*dy
    Plot(x, y)`,

    4: `// Octant 4: dx < 0, dy > 0, |dx| >= |dy|
dx = x2 - x1, dy = y2 - y1
p = 2*dy - |dx|

Plot(x1, y1)
for k = 0 to |dx|-1:
    x = x - 1
    if p < 0:
        p = p + 2*dy
    else:
        y = y + 1
        p = p + 2*dy - 2*|dx|
    Plot(x, y)`,

    5: `// Octant 5: dx < 0, dy < 0, |dx| >= |dy|
dx = x2 - x1, dy = y2 - y1
p = 2*|dy| - |dx|

Plot(x1, y1)
for k = 0 to |dx|-1:
    x = x - 1
    if p < 0:
        p = p + 2*|dy|
    else:
        y = y - 1
        p = p + 2*|dy| - 2*|dx|
    Plot(x, y)`,

    6: `// Octant 6: dx < 0, dy < 0, |dy| > |dx|
dx = x2 - x1, dy = y2 - y1
p = 2*|dx| - |dy|

Plot(x1, y1)
for k = 0 to |dy|-1:
    y = y - 1
    if p < 0:
        p = p + 2*|dx|
    else:
        x = x - 1
        p = p + 2*|dx| - 2*|dy|
    Plot(x, y)`,

    7: `// Octant 7: dx > 0, dy < 0, |dy| > |dx|
dx = x2 - x1, dy = y2 - y1
p = 2*dx - |dy|

Plot(x1, y1)
for k = 0 to |dy|-1:
    y = y - 1
    if p < 0:
        p = p + 2*dx
    else:
        x = x + 1
        p = p + 2*dx - 2*|dy|
    Plot(x, y)`,

    8: `// Octant 8: dx > 0, dy < 0, |dx| >= |dy|
dx = x2 - x1, dy = y2 - y1
p = 2*|dy| - dx

Plot(x1, y1)
for k = 0 to dx-1:
    x = x + 1
    if p < 0:
        p = p + 2*|dy|
    else:
        y = y - 1
        p = p + 2*|dy| - 2*dx
    Plot(x, y)`
};

// Determine which octant a line belongs to
function getOctant(dx, dy) {
    if (dx > 0 && dy >= 0) {
        return Math.abs(dx) >= Math.abs(dy) ? 1 : 2;
    } else if (dx <= 0 && dy > 0) {
        return Math.abs(dy) > Math.abs(dx) ? 3 : 4;
    } else if (dx < 0 && dy <= 0) {
        return Math.abs(dx) >= Math.abs(dy) ? 5 : 6;
    } else { // dx >= 0 && dy < 0
        return Math.abs(dy) > Math.abs(dx) ? 7 : 8;
    }
}

// Bresenham's algorithm with step tracking
function bresenham(x1, y1, x2, y2) {
    const pixels = [];
    const steps = [];
    
    let dx = x2 - x1;
    let dy = y2 - y1;
    
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);
    
    const sx = dx > 0 ? 1 : dx < 0 ? -1 : 0;
    const sy = dy > 0 ? 1 : dy < 0 ? -1 : 0;
    
    let x = x1;
    let y = y1;
    
    // Initial point
    pixels.push({ x, y });
    
    if (absDx >= absDy) {
        // Gentle slope - step in x
        let p = 2 * absDy - absDx;
        const p0 = p;
        
        for (let k = 0; k < absDx; k++) {
            const prevP = p;
            const prevX = x;
            const prevY = y;
            
            x += sx;
            
            if (p < 0) {
                p = p + 2 * absDy;
            } else {
                y += sy;
                p = p + 2 * absDy - 2 * absDx;
            }
            
            pixels.push({ x, y });
            steps.push({
                k: k,
                pk: prevP,
                newPoint: `(${x}, ${y})`,
                pkNext: p
            });
        }
        
        return { pixels, steps, p0, dx, dy, absDx, absDy };
    } else {
        // Steep slope - step in y
        let p = 2 * absDx - absDy;
        const p0 = p;
        
        for (let k = 0; k < absDy; k++) {
            const prevP = p;
            const prevX = x;
            const prevY = y;
            
            y += sy;
            
            if (p < 0) {
                p = p + 2 * absDx;
            } else {
                x += sx;
                p = p + 2 * absDx - 2 * absDy;
            }
            
            pixels.push({ x, y });
            steps.push({
                k: k,
                pk: prevP,
                newPoint: `(${x}, ${y})`,
                pkNext: p
            });
        }
        
        return { pixels, steps, p0, dx, dy, absDx, absDy };
    }
}

// Draw the grid
function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid lines
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= GRID_SIZE; i++) {
        // Vertical lines
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, canvas.height);
        ctx.stroke();
        
        // Horizontal lines
        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(canvas.width, i * CELL_SIZE);
        ctx.stroke();
    }
    
    // Draw axis labels
    ctx.fillStyle = '#888';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    
    for (let i = 0; i < GRID_SIZE; i++) {
        // X labels
        ctx.fillText(i, (i + 0.5) * CELL_SIZE, canvas.height - 4);
        // Y labels
        ctx.fillText(GRID_SIZE - 1 - i, 8, (i + 0.5) * CELL_SIZE + 3);
    }
}

// Convert grid coordinates to canvas coordinates (Y is flipped)
function gridToCanvas(x, y) {
    return {
        x: x * CELL_SIZE,
        y: (GRID_SIZE - 1 - y) * CELL_SIZE
    };
}

// Draw a pixel on the grid
function drawPixel(x, y, color, isStart = false, isEnd = false) {
    const pos = gridToCanvas(x, y);
    
    ctx.fillStyle = color;
    ctx.fillRect(pos.x + 2, pos.y + 2, CELL_SIZE - 4, CELL_SIZE - 4);
    
    // Draw border for start/end points
    if (isStart || isEnd) {
        ctx.strokeStyle = isStart ? '#1e8449' : '#7d3c98';
        ctx.lineWidth = 2;
        ctx.strokeRect(pos.x + 2, pos.y + 2, CELL_SIZE - 4, CELL_SIZE - 4);
    }
}

// Draw the actual line
function drawActualLine(x1, y1, x2, y2) {
    const start = gridToCanvas(x1, y1);
    const end = gridToCanvas(x2, y2);
    
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    
    ctx.beginPath();
    ctx.moveTo(start.x + CELL_SIZE / 2, start.y + CELL_SIZE / 2);
    ctx.lineTo(end.x + CELL_SIZE / 2, end.y + CELL_SIZE / 2);
    ctx.stroke();
    
    ctx.setLineDash([]);
}

// Update the calculation table
function updateTable(steps) {
    const tbody = document.querySelector('#calcTable tbody');
    tbody.innerHTML = '';
    
    steps.forEach(step => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${step.k}</td>
            <td>${step.pk}</td>
            <td>${step.newPoint}</td>
            <td>${step.pkNext}</td>
        `;
        tbody.appendChild(row);
    });
}

// Update info panel
function updateInfo(x1, y1, x2, y2, result) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const octant = getOctant(dx, dy);
    const slope = dx !== 0 ? (dy / dx).toFixed(3) : '∞';
    const characteristics = octantCharacteristics[octant];
    
    // Update octant title section
    document.getElementById('octantTitle').textContent = `Octant ${octant}`;
    document.getElementById('slopeNature').textContent = characteristics.nature;
    document.getElementById('primaryStep').textContent = `Primary Step: ${characteristics.step}`;
    
    document.getElementById('octantNum').textContent = octant;
    document.getElementById('octantDesc').textContent = octantDescriptions[octant];
    document.getElementById('dxVal').textContent = dx;
    document.getElementById('dyVal').textContent = dy;
    document.getElementById('p0Val').textContent = result.p0;
    document.getElementById('slopeVal').textContent = slope;
    document.getElementById('algoOctant').textContent = octant;
    document.getElementById('algorithmCode').textContent = algorithmCodes[octant];
    
    // Update start and end point display
    document.getElementById('startX').textContent = x1;
    document.getElementById('startY').textContent = y1;
    document.getElementById('endX').textContent = x2;
    document.getElementById('endY').textContent = y2;
    
    // Update active preset button
    document.querySelectorAll('.preset').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.octant) === octant) {
            btn.classList.add('active');
        }
    });
}

// Main draw function
function draw() {
    const x1 = parseInt(document.getElementById('x1').value);
    const y1 = parseInt(document.getElementById('y1').value);
    const x2 = parseInt(document.getElementById('x2').value);
    const y2 = parseInt(document.getElementById('y2').value);
    
    // Validate inputs
    if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
        alert('Please enter valid coordinates');
        return;
    }
    
    // Clamp to grid
    const clamp = (v) => Math.max(0, Math.min(GRID_SIZE - 1, v));
    const cx1 = clamp(x1), cy1 = clamp(y1), cx2 = clamp(x2), cy2 = clamp(y2);
    
    // Run algorithm
    const result = bresenham(cx1, cy1, cx2, cy2);
    
    // Draw
    drawGrid();
    
    // Draw Bresenham pixels
    result.pixels.forEach((pixel, i) => {
        const isStart = i === 0;
        const isEnd = i === result.pixels.length - 1;
        
        if (isStart) {
            drawPixel(pixel.x, pixel.y, '#27ae60', true, false);
        } else if (isEnd) {
            drawPixel(pixel.x, pixel.y, '#9b59b6', false, true);
        } else {
            drawPixel(pixel.x, pixel.y, '#4a90d9');
        }
    });
    
    // Draw actual line
    drawActualLine(cx1, cy1, cx2, cy2);
    
    // Update UI
    updateTable(result.steps);
    updateInfo(cx1, cy1, cx2, cy2, result);
}

// Load preset
function loadPreset(octant) {
    const preset = octantPresets[octant];
    document.getElementById('x1').value = preset.x1;
    document.getElementById('y1').value = preset.y1;
    document.getElementById('x2').value = preset.x2;
    document.getElementById('y2').value = preset.y2;
    draw();
}

// Event listeners
document.getElementById('drawBtn').addEventListener('click', draw);

document.querySelectorAll('.preset').forEach(btn => {
    btn.addEventListener('click', () => {
        loadPreset(parseInt(btn.dataset.octant));
    });
});

// Allow Enter key to draw
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') draw();
    });
});

// Initial draw
draw();
