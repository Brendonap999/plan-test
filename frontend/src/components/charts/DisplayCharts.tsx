import type { NeoAnalysis } from '@/types';
import { formatDate } from 'date-fns';
import { CardHeader } from '../ui/card';
import LineChart from './LineChart';
import PieChart from './PieChart';
import { useMemo } from 'react';

type NeoHazardStats = {
  label: string;
  count: number;
};

const getHazardData = (data: NeoAnalysis[]): NeoHazardStats[] => {
  const { hazardous, nonHazardous } = data.reduce(
    (acc, item) => {
      item.neos.forEach((neo) => {
        if (neo.is_potentially_hazardous) {
          acc.hazardous++;
        } else {
          acc.nonHazardous++;
        }
      });
      return acc;
    },
    { hazardous: 0, nonHazardous: 0 }
  );

  return [
    { label: 'Haz', count: hazardous },
    { label: 'Non-Haz', count: nonHazardous },
  ];
};

export const DisplayCharts = ({ data }: { data: NeoAnalysis[] }) => {
  const additionalData = useMemo(
    () =>
      data.map((x) => {
        return {
          ...x,
          date_of_analysis: formatDate(x.date_of_analysis, 'yyyy-MM-dd'),
          estimated_energy:
            (x.max_velocity * (x.avg_diameter_min + x.avg_diameter_max)) /
            2 /
            1000,
          miss_distance: x.smallest_miss_distance / 100000,
        };
      }),
    [data]
  );

  const hazardData = useMemo(() => getHazardData(data), [data]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <div className="w-full">
        <CardHeader>NEO Counts</CardHeader>
        <LineChart data={data} xKey="date_of_analysis" yKey="total_neo_count" />
      </div>
      <div className="w-full">
        <CardHeader>Estimated Max Energy (max V * avg diameter)</CardHeader>
        <LineChart
          data={additionalData}
          xKey="date_of_analysis"
          yKey="estimated_energy"
        />
      </div>
      <div className="w-full">
        <CardHeader>Smallest Miss Distance (100km)</CardHeader>
        <LineChart
          data={additionalData}
          xKey="date_of_analysis"
          yKey="miss_distance"
        />
      </div>
      <div className="w-full">
        <CardHeader>Hazardous vs Non-Hazardous</CardHeader>
        <PieChart data={hazardData} labelKey="label" valueKey="count" />
      </div>
    </div>
  );
};
