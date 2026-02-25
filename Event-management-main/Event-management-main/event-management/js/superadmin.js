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
function showNotification(msg) {
  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.innerText = msg;
  notif.style.opacity = 0;
  document.body.appendChild(notif);
  setTimeout(() => notif.style.opacity = 1, 10);
  setTimeout(() => {
    notif.style.opacity = 0;
    setTimeout(() => notif.remove(), 600);
  }, 2500);
}
function renderEvents() {
    const list = document.getElementById('events-list');
    list.innerHTML = events.map(e => `<div class='event-card' style='opacity:0;transform:translateY(40px);'><b>${e.name}</b> (${e.body}) - ${e.date} @ ${e.venue} - <span>${e.status}</span></div>`).join('');
    Array.from(list.children).forEach((el, i) => {
        setTimeout(() => {
            el.style.transition = 'opacity 0.5s, transform 0.5s';
            el.style.opacity = 1;
            el.style.transform = 'translateY(0)';
        }, 80 * i);
    });
}
function approveEvent(id) {
    const event = events.find(e => e.id === id);
    if (event) { event.status = 'approved'; renderEvents(); showNotification('Event approved!'); }
}
function rejectEvent(id) {
    const event = events.find(e => e.id === id);
    if (event) { event.status = 'rejected'; renderEvents(); showNotification('Event rejected!'); }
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