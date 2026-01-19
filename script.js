// Dummy Data for Notes
const notesData = [
    {
        id: 1,
        title: "Introduction to Algorithms",
        subject: "Computer Science",
        subjectCode: "cs",
        author: "Dr. Alan Turing",
        description: "Comprehensive notes covering sorting, searching, and graph algorithms with complexity analysis.",
        date: "2024-01-15",
        fileSize: "2.4 MB"
    },
    {
        id: 2,
        title: "Calculus II: Multivariable",
        subject: "Mathematics",
        subjectCode: "math",
        author: "Prof. Newton",
        description: "Detailed lecture notes on vectors, partial derivatives, and multiple integrals.",
        date: "2023-12-10",
        fileSize: "5.1 MB"
    },
    {
        id: 3,
        title: "Quantum Mechanics Basics",
        subject: "Physics",
        subjectCode: "physics",
        author: "Marie Curie",
        description: "Introduction to wave functions, Schrödinger's equation, and quantum tunneling effects.",
        date: "2024-02-01",
        fileSize: "3.8 MB"
    },
    {
        id: 4,
        title: "Organic Chemistry Reactions",
        subject: "Chemistry",
        subjectCode: "chemistry",
        author: "Linus Pauling",
        description: "Summary of key organic reactions, mechanisms, and stereochemistry concepts.",
        date: "2024-01-20",
        fileSize: "4.2 MB"
    },
    {
        id: 5,
        title: "Data Structures - Trees & Graphs",
        subject: "Computer Science",
        subjectCode: "cs",
        author: "Grace Hopper",
        description: "In-depth look at binary trees, AVL trees, heaps, and graph traversal techniques.",
        date: "2024-01-05",
        fileSize: "1.9 MB"
    },
    {
        id: 6,
        title: "Macroeconomics Principles",
        subject: "Economics",
        subjectCode: "economics",
        author: "John Nash",
        description: "Study guide for supply and demand, GDP, inflation, and fiscal policy.",
        date: "2023-11-28",
        fileSize: "2.1 MB"
    },
    {
        id: 7,
        title: "Linear Algebra cheatsheet",
        subject: "Mathematics",
        subjectCode: "math",
        author: "Euclid",
        description: "Quick reference for matrix operations, eigenvalues, eigenvectors, and vector spaces.",
        date: "2024-01-12",
        fileSize: "0.8 MB"
    },
    {
        id: 8,
        title: "Cell Biology Fundamentals",
        subject: "Biology",
        subjectCode: "biology",
        author: "Rosalind Franklin",
        description: "Notes on cell structure, membrane transport, and cellular respiration.",
        date: "2024-01-25",
        fileSize: "6.5 MB"
    }
];

// DOM Elements
const notesGrid = document.getElementById('notesGrid');
const searchInput = document.getElementById('searchInput');
const categoryContainer = document.getElementById('categoryContainer');
const noResultsInfo = document.getElementById('noResults');

// Modal Elements
const uploadModal = document.getElementById('uploadModal');
const uploadBtn = document.querySelector('.btn-primary'); // The "Upload Note" button in nav
const closeModalBtn = document.querySelector('.close-modal');
const uploadForm = document.getElementById('uploadForm');

// State
let currentCategory = 'all';
let searchQuery = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeCategories();
    renderNotes();
    setupEventListeners();
});

// Setup Categories
function initializeCategories() {
    // Extract unique subjects
    const subjects = ['all', ...new Set(notesData.map(note => note.subjectCode))];

    // Map codes to user friendly labels (optional, can just use the data)
    const subjectLabels = {
        'all': 'All Subjects',
        'cs': 'Computer Science',
        'math': 'Mathematics',
        'physics': 'Physics',
        'chemistry': 'Chemistry',
        'economics': 'Economics',
        'biology': 'Biology',
        'other': 'Other'
    };

    categoryContainer.innerHTML = subjects.map(subject => `
        <button class="cat-btn ${subject === 'all' ? 'active' : ''}" 
                data-category="${subject}">
            ${subjectLabels[subject] || subject}
        </button>
    `).join('');
}

// Render Notes
function renderNotes() {
    // Filter data
    const filteredNotes = notesData.filter(note => {
        const matchesCategory = currentCategory === 'all' || note.subjectCode === currentCategory;
        const matchesSearch = note.title.toLowerCase().includes(searchQuery) ||
            note.author.toLowerCase().includes(searchQuery) ||
            note.description.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Update Grid
    if (filteredNotes.length === 0) {
        notesGrid.innerHTML = '';
        noResultsInfo.classList.remove('hidden');
    } else {
        noResultsInfo.classList.add('hidden');
        notesGrid.innerHTML = filteredNotes.map(note => createNoteCard(note)).join('');
    }
}

// Create HTML for a single card
function createNoteCard(note) {
    // Determine badge class based on subject
    let badgeClass = 'badge-other';
    if (['cs', 'math', 'physics', 'biology', 'chemistry'].includes(note.subjectCode)) {
        badgeClass = `badge-${note.subjectCode}`;
    }

    // Determine button HTML based on if it's a real file or placeholder
    let downloadBtnHtml;
    if (note.fileUrl) {
        downloadBtnHtml = `
            <a href="${note.fileUrl}" download="${note.fileName || 'note.pdf'}" class="btn-download">
                Download <i class="fa-solid fa-arrow-down"></i>
            </a>
        `;
    } else {
        downloadBtnHtml = `
            <a href="#" class="btn-download" onclick="alert('Downloading: ${note.title} (Placeholder)')">
                Download <i class="fa-solid fa-arrow-down"></i>
            </a>
        `;
    }

    return `
        <div class="note-card">
            <div class="card-header">
                <span class="subject-badge ${badgeClass}">${note.subject}</span>
                <div class="actions" style="display: flex; gap: 8px;">
                    <button onclick="deleteNote(${note.id})" class="btn-icon delete-btn" style="background:none; border:none; color: #ef4444; cursor:pointer;" title="Delete">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                    <div class="download-icon">
                        <i class="fa-solid fa-file-pdf"></i>
                    </div>
                </div>
            </div>
            <div class="card-body">
                <h3>${note.title}</h3>
                <p>${note.description}</p>
            </div>
            <div class="card-footer">
                <div class="author">
                    <i class="fa-regular fa-user"></i> ${note.author}
                </div>
                ${downloadBtnHtml}
            </div>
        </div>
    `;
}

// Event Listeners
function setupEventListeners() {
    // Search Input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderNotes();
    });

    // Category Buttons
    categoryContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('cat-btn')) {
            // Update Active State
            document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            // Update State & Render
            currentCategory = e.target.dataset.category;
            renderNotes();
        }
    });

    // Modal Events
    uploadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        uploadModal.classList.remove('hidden');
    });

    closeModalBtn.addEventListener('click', () => {
        uploadModal.classList.add('hidden');
    });

    // Custom Subject Toggle
    const noteSubjectSelect = document.getElementById('noteSubject');
    const customSubjectInput = document.getElementById('customSubject');

    noteSubjectSelect.addEventListener('change', (e) => {
        if (e.target.value === 'other') {
            customSubjectInput.classList.remove('hidden');
            customSubjectInput.required = true;
        } else {
            customSubjectInput.classList.add('hidden');
            customSubjectInput.required = false;
        }
    });

    // Close on click outside
    uploadModal.addEventListener('click', (e) => {
        if (e.target === uploadModal) {
            uploadModal.classList.add('hidden');
        }
    });

    // Handle Form Submit
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get values
        const title = document.getElementById('noteTitle').value;
        const subjectCode = document.getElementById('noteSubject').value;
        const customSubject = document.getElementById('customSubject').value;
        const author = document.getElementById('noteAuthor').value;
        const desc = document.getElementById('noteDesc').value;
        const fileInput = document.getElementById('noteFile');
        const file = fileInput.files[0];

        // Map subject code to name
        const subjectNames = {
            'cs': 'Computer Science',
            'math': 'Mathematics',
            'physics': 'Physics',
            'chemistry': 'Chemistry',
            'biology': 'Biology',
            'economics': 'Economics',
            'other': 'Other'
        };

        // Determine final subject name
        let finalSubject = subjectNames[subjectCode];
        if (subjectCode === 'other' && customSubject.trim() !== '') {
            finalSubject = customSubject;
        }

        // Create Blob URL for the file
        let fileUrl = null;
        let fileName = null;
        let fileSize = "Unknown";

        if (file) {
            fileUrl = URL.createObjectURL(file);
            fileName = file.name;
            // Simple size formatting
            fileSize = (file.size / (1024 * 1024)).toFixed(1) + " MB";
        }

        // Create new note object
        const newNote = {
            id: Date.now(), // Use timestamp for unique ID
            title: title,
            subject: finalSubject,
            subjectCode: subjectCode,
            author: author,
            description: desc,
            date: new Date().toISOString().split('T')[0],
            fileSize: fileSize,
            fileUrl: fileUrl,   // The Blob URL
            fileName: fileName  // Original filename
        };

        // Add to data and render
        notesData.unshift(newNote); // Add to top
        renderNotes();
        initializeCategories(); // Re-init in case a new category was added

        // Close and Reset
        uploadModal.classList.add('hidden');
        uploadForm.reset();
        customSubjectInput.classList.add('hidden'); // Hide custom input
        alert('Note uploaded successfully! You can now click "Download" to retrieve your file.');
    });
}

// Delete Note Function (Exposed to Global Scope)
window.deleteNote = function (id) {
    if (confirm('Are you sure you want to delete this note?')) {
        const index = notesData.findIndex(note => note.id === id);
        if (index !== -1) {
            notesData.splice(index, 1);
            renderNotes();
            initializeCategories(); // Re-init in case a category becomes empty
        }
    }
};
