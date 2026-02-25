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
function renderMyEvents() {
  const list = document.getElementById('events-list');
  list.innerHTML = myEvents.map(e => `<div class='event-card' style='opacity:0;transform:translateY(40px);'><b>${e.name}</b> (${e.status}) - ${e.date} @ ${e.venue}</div>`).join('');
  Array.from(list.children).forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'opacity 0.5s, transform 0.5s';
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }, 80 * i);
  });
}
function renderCalendar() {
    const calendar = document.getElementById('calendar');
    calendar.innerHTML = '<b>Venue Calendar (Mock)</b><br>' + myEvents.map(e => `${e.date}: ${e.venue} (${e.name})`).join('<br>');
}
window.onload = function() {
    renderMyEvents();
    renderCalendar();
};
document.getElementById('create-event-form')?.addEventListener('submit', function(e) {
  showNotification('Event submitted for approval!');
}); 