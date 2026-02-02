// ==========================================
// SIDEBAR AND NAVIGATION
// ==========================================

// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const availabilityBtn = document.getElementById('availabilityBtn');

// Toggle Sidebar
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
}

// Toggle Availability
let isAvailable = true;
if (availabilityBtn) {
    availabilityBtn.addEventListener('click', function() {
        isAvailable = !isAvailable;
        if (isAvailable) {
            availabilityBtn.classList.remove('unavailable');
            availabilityBtn.innerHTML = '<i class="fas fa-toggle-on"></i><span class="status-text">Available</span>';
        } else {
            availabilityBtn.classList.add('unavailable');
            availabilityBtn.innerHTML = '<i class="fas fa-toggle-off"></i><span class="status-text">Unavailable</span>';
        }
    });
}

// Event Listeners
if (menuToggle) {
    menuToggle.addEventListener('click', toggleSidebar);
}

if (closeSidebar) {
    closeSidebar.addEventListener('click', toggleSidebar);
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar);
}

// Close sidebar on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    }
});

// ==========================================
// SAMPLE DATA
// ==========================================

const currentJob = {
    id: 'JOB-2401-045',
    title: 'Full Engine Service & Brake Replacement',
    vehicle: 'Toyota Camry 2020 - ABC 1234',
    customer: {
        name: 'Sarah Williams',
        phone: '+1 234-567-8901',
        initials: 'SW'
    },
    status: 'in-progress',
    progress: 65,
    tasks: [
        { id: 1, text: 'Engine oil replacement', completed: true },
        { id: 2, text: 'Oil filter replacement', completed: true },
        { id: 3, text: 'Air filter check and clean', completed: true },
        { id: 4, text: 'Brake pad replacement (front)', completed: false },
        { id: 5, text: 'Brake pad replacement (rear)', completed: false },
        { id: 6, text: 'Brake fluid check', completed: false },
        { id: 7, text: 'Final inspection and test drive', completed: false }
    ],
    startTime: new Date(Date.now() - 5075000) // Started 1 hour 24 minutes ago
};

const jobsQueue = [
    {
        id: 'JOB-2401-046',
        priority: 1,
        title: 'Tire Rotation & Alignment',
        vehicle: 'Honda Accord 2019',
        customer: 'John Anderson',
        estimatedTime: '45 min',
        scheduledTime: '02:00 PM'
    },
    {
        id: 'JOB-2401-047',
        priority: 2,
        title: 'AC Service & Inspection',
        vehicle: 'Ford F-150 2021',
        customer: 'Michael Brown',
        estimatedTime: '1.5 hrs',
        scheduledTime: '03:30 PM'
    },
    {
        id: 'JOB-2401-048',
        priority: 3,
        title: 'Battery Replacement',
        vehicle: 'BMW X5 2022',
        customer: 'Emily Davis',
        estimatedTime: '30 min',
        scheduledTime: '05:00 PM'
    },
    {
        id: 'JOB-2401-049',
        priority: 4,
        title: 'General Inspection',
        vehicle: 'Mercedes C-Class 2020',
        customer: 'David Martinez',
        estimatedTime: '1 hr',
        scheduledTime: '06:00 PM'
    }
];

const scheduleData = [
    {
        id: 1,
        time: '09:00 AM',
        title: 'Oil Change - Toyota Camry',
        description: 'Regular maintenance service',
        status: 'completed'
    },
    {
        id: 2,
        time: '11:00 AM',
        title: 'Brake Inspection - Honda Civic',
        description: 'Customer reported squeaking noise',
        status: 'completed'
    },
    {
        id: 3,
        time: '12:30 PM',
        title: 'Lunch Break',
        description: 'Break time',
        status: 'completed'
    },
    {
        id: 4,
        time: '01:00 PM',
        title: 'Engine Service - Toyota Camry',
        description: 'Full service and brake replacement',
        status: 'in-progress'
    },
    {
        id: 5,
        time: '02:00 PM',
        title: 'Tire Rotation - Honda Accord',
        description: 'Scheduled maintenance',
        status: 'upcoming'
    }
];

const partsData = [
    {
        id: 1,
        name: 'Brake Pads (Front)',
        quantity: '1 Set',
        status: 'delivered',
        job: 'JOB-2401-045'
    },
    {
        id: 2,
        name: 'Engine Oil Filter',
        quantity: '2 Units',
        status: 'approved',
        job: 'JOB-2401-046'
    },
    {
        id: 3,
        name: 'Air Filter',
        quantity: '1 Unit',
        status: 'pending',
        job: 'JOB-2401-047'
    },
    {
        id: 4,
        name: 'Battery - 12V 70Ah',
        quantity: '1 Unit',
        status: 'pending',
        job: 'JOB-2401-048'
    }
];

const earningsData = [
    {
        label: 'Completed Jobs',
        amount: '$3,240',
        icon: 'fa-check-circle'
    },
    {
        label: 'Bonus & Tips',
        amount: '$860',
        icon: 'fa-gift'
    },
    {
        label: 'Commission',
        amount: '$750',
        icon: 'fa-percentage'
    }
];

const reviewsData = [
    {
        id: 1,
        customer: 'John Anderson',
        rating: 5,
        comment: 'Excellent work! Very professional and quick service. Highly recommend John for any car repairs.',
        service: 'Oil Change',
        date: '1 hour ago',
        initials: 'JA'
    },
    {
        id: 2,
        customer: 'Michael Brown',
        rating: 5,
        comment: 'Great mechanic! Fixed my brake issue perfectly. Very knowledgeable and friendly.',
        service: 'Brake Repair',
        date: '3 hours ago',
        initials: 'MB'
    },
    {
        id: 3,
        customer: 'Emily Davis',
        rating: 4,
        comment: 'Good service overall. Took a bit longer than expected but the work quality is excellent.',
        service: 'Engine Diagnostics',
        date: '1 day ago',
        initials: 'ED'
    }
];

const historyData = [
    {
        date: 'Jan 26, 2026',
        jobId: 'JOB-2401-044',
        vehicle: 'Toyota Camry 2020',
        service: 'Oil Change',
        duration: '45 min',
        earnings: '$85',
        rating: 5
    },
    {
        date: 'Jan 26, 2026',
        jobId: 'JOB-2401-043',
        vehicle: 'Honda Civic 2019',
        service: 'Brake Inspection',
        duration: '1.2 hrs',
        earnings: '$120',
        rating: 5
    },
    {
        date: 'Jan 25, 2026',
        jobId: 'JOB-2401-042',
        vehicle: 'Ford Explorer 2021',
        service: 'Tire Replacement',
        duration: '2 hrs',
        earnings: '$180',
        rating: 4
    },
    {
        date: 'Jan 25, 2026',
        jobId: 'JOB-2401-041',
        vehicle: 'BMW 3 Series 2020',
        service: 'Engine Diagnostics',
        duration: '1.5 hrs',
        earnings: '$150',
        rating: 5
    },
    {
        date: 'Jan 24, 2026',
        jobId: 'JOB-2401-040',
        vehicle: 'Mercedes C-Class',
        service: 'AC Service',
        duration: '1 hr',
        earnings: '$110',
        rating: 4
    }
];

const performanceStats = [
    {
        label: 'Jobs Completed',
        value: '24'
    },
    {
        label: 'Avg. Rating',
        value: '4.9'
    },
    {
        label: 'Total Hours',
        value: '36.5'
    },
    {
        label: 'Efficiency',
        value: '95%'
    }
];

const skillsData = [
    { name: 'Engine Repair', level: 'Expert', icon: 'fa-cog' },
    { name: 'Brake Systems', level: 'Expert', icon: 'fa-stop-circle' },
    { name: 'Electrical Systems', level: 'Advanced', icon: 'fa-bolt' },
    { name: 'AC Service', level: 'Advanced', icon: 'fa-snowflake' },
    { name: 'Diagnostics', level: 'Expert', icon: 'fa-stethoscope' },
    { name: 'Tire Service', level: 'Advanced', icon: 'fa-circle' }
];

// ==========================================
// TIMER FUNCTIONALITY
// ==========================================

function updateCurrentTimer() {
    const timerElement = document.querySelector('#currentTimer span');
    if (!timerElement || !currentJob.startTime) return;

    const now = new Date();
    const elapsed = now - currentJob.startTime;

    const hours = Math.floor(elapsed / 3600000);
    const minutes = Math.floor((elapsed % 3600000) / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);

    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerElement.textContent = timeString;
}

// Update timer every second
setInterval(updateCurrentTimer, 1000);

// ==========================================
// RENDER FUNCTIONS
// ==========================================

// Render Current Job
function renderCurrentJob() {
    const container = document.getElementById('currentJobContent');
    if (!container) return;

    const tasksHtml = currentJob.tasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${task.text}</span>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="job-main-info">
            <div class="job-header">
                <div class="job-details">
                    <div class="job-id">${currentJob.id}</div>
                    <h3 class="job-title">${currentJob.title}</h3>
                    <div class="job-vehicle">
                        <i class="fas fa-car"></i>
                        ${currentJob.vehicle}
                    </div>
                </div>
                <span class="job-status ${currentJob.status}">In Progress</span>
            </div>
            
            <div class="job-progress">
                <div class="progress-header">
                    <span class="progress-label">Overall Progress</span>
                    <span class="progress-percentage">${currentJob.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${currentJob.progress}%"></div>
                </div>
                
                <div class="job-tasks">
                    ${tasksHtml}
                </div>
            </div>
        </div>
        
        <div class="job-sidebar">
            <div class="customer-info">
                <div class="customer-header">
                    <div class="customer-avatar">${currentJob.customer.initials}</div>
                    <div class="customer-details">
                        <div class="customer-name">${currentJob.customer.name}</div>
                        <div class="customer-phone">${currentJob.customer.phone}</div>
                    </div>
                </div>
                <div class="contact-buttons">
                    <button class="contact-btn" onclick="callCustomer()">
                        <i class="fas fa-phone"></i>
                        Call
                    </button>
                    <button class="contact-btn" onclick="messageCustomer()">
                        <i class="fas fa-comment"></i>
                        Message
                    </button>
                </div>
            </div>
            
            <div class="job-actions">
                <button class="action-btn primary" onclick="updateJobStatus()">
                    <i class="fas fa-sync"></i>
                    Update Status
                </button>
                <button class="action-btn success" onclick="completeJob()">
                    <i class="fas fa-check"></i>
                    Complete Job
                </button>
                <button class="action-btn secondary" onclick="pauseJob()">
                    <i class="fas fa-pause"></i>
                    Pause Job
                </button>
            </div>
        </div>
    `;
}

// Toggle Task Completion
function toggleTask(taskId) {
    const task = currentJob.tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;

        // Recalculate progress
        const completedTasks = currentJob.tasks.filter(t => t.completed).length;
        currentJob.progress = Math.round((completedTasks / currentJob.tasks.length) * 100);

        renderCurrentJob();
    }
}

// Render Jobs Queue
function renderJobsQueue() {
    const container = document.getElementById('jobsQueueList');
    if (!container) return;

    container.innerHTML = jobsQueue.map(job => `
        <div class="queue-job-item">
            <div class="queue-priority">${job.priority}</div>
            <div class="queue-job-details">
                <div class="queue-job-title">${job.title}</div>
                <div class="queue-job-meta">
                    <span class="queue-job-vehicle">
                        <i class="fas fa-car"></i>
                        ${job.vehicle}
                    </span>
                    <span class="queue-job-time">
                        <i class="fas fa-clock"></i>
                        ${job.scheduledTime}
                    </span>
                </div>
            </div>
            <button class="queue-job-action" onclick="startJob('${job.id}')">Start</button>
        </div>
    `).join('');

    // Update queue count
    const queueCountElement = document.getElementById('queueCount');
    if (queueCountElement) {
        queueCountElement.textContent = jobsQueue.length;
    }
}

// Render Schedule
function renderSchedule() {
    const container = document.getElementById('scheduleTimeline');
    if (!container) return;

    container.innerHTML = scheduleData.map(item => `
        <div class="schedule-item">
            <div class="schedule-time">
                <span class="schedule-hour">${item.time.split(' ')[0]}</span>
                <span class="schedule-period">${item.time.split(' ')[1]}</span>
            </div>
            <div class="schedule-details">
                <div class="schedule-title">${item.title}</div>
                <div class="schedule-description">${item.description}</div>
            </div>
            <span class="schedule-status ${item.status === 'in-progress' ? 'upcoming' : item.status}">
                ${item.status === 'in-progress' ? 'Current' : item.status}
            </span>
        </div>
    `).join('');
}

// Render Parts Requests
function renderParts() {
    const container = document.getElementById('partsList');
    if (!container) return;

    container.innerHTML = partsData.map(part => `
        <div class="part-item">
            <div class="part-header">
                <div class="part-name">${part.name}</div>
                <span class="part-status ${part.status}">${part.status}</span>
            </div>
            <div class="part-details">Quantity: ${part.quantity}</div>
            <div class="part-job">For: ${part.job}</div>
        </div>
    `).join('');
}

// Render Earnings
function renderEarnings() {
    const container = document.getElementById('earningsBreakdown');
    if (!container) return;

    container.innerHTML = earningsData.map(item => `
        <div class="earning-item">
            <div class="earning-label">
                <div class="earning-icon">
                    <i class="fas ${item.icon}"></i>
                </div>
                ${item.label}
            </div>
            <div class="earning-amount">${item.amount}</div>
        </div>
    `).join('');
}

// Render Reviews
function renderReviews() {
    const container = document.getElementById('reviewsList');
    if (!container) return;

    container.innerHTML = reviewsData.map(review => {
        const stars = Array(5).fill(0).map((_, i) =>
            `<i class="fas fa-star${i < review.rating ? '' : ' fa-star-o'}"></i>`
        ).join('');

        return `
            <div class="review-item">
                <div class="review-header">
                    <div class="review-customer">
                        <div class="review-avatar">${review.initials}</div>
                        <div class="review-customer-name">${review.customer}</div>
                    </div>
                    <div class="review-rating">${stars}</div>
                </div>
                <div class="review-text">${review.comment}</div>
                <div class="review-footer">
                    <span><i class="fas fa-wrench"></i> ${review.service}</span>
                    <span><i class="fas fa-clock"></i> ${review.date}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Render Job History
function renderHistory() {
    const tbody = document.getElementById('historyTableBody');
    if (!tbody) return;

    tbody.innerHTML = historyData.map(job => {
        const stars = Array(5).fill(0).map((_, i) =>
            `<i class="fas fa-star${i < job.rating ? '' : ' fa-star-o'}"></i>`
        ).join('');

        return `
            <tr>
                <td>${job.date}</td>
                <td class="job-id-cell">${job.jobId}</td>
                <td>${job.vehicle}</td>
                <td>${job.service}</td>
                <td>${job.duration}</td>
                <td><strong>${job.earnings}</strong></td>
                <td>
                    <div class="rating-cell">${stars}</div>
                </td>
            </tr>
        `;
    }).join('');
}

// Render Performance Stats
function renderPerformanceStats() {
    const container = document.getElementById('performanceStats');
    if (!container) return;

    container.innerHTML = performanceStats.map(stat => `
        <div class="performance-stat">
            <div class="performance-stat-label">${stat.label}</div>
            <div class="performance-stat-value">${stat.value}</div>
        </div>
    `).join('');
}

// Render Skills
function renderSkills() {
    const container = document.getElementById('skillsGrid');
    if (!container) return;

    container.innerHTML = skillsData.map(skill => `
        <div class="skill-item">
            <div class="skill-icon">
                <i class="fas ${skill.icon}"></i>
            </div>
            <div class="skill-info">
                <div class="skill-name">${skill.name}</div>
                <div class="skill-level">${skill.level}</div>
            </div>
        </div>
    `).join('');
}

// ==========================================
// CHART FUNCTIONALITY
// ==========================================

function createPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = 250;

    canvas.width = width;
    canvas.height = height;

    // Sample data for the week
    const data = [6, 5, 8, 7, 9, 6, 7];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const maxValue = Math.max(...data) * 1.2;

    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / data.length * 0.6;
    const barSpacing = chartWidth / data.length;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw bars
    ctx.fillStyle = '#4F46E5';
    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * chartHeight;
        const x = padding + index * barSpacing + (barSpacing - barWidth) / 2;
        const y = height - padding - barHeight;

        // Rounded rectangle
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, [8, 8, 0, 0]);
        ctx.fill();

        // Labels
        ctx.fillStyle = '#6B7280';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x + barWidth / 2, height - padding + 20);

        // Values
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 12px Inter';
        ctx.fillText(`${value}`, x + barWidth / 2, y - 10);

        ctx.fillStyle = '#4F46E5';
    });

    // Draw horizontal grid lines
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
}

// Polyfill for roundRect if not supported
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, width, height, radius) {
        if (typeof radius === 'number') {
            radius = [radius, radius, radius, radius];
        }
        this.moveTo(x + radius[0], y);
        this.lineTo(x + width - radius[1], y);
        this.arcTo(x + width, y, x + width, y + radius[1], radius[1]);
        this.lineTo(x + width, y + height - radius[2]);
        this.arcTo(x + width, y + height, x + width - radius[2], y + height, radius[2]);
        this.lineTo(x + radius[3], y + height);
        this.arcTo(x, y + height, x, y + height - radius[3], radius[3]);
        this.lineTo(x, y + radius[0]);
        this.arcTo(x, y, x + radius[0], y, radius[0]);
        this.closePath();
    };
}

// ==========================================
// QUICK ACTIONS
// ==========================================

function startBreak() {
    alert('Starting break timer...');
    showNotification('Break started. Timer will track your break time.', 'info');
}

function requestParts() {
    alert('Opening parts request form...');
}

function reportIssue() {
    alert('Opening issue report form...');
}

function viewEarnings() {
    alert('Opening detailed earnings report...');
}

function addSkill() {
    alert('Opening skill/certification form...');
}

function startJob(jobId) {
    showNotification(`Starting job ${jobId}...`, 'success');
    // Add logic to start the job
}

function callCustomer() {
    showNotification('Initiating call to customer...', 'info');
}

function messageCustomer() {
    showNotification('Opening message to customer...', 'info');
}

function updateJobStatus() {
    showNotification('Job status updated successfully!', 'success');
}

function completeJob() {
    if (confirm('Are you sure you want to mark this job as completed?')) {
        showNotification('Job completed successfully!', 'success');
        // Add logic to complete the job
    }
}

function pauseJob() {
    showNotification('Job paused. Timer stopped.', 'info');
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Show notification
function showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // Can be enhanced with a toast library
}

// Animate stats
function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');

    statValues.forEach(stat => {
        const text = stat.textContent;

        // Check if it's a number
        if (!isNaN(text)) {
            const target = parseInt(text);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 20);
        }
    });
}

// ==========================================
// INITIALIZE
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Render all sections
    renderCurrentJob();
    renderJobsQueue();
    renderSchedule();
    renderParts();
    renderEarnings();
    renderReviews();
    renderHistory();
    renderPerformanceStats();
    renderSkills();

    // Start timer
    updateCurrentTimer();

    // Create chart after a short delay to ensure canvas is properly sized
    setTimeout(createPerformanceChart, 100);

    // Recreate chart on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(createPerformanceChart, 200);
    });

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animate stats on load
    animateStats();
});

// Export functions for external use
window.mechanicDashboard = {
    toggleTask,
    startJob,
    callCustomer,
    messageCustomer,
    updateJobStatus,
    completeJob,
    pauseJob,
    startBreak,
    requestParts,
    reportIssue,
    viewEarnings,
    addSkill
};