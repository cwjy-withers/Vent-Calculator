// Data Source - As specified in requirements
const ventLevels = {
    "Stängd": 0,
    "XS": -13,
    "S": -21,
    "M": -26,
    "L": -30,
    "XL": -33,
    "XXL": -37
};

const tipData = [
    {
        "id": "classic_insert",
        "name": "Klassisk insats",
        "diameters": { "XS": 1.0, "S": 1.5, "M": 2.0, "L": 2.5, "XL": 3.0, "XXL": 4.0 }
    },
    {
        "id": "ite_cic",
        "name": "ITE/CIC",
        "diameters": { "XS": 1.0, "S": 1.5, "M": 2.0, "L": 2.5, "XL": 3.0, "XXL": null }
    },
    {
        "id": "custom_hard_tip",
        "name": "Individuell, hård ear-tip (V. 2 EASYWEAR RIC M/P, TUNN SLANG)",
        "diameters": { "XS": 0.7, "S": 0.9, "M": 1.2, "L": 1.5, "XL": 1.7, "XXL": 2.1 }
    },
    {
        "id": "custom_hard_tip_hollow",
        "name": "Individuell hård ear-tip, ihålig (med kort ventilationskanal)",
        "diameters": { "XS": 0.5, "S": 0.6, "M": 0.8, "L": 1.0, "XL": 1.1, "XXL": 1.6 }
    },
    {
        "id": "custom_soft_tip",
        "name": "Individuell mjuk ear-tip",
        "diameters": { "XS": 0.7, "S": 1.1, "M": 1.4, "L": 1.8, "XL": 2.2, "XXL": 2.9 }
    },
    {
        "id": "custom_extended_special",
        "name": "Individuell extended/special/modulär ear-tip & HP-mottagare",
        "diameters": { "XS": 1.0, "S": 1.5, "M": 2.0, "L": 2.5, "XL": 3.0, "XXL": null }
    }
];

// DOM Elements
const tipSelect = document.getElementById('tip-type');
const tableBody = document.querySelector('#vent-table tbody');
const hearingInput = document.getElementById('hearing-level');

// Initialize Application
function init() {
    populateTipSelect();

    // Set default selection and render initial table
    if (tipData.length > 0) {
        tipSelect.value = tipData[0].id;
        renderTable(tipData[0].id);
    }

    // Event Listeners
    tipSelect.addEventListener('change', (e) => {
        renderTable(tipSelect.value);
    });

    hearingInput.addEventListener('input', (e) => {
        renderTable(tipSelect.value);
    });
}

function populateTipSelect() {
    tipData.forEach(tip => {
        const option = document.createElement('option');
        option.value = tip.id;
        option.textContent = tip.name;
        tipSelect.appendChild(option);
    });
}

function renderTable(selectedTipId) {
    const selectedTip = tipData.find(tip => tip.id === selectedTipId);
    if (!selectedTip) return;

    // Get current hearing level
    const hearingLevel = parseFloat(hearingInput.value);
    const hasHearingLevel = !isNaN(hearingLevel);

    tableBody.innerHTML = ''; // Clear existing rows

    // Defined order effectively, plus handling "Stängd" first or last? 
    // Data says: Stängd, XS, S, M, L, XL, XXL
    const levels = ["Stängd", "XS", "S", "M", "L", "XL", "XXL"];

    levels.forEach(level => {
        const row = document.createElement('tr');

        // Vent Level Cell
        const levelCell = document.createElement('td');
        levelCell.textContent = level;
        levelCell.classList.add('col-static');
        row.appendChild(levelCell);

        // Diameter Cell
        const diameterCell = document.createElement('td');
        let diameter;

        if (level === "Stängd") {
            diameter = "Ingen ventilationskanal";
        } else {
            const rawDiameter = selectedTip.diameters[level];
            diameter = (rawDiameter === null || rawDiameter === undefined)
                ? "Not Available"
                : rawDiameter.toFixed(1) + " mm";
        }

        diameterCell.textContent = diameter;
        diameterCell.classList.add('col-static');
        // Style 'Not Available' differently
        if (diameter === "Not Available") {
            diameterCell.style.color = "#999";
            diameterCell.style.fontStyle = "italic";
        }
        row.appendChild(diameterCell);

        // Effect Cell
        const effectCell = document.createElement('td');
        const dbValue = ventLevels[level];
        effectCell.textContent = dbValue + ' dB';
        effectCell.classList.add('col-static');
        row.appendChild(effectCell);

        // Result Cell (New)
        const resultCell = document.createElement('td');
        if (hasHearingLevel) {
            // Calculation: Hearing Level + Effect (since effect is negative contextually, but stored as negative integer)
            // e.g. 50dB + (-13dB) = 37dB
            const result = hearingLevel + dbValue;
            resultCell.textContent = result + ' dB';

            // Optional: Styling for invalid results? (e.g. negative dB)
            // if (result < 0) resultCell.style.color = 'red'; 
        } else {
            resultCell.textContent = '-';
        }
        resultCell.classList.add('col-dynamic');
        row.appendChild(resultCell);
        tableBody.appendChild(row);
    });
}

// Start the app
init();
