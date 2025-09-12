document.addEventListener('DOMContentLoaded', () => {
  const API = 'http://localhost:4000/conges';
  const currentUserName = 'KHAOULA LAHNINE'; // Nom du seul utilisateur

  const leaveList = document.getElementById('leaveList');
  const solde = document.getElementById('solde');
  const approuves = document.getElementById('approuves');
  const attente = document.getElementById('attente');
  const refuses = document.getElementById('refuses');

  // Afficher les congés
  function renderLeaves(leaves) {
    leaveList.innerHTML = '';
    let approved = 0, pending = 0, refused = 0;

    leaves.forEach(l => {
      if (l.status === 'Approuvée') approved++;
      if (l.status === 'En attente') pending++;
      if (l.status === 'Refusée') refused++;

      const badgeClass = 
        l.status === 'Approuvée' ? 'approved' :
        l.status === 'Refusée' ? 'refused' : 'pending';

      const div = document.createElement('div');
      div.className = 'leave-item card fade-in';
      div.innerHTML = `
        <div class="leave-header">
          <h4>${l.type} <span class="badge ${badgeClass}">${l.status}</span></h4>
          ${l.status === 'En attente' ? `
          <div class="actions">
            <button class="btn-small" data-id="${l.id}" data-action="edit">✏ Modifier</button>
            <button class="btn-small danger" data-id="${l.id}" data-action="delete">✖ Annuler</button>
          </div>` : ''}
        </div>
        <p>Du ${l.start} au ${l.end} – <b>${l.days || 0}</b> jours</p>
        ${l.reason ? `<small>${l.reason}</small>` : ''}
      `;
      leaveList.appendChild(div);
    });

    solde.textContent = 30 - approved;
    approuves.textContent = approved;
    attente.textContent = pending;
    refuses.textContent = refused;
  }

  // Charger les congés pour Khaoula
  function loadLeaves() {
    axios.get(API)
      .then(res => {
        const myLeaves = res.data.filter(l => l.nom.toUpperCase() === currentUserName);
        renderLeaves(myLeaves);
      })
      .catch(() => {
        leaveList.innerHTML = '<p class="text-red-500">Erreur de chargement.</p>';
      });
  }

  // Événement clic pour éditer ou supprimer
  leaveList.addEventListener('click', e => {
    const id = e.target.dataset.id;
    if (!id) return;

    const leaveDiv = e.target.closest('.leave-item');
    if (!leaveDiv) return;

    // Supprimer
    if (e.target.dataset.action === 'delete') {
      axios.delete(`${API}/${id}`).then(loadLeaves);
    }

    // Modifier type, justification et durée
    if (e.target.dataset.action === 'edit') {
      const leave = leaveDiv; // card actuelle

      const type = prompt('Modifier le type de congé:', leave.querySelector('h4').textContent.split(' ')[0]);
      const reason = prompt('Modifier la justification:', leave.querySelector('small') ? leave.querySelector('small').textContent : '');
      const start = prompt('Modifier date début (YYYY-MM-DD):', leave.querySelector('p').textContent.split(' ')[1]);
      const end = prompt('Modifier date fin (YYYY-MM-DD):', leave.querySelector('p').textContent.split(' ')[3]);
      const days = prompt('Modifier nombre de jours:', leave.querySelector('b').textContent);

      axios.patch(`${API}/${id}`, {
        type: type || undefined,
        reason: reason || undefined,
        start: start || undefined,
        end: end || undefined,
        days: days || undefined
      }).then(loadLeaves);
    }
  });

  loadLeaves();
});
