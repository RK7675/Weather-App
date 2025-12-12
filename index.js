function getdata() {
    let input = document.getElementById("main");
    showWheather(input.value);
}

async function showWheather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '3500daf6a1msh358c415efd259b1p1a035ajsn0571d96eea49',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error("Something went wrong");
        }
        const result = await response.json();
        get(result);
    } catch (error) {
        console.error(error.message);
    }
}

function get(data) {
    let div = document.getElementById("wheather");
    div.innerHTML = `
        <h3>🌎 City: ${data.name}</h3>
        <p>🌡 Temperature: ${data.main.temp}°C</p>
    `;
}
