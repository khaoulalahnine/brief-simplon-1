document.getElementById('leaveForm').addEventListener('submit', function(e) {
  e.preventDefault(); 
  const form = e.target;
  const formData = new FormData(form);
  const data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });

  data.status = 'En attente';

  // Axios posts the data to your server
  axios.post('http://localhost:4000/conges', data)
    .then(response => {
      console.log('Demande soumise avec succès:', response.data);
      alert('Votre demande de congé a été soumise.');
      form.reset(); 
    })
    .catch(error => {
      console.error('Erreur lors de la soumission:', error);
      alert('Une erreur est survenue.');
    });
});