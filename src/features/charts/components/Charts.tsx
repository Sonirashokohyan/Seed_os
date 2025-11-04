import React from 'react'
import Chart from './Chart';
import { temperatureData, humidityData, co2Data , illuminationData } from '../data/charts';
import { ChartMain } from '../styles';
const Charts = () => {
  

  return (
    <ChartMain>
      <div>
        <h2>Air Temperature</h2>
        <Chart
          data={temperatureData} series={[{ name: 'temperature', color: 'indigo.6' }]} unit="°C" />
      </div>
      <div>
        <h2>Air Humidity</h2>
        <Chart data={humidityData} series={[{ name: 'humidity', color: 'blue.6' }]} unit="%" />
      </div>
      <div>
        <h2>СO2</h2>
        <Chart data={co2Data} series={[{ name: 'co2', color: 'green.6' }]} unit="ppm" />
      </div>
      <div>
        <h2>Illumination</h2>
        <Chart data={illuminationData} series={[{ name: 'illumination', color: 'yellow.6' }]} unit="lux" />
      </div>
    </ChartMain>
  )
}

export default Charts