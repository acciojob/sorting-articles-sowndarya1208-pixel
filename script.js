//your JS code here. If required.
const bands = [
    'The Plot in You', 
    'The Devil Wears Prada', 
    'Pierce the Veil', 
    'Norma Jean', 
    'The Bled', 
    'Say Anything', 
    'The Midway State', 
    'We Came as Romans', 
    'Counterparts', 
    'Oh, Sleeper', 
    'A Skylit Drive', 
    'Anywhere But Here', 
    'An Old Dog'
];

// Function to remove articles for sorting
function strip(bandName) {
    return bandName.replace(/^(a |an |the )/i, '').trim();
}

// Create a new sorted array without modifying the original
const sortedBands = [...bands].sort((a, b) => {
    const bandA = strip(a);
    const bandB = strip(b);
    return bandA.localeCompare(bandB);
});

// Display the sorted bands (for testing)
console.log(sortedBands);