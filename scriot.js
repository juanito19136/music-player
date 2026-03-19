// ----------------------
// Node Class
// Represents each song
// ----------------------
class Node {
    constructor(value) {
        this.value = value; // song title
        this.prev = null;
        this.next = null;
    }
}

// ----------------------
// Doubly Linked List Class
// ----------------------
class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.current = null; // cursor pointer
    }

    // Add song to the list
    append(value) {
        const newNode = new Node(value);

        if (!this.head) {
            this.head = this.tail = this.current = newNode;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
    }

    // Move to next song (wrap to head)
    moveNext() {
        if (this.current.next) {
            this.current = this.current.next;
        } else {
            this.current = this.head; // wrap
        }
    }

    // Move to previous song (wrap to tail)
    movePrev() {
        if (this.current.prev) {
            this.current = this.current.prev;
        } else {
            this.current = this.tail; // wrap
        }
    }

    // Get current song
    getCurrent() {
        return this.current.value;
    }
}

// ----------------------
// Create playlist
// ----------------------
const playlist = new DoublyLinkedList();

playlist.append("Song 1 - Intro");
playlist.append("Song 2 - Vibes");
playlist.append("Song 3 - Chill");
playlist.append("Song 4 - Hype");
playlist.append("Song 5 - Outro");

// Play state
let isPlaying = false;

// ----------------------
// UI Functions
// ----------------------

// Update display text
function updateDisplay() {
    const display = document.getElementById("songDisplay");

    if (isPlaying) {
        display.textContent = "Playing: " + playlist.getCurrent();
    } else {
        display.textContent = "Paused: " + playlist.getCurrent();
    }
}

// Move next button
function moveNext() {
    playlist.moveNext();
    updateDisplay();
}

// Move previous button
function movePrev() {
    playlist.movePrev();
    updateDisplay();
}

// Toggle play/pause
function togglePlay() {
    isPlaying = !isPlaying;
    updateDisplay();
}

// ----------------------
// Initialize on page load
// ----------------------
window.onload = function () {
    updateDisplay(); // show first song
};