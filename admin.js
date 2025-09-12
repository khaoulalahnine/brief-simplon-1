
document.addEventListener('DOMContentLoaded', () => {
  const adminCardsContainer = document.getElementById('adminCards');
  const statusFilter = document.querySelector('select');   // your <select> for filtering
  let allRequests = [];                                    // store all requests locally

  // ---- Stats Elements ----
  const stats = {
    enAttente : document.querySelector('.grid > div:nth-child(1) .text-xl'),
    approuvees: document.querySelector('.grid > div:nth-child(2) .text-xl'),
    refusees  : document.querySelector('.grid > div:nth-child(3) .text-xl'),
    total     : document.querySelector('.grid > div:nth-child(4) .text-xl')
  };

  // ---- Update Stats ----
  function updateStats(data) {
    stats.enAttente.textContent = data.filter(r => r.status === 'En attente').length;
    stats.approuvees.textContent = data.filter(r => r.status === 'Approuvée').length;
    stats.refusees.textContent = data.filter(r => r.status === 'Refusée').length;
    stats.total.textContent = data.length;
  }

  // ---- Render Cards ----
  function renderCards(list) {
    adminCardsContainer.innerHTML = '';

    if (list.length === 0) {
      adminCardsContainer.innerHTML =
        '<p class="text-gray-500 text-center">Aucune demande à afficher.</p>';
      updateStats(allRequests);
      return;
    }

    list.forEach(req => {
      const card = document.createElement('div');
      card.className = 'card-fixed fade-in bg-white shadow rounded p-4';

      let badgeClass = '';
      if (req.status === 'En attente') badgeClass = 'pending';
      else if (req.status === 'Approuvée') badgeClass = 'approved';
      else if (req.status === 'Refusée') badgeClass = 'rejected';

      card.innerHTML = `
        <div class="flex justify-between items-start">
          <div>
            <h3 class="font-semibold text-lg">${req.nom}</h3>
            <p class="text-sm text-gray-500">Profession: ${req.profession}</p>
            <p class="text-sm text-gray-600 mt-2">Type de congé: ${req.type}</p>
            <p class="text-sm text-gray-600">Du ${req.start} au ${req.end}</p>
            <p class="text-sm text-gray-600 mt-2 overflow-hidden">
              Justification: ${req.reason}
            </p>
          </div>
          <span class="badge ${badgeClass}">${req.status}</span>
        </div>

        <div class="flex gap-2 mt-4">
          <button class="btn-small approve">Approuver</button>
          <button class="btn-small danger reject">Refuser</button>
        </div>
      `;

      // Buttons
      card.querySelector('.approve')
        .addEventListener('click', () => handleAction(req.id, 'Approuvée'));
      card.querySelector('.reject')
        .addEventListener('click', () => handleAction(req.id, 'Refusée'));

      adminCardsContainer.appendChild(card);
    });

    updateStats(allRequests);
  }

  // ---- Load all requests ----
  function loadCards() {
    axios.get('http://localhost:4000/conges')
      .then(res => {
        allRequests = res.data;
        renderCards(allRequests);
      })
      .catch(err => {
        console.error('Erreur lors de la récupération des données:', err);
        adminCardsContainer.innerHTML =
          '<p class="text-red-500 text-center">Impossible de charger les demandes.</p>';
      });
  }

  // ---- Approve / Reject ----
  function handleAction(id, newStatus) {
    axios.patch(`http://localhost:4000/conges/${id}`, { status: newStatus })
      .then(() => {
        const i = allRequests.findIndex(r => r.id === id);
        if (i > -1) allRequests[i].status = newStatus;

        const filter = statusFilter.value;
        let toRender = allRequests;

        if (filter !== 'Tous les statuts') {
          toRender = allRequests.filter(r => r.status === filter);
        }
        renderCards(toRender);
      })
      .catch(err => {
        console.error('Erreur lors de la mise à jour du statut:', err);
        alert('Impossible de mettre à jour le statut.');
      });
  }

  // ---- Filter change ----
  statusFilter.addEventListener('change', () => {
    const val = statusFilter.value;
    if (val === 'Tous les statuts') renderCards(allRequests);
    else renderCards(allRequests.filter(r => r.status === val));
  });

  loadCards();
});

