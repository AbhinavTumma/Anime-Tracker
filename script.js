const animeInput = document.getElementById('anime-input');
const statusSelect = document.getElementById('status-select');
const addBtn = document.getElementById('add-btn');
const animeList = document.getElementById('anime-list');
const totalCount = document.getElementById('total-count'); 

// 2. Add button event listener
addBtn.addEventListener('click', addAnime);

function addAnime() {
    const animeTitle = animeInput.value.trim();
    const animeStatus = statusSelect.value;

    if (animeTitle === '') {
        alert('Please enter an anime title!');
        return;
    }


    const li = document.createElement('li');

    // Assign a specific color class depending on the dropdown selection
    if (animeStatus === "Watching") {
        li.classList.add('border-watching');
    } else if (animeStatus === "Completed") {
        li.classList.add('border-completed');
    } else if (animeStatus === "Plan to Watch") {
        li.classList.add('border-plan');
    }

    // Set the structure inside the row
    li.innerHTML = `
        <span><strong>${animeTitle}</strong> - <small>${animeStatus}</small></span>
        <button class="delete-btn">❌</button>
    `;

    // Make the delete button work!
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
        updateCounter(); // Recalculate counter when an item is deleted
    });

    // Append the new item to the list
    animeList.appendChild(li);

    // Update the counter display
    updateCounter();

    // Clear input field
    animeInput.value = '';
}

// 4. Helper function to count items currently on screen
function updateCounter() {
    const totalItems = animeList.getElementsByTagName('li').length;
    totalCount.innerText = totalItems;
}