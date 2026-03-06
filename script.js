/* ===========================
   DISASTER DATA & SCHEMA
   =========================== */

// Core disaster data with safety instructions
const disasterDatabase = {
    EARTHQUAKE: {
        id: 'EARTHQUAKE',
        name: 'Earthquake',
        icon: '🔄',
        description: 'Sudden, violent shaking of the Earth',
        safetyActions: [
            {
                step: 'DROP',
                title: 'Drop to the Ground',
                description: 'Immediately get down on your hands and knees'
            },
            {
                step: 'COVER',
                title: 'Take Cover',
                description: 'Cover your head and neck under a sturdy desk or table'
            },
            {
                step: 'HOLD',
                title: 'Hold On',
                description: 'Hold tight until the shaking stops'
            },
            {
                step: 'AVOID',
                title: 'Avoid Dangers',
                description: 'Stay away from windows, mirrors, and heavy objects'
            },
            {
                step: 'WAIT',
                title: 'Wait for All Clear',
                description: 'Wait for official instructions before moving'
            }
        ],
        emergencyContacts: ['Police: 100', 'Ambulance: 102', 'Disaster Management: 108'],
        emergencyTips: [
            'If outdoors, move away from buildings, trees, and power lines',
            'If in a vehicle, stay inside with seatbelt fastened',
            'Do not use elevators during or after an earthquake',
            'Check for injuries and provide first aid if needed',
            'Report any gas leaks to authorities immediately'
        ]
    },
    FIRE: {
        id: 'FIRE',
        name: 'Fire',
        icon: '🔥',
        description: 'Uncontrolled burning of materials',
        safetyActions: [
            {
                step: 'ALERT',
                title: 'Alert Others',
                description: 'Sound the alarm and shout "FIRE!" to alert everyone nearby'
            },
            {
                step: 'EVACUATE',
                title: 'Evacuate Immediately',
                description: 'Leave the building using the nearest safe exit or stairwell'
            },
            {
                step: 'CRAWL',
                title: 'Crawl Low Under Smoke',
                description: 'If there is smoke, crawl on hands and knees to breathe fresh air'
            },
            {
                step: 'CHECK_DOORS',
                title: 'Check Doors Before Opening',
                description: 'Feel the door with the back of your hand before opening it'
            },
            {
                step: 'STAY_LOW',
                title: 'Stay Low and Move Fast',
                description: 'Keep low to avoid smoke and heat, move quickly but safely'
            },
            {
                step: 'ASSEMBLY',
                title: 'Meet at Assembly Point',
                description: 'Go to the designated assembly point outside the building'
            }
        ],
        emergencyContacts: ['Fire Department: 101', 'Police: 100', 'Ambulance: 102'],
        emergencyTips: [
            'Never use elevators during a fire',
            'Do not attempt to fight the fire unless trained',
            'Help others if you can, but prioritize your own safety',
            'Do not go back inside for personal belongings',
            'Report any missing persons to authorities immediately'
        ]
    },
    FLOOD: {
        id: 'FLOOD',
        name: 'Flood',
        icon: '💧',
        description: 'Overflow of water onto normally dry land',
        safetyActions: [
            {
                step: 'LISTEN',
                title: 'Listen to Warnings',
                description: 'Monitor local news and emergency alerts for flood warnings'
            },
            {
                step: 'PREPARE',
                title: 'Prepare Supplies',
                description: 'Gather emergency kit: water, food, flashlight, first aid kit'
            },
            {
                step: 'EVACUATE',
                title: 'Evacuate to Higher Ground',
                description: 'Move to higher floors or designated evacuation centers'
            },
            {
                step: 'TURN_OFF',
                title: 'Turn Off Utilities',
                description: 'Switch off gas, electricity, and water if instructed'
            },
            {
                step: 'AVOID_WATER',
                title: 'Avoid Floodwaters',
                description: 'Never drive or walk through flooded areas'
            },
            {
                step: 'SEEK_HELP',
                title: 'Seek Help if Trapped',
                description: 'Call emergency services if you are trapped on a roof or high ground'
            }
        ],
        emergencyContacts: ['Disaster Management: 108', 'Police: 100', 'Coast Guard: 1554'],
        emergencyTips: [
            'A few inches of moving water can sweep you away',
            'Do not go out sightseeing or taking photos in flooded areas',
            'Boil water before drinking until all-clear is given',
            'Avoid contact with contaminated water',
            'Document damage with photos for insurance claims'
        ]
    },
    CYCLONE: {
        id: 'CYCLONE',
        name: 'Cyclone',
        icon: '🌪️',
        description: 'Violent rotating windstorm with severe weather',
        safetyActions: [
            {
                step: 'ALERT',
                title: 'Stay Alert',
                description: 'Listen to weather forecasts and cyclone warnings'
            },
            {
                step: 'SECURE',
                title: 'Secure Your Area',
                description: 'Close windows and doors, secure loose items outside'
            },
            {
                step: 'SHELTER',
                title: 'Take Shelter Indoors',
                description: 'Move to an interior room away from windows on the lowest floor'
            },
            {
                step: 'AVOID',
                title: 'Avoid Windows',
                description: 'Stay away from doors and windows during the storm'
            },
            {
                step: 'STAY',
                title: 'Stay Inside',
                description: 'Remain indoors until the storm passes completely'
            },
            {
                step: 'CHECK',
                title: 'Check for Hazards',
                description: 'After storm, check for downed power lines and damage'
            }
        ],
        emergencyContacts: ['Meteorological Department: 1902', 'Police: 100', 'Disaster Management: 108'],
        emergencyTips: [
            'Stock at least 2 weeks of non-perishable food and water',
            'Keep emergency medical supplies and medications ready',
            'Charge all electronic devices before the cyclone',
            'Know evacuation routes in your area',
            'Stay with family and keep communication lines open'
        ]
    }
};

// Universal checklist items
const preparednessChecklist = [
    'Have a family emergency plan',
    'Know evacuation routes and assembly points',
    'Keep emergency kit ready (water, food, first aid)',
    'Have important documents in waterproof container',
    'Know how to turn off gas, electricity, and water',
    'Keep contact numbers of emergency services',
    'Have flashlight and extra batteries',
    'Have communication device (charged phone)',
    'Know CPR and basic first aid',
    'Have your medical records and medications'
];

/* ===========================
   APPLICATION STATE
   =========================== */

let appState = {
    selectedDisaster: null,
    checkedItems: [],
    preparednessScore: 0,
    status: 'Not Assessed',
    jsonSchema: {}
};

/* ===========================
   UI MANAGEMENT
   =========================== */

// Initialize the application
function initializeApp() {
    setupEventListeners();
    displayDisasterSelection();
    console.log('SafeCampus Application Initialized');
    console.log('Available Disasters:', Object.keys(disasterDatabase));
}

// Setup all event listeners
function setupEventListeners() {
    // Disaster buttons
    document.querySelectorAll('.disaster-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const disaster = this.dataset.disaster;
            selectDisaster(disaster);
        });
    });

    // Calculate button
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculatePreparedness);
    }

    // Reset button
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetApplication);
    }
}

// Display disaster selection view
function displayDisasterSelection() {
    hideAllSections();
    document.querySelector('.disaster-section').style.display = 'block';
}

// Hide all sections except header and footer
function hideAllSections() {
    document.getElementById('safetySection').style.display = 'none';
    document.getElementById('checklistSection').style.display = 'none';
    document.getElementById('resourcesSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('resetGroup').style.display = 'none';
}

/* ===========================
   DISASTER SELECTION LOGIC
   =========================== */

function selectDisaster(disasterId) {
    // Validate disaster
    if (!disasterDatabase[disasterId]) {
        console.error('Invalid disaster:', disasterId);
        return;
    }

    appState.selectedDisaster = disasterId;
    appState.checkedItems = [];
    appState.preparednessScore = 0;
    appState.status = 'Not Assessed';

    // Update UI
    updateDisasterButtons(disasterId);
    displaySafetyActions(disasterId);
    displayChecklist();
    displayEmergencyResources(disasterId);

    // Show relevant sections
    hideAllSections();
    document.getElementById('safetySection').style.display = 'block';
    document.getElementById('checklistSection').style.display = 'block';
    document.getElementById('resourcesSection').style.display = 'block';
    document.getElementById('resetGroup').style.display = 'flex';

    console.log('Disaster Selected:', disasterId);
}

// Update active button styling
function updateDisasterButtons(activeDisaster) {
    document.querySelectorAll('.disaster-btn').forEach(btn => {
        if (btn.dataset.disaster === activeDisaster) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

/* ===========================
   SAFETY ACTIONS DISPLAY
   =========================== */

function displaySafetyActions(disasterId) {
    const disaster = disasterDatabase[disasterId];
    const titleElement = document.getElementById('disasterTitle');
    const stepsElement = document.getElementById('safetySteps');

    // Display disaster title
    titleElement.innerHTML = `
        <span>${disaster.icon}</span>
        <span>${disaster.name}: ${disaster.description}</span>
    `;

    // Display safety steps
    stepsElement.innerHTML = disaster.safetyActions
        .map((action, index) => `
            <div class="safety-step">
                <div class="step-number">${index + 1}</div>
                <div class="step-content">
                    <h3>${action.title}</h3>
                    <p>${action.description}</p>
                </div>
            </div>
        `)
        .join('');

    console.log('Displayed Safety Actions:', disaster.safetyActions.length, 'steps');
}

/* ===========================
   CHECKLIST MANAGEMENT
   =========================== */

function displayChecklist() {
    const checklistForm = document.getElementById('checklistForm');
    const calculateBtn = document.getElementById('calculateBtn');

    checklistForm.innerHTML = preparednessChecklist
        .map((item, index) => `
            <div class="checklist-item">
                <input 
                    type="checkbox" 
                    id="item-${index}" 
                    class="checklist-check"
                    data-index="${index}"
                >
                <label for="item-${index}">${item}</label>
            </div>
        `)
        .join('');

    // Add event listeners to checkboxes
    document.querySelectorAll('.checklist-check').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            handleCheckboxChange(this);
        });
    });

    // Show calculate button
    calculateBtn.style.display = 'block';

    console.log('Checklist Loaded:', preparednessChecklist.length, 'items');
}

// Handle checkbox changes
function handleCheckboxChange(checkbox) {
    const index = parseInt(checkbox.dataset.index);

    if (checkbox.checked) {
        if (!appState.checkedItems.includes(index)) {
            appState.checkedItems.push(index);
        }
    } else {
        appState.checkedItems = appState.checkedItems.filter(i => i !== index);
    }

    console.log('Checked Items Updated:', appState.checkedItems.length, '/', preparednessChecklist.length);
}

/* ===========================
   EMERGENCY RESOURCES
   =========================== */

function displayEmergencyResources(disasterId) {
    const disaster = disasterDatabase[disasterId];
    const contactsElement = document.getElementById('emergencyContacts');
    const tipsElement = document.getElementById('tipsBox');

    // Display emergency contacts
    const contactIcons = ['🚔', '🚒', '🚑', '📞'];
    contactsElement.innerHTML = `
        <div class="emergency-contacts">
            ${disaster.emergencyContacts
                .map((contact, index) => `
                    <div class="contact-card">
                        <div class="icon">${contactIcons[index] || '📞'}</div>
                        <div>${contact}</div>
                    </div>
                `)
                .join('')}
        </div>
    `;

    // Display emergency tips
    tipsElement.innerHTML = `
        <h4>💡 Safety Tips for ${disaster.name}</h4>
        <ul>
            ${disaster.emergencyTips
                .map(tip => `<li>${tip}</li>`)
                .join('')}
        </ul>
    `;

    console.log('Emergency Resources Loaded:', disaster.emergencyContacts.length, 'contacts');
}

/* ===========================
   PREPAREDNESS SCORING
   =========================== */

function calculatePreparedness() {
    const totalItems = preparednessChecklist.length;
    const checkedCount = appState.checkedItems.length;
    const score = Math.round((checkedCount / totalItems) * 100);

    // Determine status
    let status = 'Needs Improvement';
    if (score >= 80) {
        status = 'Well Prepared';
    } else if (score >= 60) {
        status = 'Moderately Prepared';
    } else if (score >= 40) {
        status = 'Partially Prepared';
    }

    // Update state
    appState.preparednessScore = score;
    appState.status = status;

    // Generate JSON schema
    generateJsonSchema();

    // Display results
    displayResults();

    console.log('Preparedness Calculated - Score:', score + '%', '- Status:', status);
}

/* ===========================
   JSON SCHEMA GENERATION
   =========================== */

function generateJsonSchema() {
    const disaster = disasterDatabase[appState.selectedDisaster];

    appState.jsonSchema = {
        disaster_type: appState.selectedDisaster,
        disaster_name: disaster.name,
        preparedness_score: appState.preparednessScore,
        safety_actions: disaster.safetyActions.map(action => `${action.step}: ${action.title}`),
        emergency_contacts: disaster.emergencyContacts,
        status: appState.status,
        timestamp: new Date().toLocaleString(),
        checklist_completion: {
            completed: appState.checkedItems.length,
            total: preparednessChecklist.length,
            percentage: appState.preparednessScore
        }
    };

    // Log to console
    console.log('JSON Schema Generated:', appState.jsonSchema);
    console.log('Full JSON Output:');
    console.log(JSON.stringify(appState.jsonSchema, null, 2));
}

/* ===========================
   RESULTS DISPLAY
   =========================== */

function displayResults() {
    // Update score
    document.getElementById('scorePercent').textContent = appState.preparednessScore + '%';

    // Update status with color coding
    const statusElement = document.getElementById('scoreText');
    statusElement.textContent = appState.status;

    // Color coding based on score
    const scoreCircle = document.querySelector('.score-circle');
    if (appState.preparednessScore >= 80) {
        scoreCircle.style.background = 'linear-gradient(135deg, #51cf66, #37b24d)';
    } else if (appState.preparednessScore >= 60) {
        scoreCircle.style.background = 'linear-gradient(135deg, #ffd43b, #fab005)';
    } else if (appState.preparednessScore >= 40) {
        scoreCircle.style.background = 'linear-gradient(135deg, #ff922b, #fd7e14)';
    } else {
        scoreCircle.style.background = 'linear-gradient(135deg, #ff6b6b, #ff5252)';
    }

    // Display JSON
    const jsonOutput = document.getElementById('jsonOutput');
    jsonOutput.textContent = JSON.stringify(appState.jsonSchema, null, 2);

    // Show results section
    hideAllSections();
    document.getElementById('resultsSection').style.display = 'block';
    document.getElementById('resetGroup').style.display = 'flex';

    console.log('Results Displayed');
}

/* ===========================
   RESET FUNCTIONALITY
   =========================== */

function resetApplication() {
    appState = {
        selectedDisaster: null,
        checkedItems: [],
        preparednessScore: 0,
        status: 'Not Assessed',
        jsonSchema: {}
    };

    // Reset all button states
    document.querySelectorAll('.disaster-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Uncheck all checkboxes
    document.querySelectorAll('.checklist-check').forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset score circle color
    const scoreCircle = document.querySelector('.score-circle');
    if (scoreCircle) {
        scoreCircle.style.background = 'linear-gradient(135deg, #ff6b6b, #4ecdc4)';
    }

    // Show disaster selection
    displayDisasterSelection();

    console.log('Application Reset - Ready for New Disaster Selection');
}

/* ===========================
   INITIALIZATION
   =========================== */

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Log initial state to console
console.log('%cSafeCampus Disaster Preparedness System', 'color: #ff6b6b; font-size: 20px; font-weight: bold;');
console.log('%cVersion 1.0 | HACKARENA 2026', 'color: #4ecdc4; font-size: 14px;');
console.log('Available Commands: selectDisaster(), calculatePreparedness(), resetApplication()');
