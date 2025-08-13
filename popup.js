const btn = document.querySelector('.picktitlebtn');
const titleDisplay = document.querySelector('.title-display') || createTitleDisplay();

btn.addEventListener('click', async () => {
    try {
        let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        const tabTitle = tab.title;
        console.log('Current tab title:', tabTitle);
        
        // Display the title in popup
        if (titleDisplay) {
            titleDisplay.textContent = `Title: ${tabTitle}`;
            titleDisplay.style.display = 'block';
        }
    } catch (err) {
        console.error('Error getting tab title:', err);
    }
});

// Helper function to create title display element if it doesn't exist
function createTitleDisplay() {
    const display = document.createElement('div');
    display.className = 'title-display';
    display.style.display = 'none';
    document.body.appendChild(display);
    return display;
}
