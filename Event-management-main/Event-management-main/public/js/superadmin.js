// Mock data for student bodies and events
let studentBodies = [
    { id: 1, name: 'Tech Club' },
    { id: 2, name: 'Cultural Society' }
];
let events = [
    { id: 1, name: 'Hackathon', status: 'pending', body: 'Tech Club', date: '2024-06-10', venue: 'Auditorium' },
    { id: 2, name: 'Music Night', status: 'approved', body: 'Cultural Society', date: '2024-06-15', venue: 'Main Hall' }
];

function renderBodies() {
    const list = document.getElementById('bodies-list');
    list.innerHTML = studentBodies.map(b => `<div>${b.name} <button onclick="removeBody(${b.id})">Remove</button></div>`).join('');
}
function showAddBodyForm() {
    document.getElementById('add-body-form').style.display = 'block';
}
function hideAddBodyForm() {
    document.getElementById('add-body-form').style.display = 'none';
}
function addBody() {
    const name = document.getElementById('body-name').value;
    if (name) {
        studentBodies.push({ id: Date.now(), name });
        renderBodies();
        hideAddBodyForm();
    }
}
function removeBody(id) {
    studentBodies = studentBodies.filter(b => b.id !== id);
    renderBodies();
}
function renderEvents() {
    const list = document.getElementById('events-list');
    list.innerHTML = events.map(e => `
        <div>
            <b>${e.name}</b> (${e.body}) - ${e.date} @ ${e.venue} - <span>${e.status}</span>
            ${e.status === 'pending' ? `<button onclick="approveEvent(${e.id})">Approve</button> <button onclick="rejectEvent(${e.id})">Reject</button>` : ''}
        </div>
    `).join('');
}
function approveEvent(id) {
    const event = events.find(e => e.id === id);
    if (event) { event.status = 'approved'; renderEvents(); }
}
function rejectEvent(id) {
    const event = events.find(e => e.id === id);
    if (event) { event.status = 'rejected'; renderEvents(); }
}
function renderCalendar() {
    const calendar = document.getElementById('calendar');
    calendar.innerHTML = '<b>Venue Calendar (Mock)</b><br>' + events.map(e => `${e.date}: ${e.venue} (${e.name})`).join('<br>');
}
window.onload = function() {
    renderBodies();
    renderEvents();
    renderCalendar();
}; 