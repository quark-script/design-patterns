package observer;

public class ForecastDisplay implements Observer, DisplayElement {
    private float pressure;
    private WeatherData weatherData;

    public ForecastDisplay(WeatherData weatherData){
        this.weatherData = weatherData;
        weatherData.registerObserver(this);
    }

    public void update(){
        this.pressure = weatherData.getPressure();
        display();
    }

    public void display(){
        System.out.println("Forecase pressure is " + pressure);
    }
}
