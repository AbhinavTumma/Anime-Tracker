
const animeInput = document.getElementById('anime-input');
const statusSelect = document.getElementById('status-select');
const addBtn = document.getElementById('add-btn');
const animeList = document.getElementById('anime-list');

//  Add an event listener to the button
addBtn.addEventListener('click', addAnime);


function addAnime() {
    const animeTitle = animeInput.value.trim();
    const animeStatus = statusSelect.value;

    // Check if the user actually typed something
    if (animeTitle === '') {
        alert('Please enter an anime title!');
        return;
    }

    // Create a new list item (li) element
    const li = document.createElement('li');

    // Set the internal HTML structure of this new list item
    li.innerHTML = `
        <span><strong>${animeTitle}</strong> - <small>${animeStatus}</small></span>
        <button class="delete-btn">❌</button>
    `;

    // Add a delete event to the individual ❌ button
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
    });

    // Append the new list item to our main list
    animeList.appendChild(li);

    // Clear the input field for the next entry
    animeInput.value = '';
}