const searchText = document.getElementById("location-txt");
const searchButton = document.getElementById("search-btn");

async function getData() {
    const locationLabel = document.getElementById("location-label");
    const temp = document.getElementById("temp-info");
    const uvindex = document.getElementById("uvindex-info");
    const condition = document.getElementById("condition-info");
    const timezone = document.getElementById("tz-info");
    const description = document.getElementById("desc-text");


    const location = searchText.value;
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=AR3TKUDXEMCRGQLVU2RFCDCMC`;
    try {
        const response = await fetch(url, {mode: "cors"});
        const result = await response.json();
        //console.log(result);
        locationLabel.innerText = result.address;
        temp.innerText = result.currentConditions.temp
        uvindex.innerText = result.currentConditions.uvindex;
        condition.innerText = result.currentConditions.conditions;
        timezone.innerText = result.timezone;
        description.innerText = result.description;
    } catch (error) {
        console.error("Error fetching data:", error);
        locationLabel.innerText = "Location not found";
        temp.innerText = "";
        uvindex.innerText = "";
        condition.innerText = "";
        timezone.innerText = "";
        description.innerText = "Please try a different location.";
    }
    

}

searchButton.addEventListener("click", getData);