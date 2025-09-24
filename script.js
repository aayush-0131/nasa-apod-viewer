// Get the elements from the HTML
const titleEl = document.getElementById('apod-title');
const imageEl = document.getElementById('apod-image');
const explanationEl = document.getElementById('apod-explanation');

// --- 🔽 PASTE YOUR NASA API KEY BETWEEN THE QUOTES 🔽 ---
const apiKey = 'xSqe11hfDDZS1HiH1naqf3jJ2aQCS5ydWQSdYxnF'; 
const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

// Function to fetch data from NASA API
const getApodData = async () => {
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.media_type === 'image') {
            titleEl.textContent = data.title;
            imageEl.src = data.url;
            imageEl.alt = data.title;
            imageEl.style.display = 'block';
            explanationEl.textContent = data.explanation;
        } else {
            titleEl.textContent = data.title;
            explanationEl.textContent = `Today's APOD is a video. Watch it here: ${data.url}. \n\n${data.explanation}`;
            imageEl.style.display = 'none';
        }
    } catch (error) {
        titleEl.textContent = 'Error Fetching Data';
        explanationEl.textContent = 'Could not fetch data from NASA API. Please check the API key or try again later.';
        console.error('Error:', error);
    }
};

getApodData();