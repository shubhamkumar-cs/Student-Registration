window.onload = loadNotes;
function addNote() {
    let noteText = document.getElementById("note-text").value;
    if (noteText.trim() === "") {
        alert("Please write something!");
        return;
    }
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));
    document.getElementById("note-text").value = "";
    loadNotes();
}
function loadNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let container = document.getElementById("notes-container");
    container.innerHTML = "";
    notes.forEach((note, index) => {
        let card = `
 <div class="note-card">
 <div class="note-text">${note}</div>
 <div class="note-btns">
 <button onclick="editNote(${index})">Edit</button>
 <button onclick="deleteNote(${index})">Delete</button>
 </div>
 </div>
 `;
        container.innerHTML += card;
    });
}
function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}
function editNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let newText = prompt("Edit your note:", notes[index]);
    if (newText !== null) {
        notes[index] = newText;
        localStorage.setItem("notes", JSON.stringify(notes));
        loadNotes();
    }
}