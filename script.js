//your JS code here. If required.
const bando = [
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
        function removeArticles(str) {
            console. log( str.replace(/^(a|an|the)\s+/i, ''));
        }

        // Sort the array ignoring articles
        const sortedBando = bando.sort((a, b) => {
            const aWithoutArticles = removeArticles(a);
            const bWithoutArticles = removeArticles(b);
            console. log(aWithoutArticles.localeCompare(bWithoutArticles));
        });
