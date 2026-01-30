

const form = document.querySelector('#form');
const output = document.querySelector('#output');

form.addEventListener('submit', (e) => {
	// Blocca il submit del form
	e.preventDefault();

	const title = document.querySelector('#title').value;
	const message = document.querySelector('#message').value;

	if (title.trim() && message.trim()) {

		const date = new Date();
		const formatDate = date.toLocaleDateString();
		const ore = date.getHours();
		const minuti = date.getMinutes().toString().padStart(2, "0");
		const secondi = date.getSeconds().toString().padStart(2, "0");

		output.innerHTML = `<article>
							<small>Pubblicato in data ${formatDate} alle ore ${ore}:${minuti}:${secondi}</small>
							<h2>${title}</h2>
							<p>${message}</p>
							</article>`;

		// Pulisce i campi di input
		document.querySelector('#title').value = "";
		document.querySelector('#message').value = "";

	} else {
		
		alert("Tutti i campi sono obbligatori");
	}

});