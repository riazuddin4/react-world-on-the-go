import React, { useState } from 'react';
import './Country.css'


const Country = ({country, handleVisitedCountries, handleVisitedFlag}) => {
    const [Visited, setVisited] = useState(false);


    // console.log(country.name.common)
    // console.log(country)
    // console.log(country.flags.flags.png)
    const handleVisited =() =>{
        // if(Visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        // setVisited(Visited ? false : true)
        setVisited (!Visited);
        handleVisitedCountries(country);
    }
    return (
        <div className={`country ${Visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt="" />
            <h3>Name:{country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>capital: {country.capital.capital}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big country" : "smail country"}</p>

            <button onClick={handleVisited}>
                {Visited ? "Visited" : "Not visisted"}
            </button>
            
            <button onClick={() => {handleVisitedFlag(country?.flags?.flags?.png)}}>Add Visited Flage</button>
        </div>
    );
};

export default Country;