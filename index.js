// Endpoint https://api.dictionaryapi.dev

const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.querySelector('#search');
    const submitBtn = document.querySelector('#submitBtn');

    if (!userInput || !submitBtn) return;

    // Event: Click
    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const wordToSearch = userInput.value.trim();
        if (!wordToSearch) {
            clearInputs();
            displayError('Please enter a word to search.');
            return;
        }
        fetchWordResult(wordToSearch);
    });

    // Event: "Enter" key
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            submitBtn.click();
        }
    });
});

// Fetch using async/await
async function fetchWordResult(word) {
    try {
        const response = await fetch(`${DICTIONARY_API}${word}`);
        if (!response.ok) {
            clearInputs();
            const errText = await response.text();
            displayError(`No results for "${word}".`);
            return;
        }
        const data = await response.json();
        displayResults(data);
        
    } catch (error) {
        clearInputs();
        console.error('Error fetching result:', error);
        displayError('An error occurred while fetching results.');
    }
}

// Create HTML and display fetch results
function displayResults(results) {
    clearInputs();
    const resultDisplay = document.querySelector('#results');
    if (!resultDisplay) return;
    resultDisplay.innerHTML = '';

    if (!Array.isArray(results) || results.length === 0) {
        displayError('No definitions found.');
        return;
    }

    // Display the first result
    const entry = results[0];

    const wordTitle = document.createElement('h2');
    wordTitle.textContent = entry.word || '';
    resultDisplay.appendChild(wordTitle);

    if (entry.meanings && entry.meanings.length) {
        entry.meanings.forEach((meaning) => {
            const partOfSpeech = document.createElement('h4');
            partOfSpeech.textContent = meaning.partOfSpeech || '';
            resultDisplay.appendChild(partOfSpeech);

            if (meaning.definitions && meaning.definitions.length) {
                const ul = document.createElement('ul');
                meaning.definitions.forEach((def) => {
                    const li = document.createElement('li');
                    li.textContent = def.definition || '';
                    ul.appendChild(li);
                });
                resultDisplay.appendChild(ul);
            }
        });
    } else {
        displayError('No meanings found for this word.');
    }
}

// Error Message function
function displayError(message) {
    const errorElement = document.querySelector('#error-message');
    if (!errorElement) return;
    errorElement.textContent = message || 'An error occurred.';
    errorElement.classList.add('error');
    errorElement.classList.remove('hidden');
}

// Clear Input function
function clearInputs() {
    const userInput = document.querySelector('#search');
    const errorMessage = document.querySelector('#error-message');
    const results = document.querySelector('#results');
    if (userInput) userInput.value = '';
    if (errorMessage) {
        errorMessage.classList.add('hidden');
        errorMessage.textContent = '';
    }
    if (results) results.innerHTML = '';
}

