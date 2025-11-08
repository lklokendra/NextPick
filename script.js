document.addEventListener('DOMContentLoaded', () => {

    const filterForm = document.getElementById('filter-form');
    const questionContainers = document.querySelectorAll('.question');
    const modalOverlay = document.getElementById('questionnaire-modal');
    const modalContent = document.querySelector('#questionnaire-modal .modal-content');
    
    let userFilters = {};

    // Sample list of movies to "suggest"
    const mockSuggestions = [
        "Inception", "The Martian", "Parasite", 
        "La La Land", "Mad Max: Fury Road", "Arrival"
    ];

    // Function to render the success screen with action buttons
    function showRecommendationScreen(movieTitle) {
        // Build the HTML for the success screen
        const filterSummary = Object.entries(userFilters).map(([key, value]) => 
            `<li>**${key.charAt(0).toUpperCase() + key.slice(1)}:** ${value.charAt(0).toUpperCase() + value.slice(1)}</li>`
        ).join('');

        modalContent.innerHTML = `
            <a href="#" class="close-button">&times;</a>
            <h2>✅ Recommendation Found!</h2>
            <div class="glass-modal-content-scroll">
                <p>We used your specific filters to find your perfect movie:</p>
                <h3 style="font-size: 1.8rem; color: var(--accent-color); margin: 1rem 0;">${movieTitle}</h3>
                
                <ul style="list-style: none; padding: 20px; text-align: left; max-width: 300px; margin: 0 auto; border: 1px solid var(--glass-border); border-radius: 10px;">
                    ${filterSummary}
                </ul>
                
                <div class="post-suggestion-actions" style="margin-top: 2rem; display: flex; flex-direction: column; gap: 0.75rem; align-items: center;">
                    
                    <button id="suggest-another-btn" class="find-movie-btn" style="background-color: #555;">Suggest Another Movie</button>
                    <button id="change-preference-btn" class="cta-button">Change Preferences</button>
                    
                    <hr style="width: 50%; margin: 1.5rem auto; border-color: var(--glass-border);">

                    <button id="add-to-list-btn" class="cta-button" data-movie-name="${movieTitle}">➕ Add to My List</button> 
                    <button id="already-watched-btn" class="cta-button" style="border-color: #7f7f7f; color: #7f7f7f;">✔️ Already Watched</button>
                </div>
            </div>
        `;

        // Attach event listeners to the new buttons
        
        // 1. Suggest Another Movie (Re-runs suggestion logic with existing filters)
        document.getElementById('suggest-another-btn').addEventListener('click', () => {
            // Suggests a different random movie from the mock list
            showRecommendationScreen(mockSuggestions[Math.floor(Math.random() * mockSuggestions.length)]);
        });

        // 2. Change Preference (Takes user back to the empty form)
        document.getElementById('change-preference-btn').addEventListener('click', () => {
            // Clears filters and reloads the form content
            userFilters = {};
            renderFormContent();
        });

        // 3. Add to My List (API CALL SIMULATION)
        document.getElementById('add-to-list-btn').addEventListener('click', (e) => {
            const movie = e.currentTarget.dataset.movieName;
            
            // Disable button and change text while processing
            e.currentTarget.disabled = true;
            e.currentTarget.textContent = 'Adding...';

            // This is a simulated alert for the user's experience:
            setTimeout(() => {
                e.currentTarget.textContent = '✅ Added to My List!';
                e.currentTarget.style.backgroundColor = 'green';
                e.currentTarget.style.color = '#000';
                e.currentTarget.style.border = 'none';
                e.currentTarget.disabled = true;
                alert(`${movie} has been added to your NextPick Watchlist! (Simulated API call)`);
            }, 500);
        });

        // 4. Already Watched (Marks status)
        document.getElementById('already-watched-btn').addEventListener('click', (e) => {
            const movieTitle = e.currentTarget.dataset.movieName;
            e.currentTarget.textContent = '☑️ Watched!';
            e.currentTarget.disabled = true;
            e.currentTarget.style.color = '#333';
            e.currentTarget.style.borderColor = '#333';
            alert(`Okay, we've marked "${movieTitle}" as already watched!`);
        });

    }

    // Function to render the initial form content
    function renderFormContent() {
         modalContent.innerHTML = `
            <a href="#" class="close-button">&times;</a>
            <h2>Find Your Perfect **NextPick**</h2>
            <div class="glass-modal-content-scroll">
                <form id="filter-form">
                    <div class="question" data-filter-key="mood"><h3>1. What's your current **Mood**? (Pick One)</h3><div class="options"><button type="button" data-value="comedy">😂 Comedy</button><button type="button" data-value="thrill">😱 Thrill/Suspense</button><button type="button" data-value="drama">😢 Drama</button><button type="button" data-value="romance">❤️ Romance</button></div></div>
                    <div class="question" data-filter-key="genre"><h3>2. Pick a favorite **Genre**. (Pick One)</h3><div class="options"><button type="button" data-value="sci-fi">🚀 Sci-Fi</button><button type="button" data-value="action">💥 Action</button><button type="button" data-value="fantasy">🐉 Fantasy</button><button type="button" data-value="horror">👻 Horror</button><button type="button" data-value="documentary">🔍 Docu/Real-life</button></div></div>
                    <div class="question" data-filter-key="era"><h3>3. Which **Decade** feels right? (Pick One)</h3><div class="options"><button type="button" data-value="2020s">2020s (Current)</button><button type="button" data-value="2010s">2010s</button><button type="button" data-value="2000s">2000s</button><button type="button" data-value="90s">90s (Classic)</button></div></div>
                    <div class="question" data-filter-key="length"><h3>4. How much **Time** do you have? (Pick One)</h3><div class="options"><button type="button" data-value="short">Under 90 min</button><button type="button" data-value="medium">90 - 120 min</button><button type="button" data-value="long">Over 120 min</button></div></div>
                    <div class="question" data-filter-key="rating"><h3>5. What **Rating** score do you prefer? (Pick One)</h3><div class="options"><button type="button" data-value="high">Highly Rated (8.0+)</button><button type="button" data-value="medium">Well-Rated (6.5+)</button><button type="button" data-value="new">New/Unproven</button></div></div>
                    <button type="submit" class="find-movie-btn">Suggest My Movie</button>
                </form>
            </div>
        `;
        // Re-attach listeners to the form and buttons after re-rendering
        attachFormListeners();
    }

    function attachFormListeners() {
        // --- 1. Filter Button Logic: Enforce Single Selection Per Question ---
        document.querySelectorAll('.question').forEach(question => {
            const buttons = question.querySelectorAll('button');
            const filterKey = question.dataset.filterKey;

            buttons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const selectedButton = e.currentTarget;
                    const selectedValue = selectedButton.dataset.value;

                    // Deselect all other buttons in the *same* question group
                    buttons.forEach(btn => {
                        btn.classList.remove('selected-option');
                    });

                    // Select the clicked button
                    selectedButton.classList.add('selected-option');

                    // Store the selection
                    userFilters[filterKey] = selectedValue;
                });
            });
        });

        // --- 2. Form Submission Logic ---
        document.querySelector('#filter-form').addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const answeredCount = Object.keys(userFilters).length;
            const totalQuestions = document.querySelectorAll('.question').length;

            if (answeredCount < totalQuestions) {
                alert(`Please answer all ${totalQuestions} questions before suggesting a movie. You have answered ${answeredCount}.`);
                return;
            }

            // SIMULATE: Pick a random movie based on filters
            const suggestedMovie = mockSuggestions[Math.floor(Math.random() * mockSuggestions.length)];
            
            // Show the result screen
            showRecommendationScreen(suggestedMovie);
        });
    }

    // Initial attachment of listeners
    attachFormListeners();
});