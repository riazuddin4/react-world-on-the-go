import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {

    const [visistedCountrise, setVisitedCountries] = useState([]);
    const [visistedFlags, setVisitedFlags] = useState([]);

    const handleVisitedCountries = (country) => {
        // console.log("visited country", country);
        const newVisitedCountries = [...visistedCountrise, country];
        setVisitedCountries(newVisitedCountries)
    }

    const handleVisitedFlag = (flag) =>{
        console.log("flags added", flag);
        const newVisitedFlag = [...visistedFlags, flag];
        setVisitedFlags(newVisitedFlag)
    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countriesData)
    // console.log(countries)
    return (
        <div >
            <h1>In the country: {countries.length}</h1>

            <h3>Totle Country Visited: {visistedCountrise.length}</h3>
            <h3>Totle Flags Visited: {visistedFlags.length}</h3>
            <ol>
                {
                    visistedCountrise.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
            <div className='visited-flages-contener'>
                {
                    visistedFlags.map((flag, index) => <img key={index} src={flag}></img>)
                }
            </div>
            
            <div className='countries'>

            {
                countries.map( country => <Country key={country.cca3.cca3} country={country} handleVisitedCountries={handleVisitedCountries}
                handleVisitedFlag={handleVisitedFlag}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;