let events = [
    { id: 1, name: 'Hackathon', skills: ['coding'], body: 'Tech Club', date: '2024-06-10', venue: 'Auditorium', teamSize: 4 },
    { id: 2, name: 'Music Night', skills: ['music'], body: 'Cultural Society', date: '2024-06-15', venue: 'Main Hall', teamSize: 5 }
];
let pastEvents = [
    { id: 1, name: 'Art Fest', images: ['https://via.placeholder.com/120', 'https://via.placeholder.com/120'] }
];
let myTeam = null;
function renderEvents(filterSkill = '', filterBody = '') {
    const list = document.getElementById('events-list');
    let filtered = events;
    if (filterSkill) filtered = filtered.filter(e => e.skills.includes(filterSkill.toLowerCase()));
    if (filterBody) filtered = filtered.filter(e => e.body.toLowerCase().includes(filterBody.toLowerCase()));
    list.innerHTML = filtered.map(e => `<div><b>${e.name}</b> (${e.body}) - ${e.date} @ ${e.venue} | Team Size: ${e.teamSize}</div>`).join('');
    // Populate registration select
    const regSelect = document.getElementById('register-event-select');
    regSelect.innerHTML = filtered.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
}
function filterEvents() {
    const skill = document.getElementById('filter-skill').value;
    const body = document.getElementById('filter-body').value;
    renderEvents(skill, body);
}
function renderGallery() {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = pastEvents.map(e => `<div><b>${e.name}</b><br>${e.images.map(img => `<img src='${img}'>`).join('')}</div>`).join('');
}
function formTeam() {
    const name = document.getElementById('team-name').value;
    const mates = document.getElementById('teammates').value.split(',').map(s => s.trim()).filter(Boolean);
    if (name && mates.length > 0) {
        myTeam = { name, mates };
        document.getElementById('team-info').innerText = `Team: ${name}, Members: ${mates.join(', ')}`;
    } else {
        alert('Enter team name and at least one teammate.');
    }
}
function registerForEvent() {
    const eventId = parseInt(document.getElementById('register-event-select').value);
    const event = events.find(e => e.id === eventId);
    if (!myTeam) {
        document.getElementById('registration-status').innerText = 'Form a team first!';
        return;
    }
    if (myTeam.mates.length + 1 > event.teamSize) {
        document.getElementById('registration-status').innerText = 'Team size exceeds limit!';
        return;
    }
    document.getElementById('registration-status').innerText = 'Registered (mock)!';
}
window.onload = function() {
    renderEvents();
    renderGallery();
}; 