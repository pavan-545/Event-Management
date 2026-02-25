let myEvents = [
    { id: 1, name: 'Tech Talk', status: 'pending', date: '2024-06-20', venue: 'Auditorium' }
];
function createEvent() {
    const name = document.getElementById('event-name').value;
    const desc = document.getElementById('event-desc').value;
    const skills = document.getElementById('event-skills').value;
    const teamSize = document.getElementById('event-team-size').value;
    const date = document.getElementById('event-date').value;
    const venue = document.getElementById('event-venue').value;
    if (name && desc && skills && teamSize && date && venue) {
        myEvents.push({ id: Date.now(), name, status: 'pending', date, venue });
        renderMyEvents();
        alert('Event created (mock)!');
    } else {
        alert('Please fill all fields.');
    }
}
function uploadImages() {
    const files = document.getElementById('post-images').files;
    if (files.length > 0) {
        alert('Images uploaded (mock)!');
    } else {
        alert('Select images to upload.');
    }
}
function renderMyEvents() {
    const list = document.getElementById('my-events-list');
    list.innerHTML = myEvents.map(e => `<div><b>${e.name}</b> - ${e.date} @ ${e.venue} - <span>${e.status}</span></div>`).join('');
}
function renderCalendar() {
    const calendar = document.getElementById('calendar');
    calendar.innerHTML = '<b>Venue Calendar (Mock)</b><br>' + myEvents.map(e => `${e.date}: ${e.venue} (${e.name})`).join('<br>');
}
window.onload = function() {
    renderMyEvents();
    renderCalendar();
}; 