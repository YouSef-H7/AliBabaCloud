document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('callApiBtn');
    const resultBox = document.getElementById('result');
    const serverTimeSpan = document.getElementById('serverTime');

    // Fetch initial health/time
    fetch('/health')
        .then(res => res.json())
        .then(data => {
            if (data.time) {
                serverTimeSpan.textContent = new Date(data.time).toLocaleString();
            }
        })
        .catch(err => console.error('Health check failed', err));

    btn.addEventListener('click', async () => {
        resultBox.textContent = 'Loading...';
        try {
            const res = await fetch('/api/info');
            const data = await res.json();
            resultBox.textContent = JSON.stringify(data, null, 2);
            
            // Update time if returned
            if (data.timestamp) {
                serverTimeSpan.textContent = new Date(data.timestamp).toLocaleString();
            }
        } catch (err) {
            resultBox.textContent = 'Error: ' + err.message;
        }
    });
});
