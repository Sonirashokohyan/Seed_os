import React from 'react'
import { temperatureData, humidityData, co2Data , illuminationData } from '../data/charts';
import { ChartMain } from '../styles';
import SensorsChart from './SensorsChart';
const SensorsCharts = () => {
  

  return (
    <ChartMain>
      <div>
        <h2>Air Temperature</h2>
        <SensorsChart
          data={temperatureData} series={[{ name: 'temperature', color: 'indigo.6' }]} unit="°C" />
      </div>
      <div>
        <h2>Air Humidity</h2>
        <SensorsChart data={humidityData} series={[{ name: 'humidity', color: 'blue.6' }]} unit="%" />
      </div>
      <div>
        <h2>СO2</h2>
        <SensorsChart data={co2Data} series={[{ name: 'co2', color: 'green.6' }]} unit="ppm" />
      </div>
      <div>
        <h2>Illumination</h2>
        <SensorsChart data={illuminationData} series={[{ name: 'illumination', color: 'yellow.6' }]} unit="lux" />
      </div>
    </ChartMain>
  )
}

export default SensorsCharts