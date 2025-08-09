import { LightningElement, track } from 'lwc';
import getWeatherDetails from '@salesforce/apex/WeatherDetailsClass.getWeatherDetails';

export default class WeatherDetails extends LightningElement {
    cityName = '';
    @track weatherData;

    handleCityChange(event) {
        this.cityName = event.target.value;
    }

    getWeatherData() {
        if (!this.cityName) {
            alert('Please enter a city name');
            return;
        }

        getWeatherDetails({ cityName: this.cityName })
            .then(result => {
                this.weatherData = result;
                console.log('Weather Data:', result);
            })
            .catch(error => {
                console.error('Error fetching weather details:', error);
                alert('Failed to fetch weather data');
            });
    }
}