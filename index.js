const APIKEY = "53a36ae93c182b21f1da76b65ca0a9c5";
function loadData() {
    const city = citynames.value;
    errormsg.innerHTML = "";
    if(city == "" ){
       errormsg.innerHTML="Enter city name";
        citynames.focus();
        return;
    }
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`;
    fetch(URL)
    .then((response)=>{
        if (!response.ok)
            throw new Error (response.statusText);
        return response.json();
         })                                          // Get promise
    .then( (data)=>{
             const {temp , humidity} = data.main;                   
             const icon = data.weather[0].icon;
              const cname = data.name;
            const condition = data.weather[0].description;
            const windspeed = data.wind.speed;
                weatherdetails.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}@4x.png" />
                <div class="details">
                <h3>${humidity}</h3>
               <h3> ${temp}</h3>

                </div>
                 <div class="details">
                                            <p>Condition: ${condition}</p>
                                            <p>Humidity: ${humidity}</p>
                                            <p>Wind Speed: ${windspeed}</p>
                                        </div>
                                        `;

        }) 
    .catch((error)=>{

      errormsg.innerHTML = error;
    
    }
    ); // Handle error
}