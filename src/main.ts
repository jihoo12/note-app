interface Note {
  id: string;
  title: string;
  content: string;
}

// In-memory state holding multiple note pages
let notes: Note[] = [
];
let activeNoteId = '';

// DOM Elements
const notesList = document.getElementById('notes-list') as HTMLDivElement;
const textarea = document.getElementById('note') as HTMLTextAreaElement;
const output = document.getElementById('output') as HTMLDivElement;
const tabTitle = document.getElementById('current-tab-title') as HTMLDivElement;
const newNoteBtn = document.getElementById('new-note-btn') as HTMLButtonElement;

// --- Sidebar Navigation & Management ---

function renderNotesList() {
  notesList.innerHTML = '';
  notes.forEach(note => {
    const item = document.createElement('div');
    item.classList.add('note-item');
    if (note.id === activeNoteId) item.classList.add('active');
    item.textContent = note.title;
    
    item.addEventListener('click', () => switchNote(note.id));
    notesList.appendChild(item);
  });
}

function switchNote(id: string) {
  // Save current progress before switching text fields
  const currentNote = notes.find(n => n.id === activeNoteId);
  if (currentNote) {
    currentNote.content = textarea.value;
  }

  // Switch active state pointers
  activeNoteId = id;
  const nextNote = notes.find(n => n.id === activeNoteId);
  
  if (nextNote) {
    textarea.value = nextNote.content;
    tabTitle.textContent = nextNote.title;
    
    // Default back to edit mode whenever a note is clicked/switched
    output.style.display = 'none';
    textarea.style.display = 'block';
  }
  
  renderNotesList();
}

// Create New Note Action
newNoteBtn.addEventListener('click', () => {
  const newId = Date.now().toString();
  const newNote: Note = {
    id: newId,
    title: `note-${notes.length + 1}`,
    content: ''
  };
  
  notes.push(newNote);
  switchNote(newId);
  textarea.focus();
});

// Sync textarea typing directly to active data state
textarea.addEventListener('input', () => {
  const currentNote = notes.find(n => n.id === activeNoteId);
  if (currentNote) {
    currentNote.content = textarea.value;
  }
});

textarea.addEventListener('blur', () => {
  const current: string = textarea.value;


  if (current.trim() !== "") {
    output.innerHTML = current;      
    textarea.style.display = 'none'; 
    output.style.display = 'block';   
  }
});


output.addEventListener('click', () => {
  output.style.display = 'none';     
  textarea.style.display = 'block';  
  textarea.focus();                  
});


// --- Initial Boot ---
renderNotesList();
if (notes[0]) {
  textarea.value = notes[0].content;
}