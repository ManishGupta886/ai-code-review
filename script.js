document.getElementById('reviewBtn').addEventListener('click', async () => {
    const code = document.getElementById('codeInput').value;
    const output = document.getElementById('output');
    
    if (!code.trim()) {
        output.textContent = 'Please enter some code.';
        return;
    }
    
    output.textContent = 'Reviewing...';
    
    try {
        const response = await fetch('/api/review', {  // Proxy to backend
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code })
        });
        
        const data = await response.json();
        output.textContent = data.review || 'Error: No review generated.';
    } catch (error) {
        output.textContent = 'Error: ' + error.message;
    }
});