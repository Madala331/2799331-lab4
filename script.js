const input = document.getElementById('country-input');
const searchBtn = document.getElementById('search-btn');
const spinner = document.getElementById('loading-spinner');
const countryInfo = document.getElementById('country-info');
const borderingCountries = document.getElementById('bordering-countries');
const errorMessage = document.getElementById('error-message');

async function searchCountry(countryName) {
    if (!countryName) return;

    try {
       
        errorMessage.classList.add('hidden');
        countryInfo.classList.add('hidden');
        borderingCountries.classList.add('hidden');
        
        borderingCountries.innerHTML = '';

    
        spinner.classList.remove('hidden');

        
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`);
        if (!response.ok) throw new Error("Country not found");
        const data = await response.json();

        const country = data[0];

       
        countryInfo.innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;
        countryInfo.classList.remove('hidden');

       
        if (country.borders && country.borders.length > 0) {
            const borderResponse = await fetch(
                `https://restcountries.com/v3.1/alpha?codes=${country.borders.join(',')}`
            );
            const borderData = await borderResponse.json();

            borderingCountries.innerHTML = borderData.map(border => `
                <div class="border-card">
                    <h4>${border.name.common}</h4>
                    <img src="${border.flags.svg}" alt="${border.name.common} flag">
                </div>
            `).join('');

            borderingCountries.classList.remove('hidden');
        }

    } catch (error) {
        errorMessage.textContent = "Sorry, we couldn't find that country. Please try again.";
        errorMessage.classList.remove('hidden');
    } finally {
       
        spinner.classList.add('hidden');
    }
}


searchBtn.addEventListener('click', () => {
    searchCountry(input.value.trim());
});

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCountry(input.value.trim());
    }
});