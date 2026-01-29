

const form = document.querySelector('#form');
const output = document.querySelector('#output');

form.addEventListener('submit', (e) => {
	// blocca il submit del form
	e.preventDefault();

	const title = document.querySelector('#title').value;
	const message = document.querySelector('#message').value;

	output.innerHTML = `<article>
						<h2>${title}</h2>
						<p>${message}</p>
						</article>`;

});