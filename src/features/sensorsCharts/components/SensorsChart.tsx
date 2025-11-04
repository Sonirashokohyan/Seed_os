import React from 'react'
import { LineChart } from '@mantine/charts'

interface ChartProps {
  data: { date: string; [key: string]: number | string }[];
  series: { name: string; color: string }[];
  title?: string;
  unit?: string;
  curveType?: 'linear' | 'natural' | 'step' | 'monotone';
  height?: number;
}

const SensorsChart: React.FC<ChartProps> = ({
  data,
  series,
  title = '',
  unit = '',
  curveType = 'natural',
  height = 300
}) => {
  return (
    <LineChart
      h={height}
      data={data}
      strokeDasharray="1 0"
      dataKey="date"
      series={series}
      curveType={curveType}
      yAxisProps={{
        domain: ['auto', 'auto'],
        tickCount: 7,
        tickFormatter: (value: number) => {
          if (unit === '°C') {
            return value > 0 ? `+${value}${unit}` : `${value}${unit}`;
          }
          return `${value}${unit}`;
        }
      }}
      style={{ marginBlock: '1rem', width: '100%', padding: '1rem' }}
    />
  )
}

export default SensorsChart