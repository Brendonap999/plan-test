import { subDays, formatDate } from 'date-fns';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import CalendarInput from '../calendar-input';
import { Card, CardHeader, CardTitle } from '../ui/card';
import type { NeoAnalysis } from '@/types';
import { API_URLS } from '@/lib/urls';
import { AnalysisTable } from './AnalysisTable';
import { DisplayCharts } from '../charts/DisplayCharts';
import { Button } from '../ui/button';

export const Analysis = () => {
  const [analysisData, setAnalysisData] = useState<NeoAnalysis[]>([]);
  const [startDate, setStartDate] = useState<Date | undefined>(
    subDays(new Date(), 14)
  );
  const [endDate, setEndDate] = useState<Date | undefined>(new Date());
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleFilter = () => {
    if (startDate && endDate && startDate > endDate) {
      toast.error('Start date cannot be after end date');
      return;
    }

    fetchAnalysis(startDate, endDate);
  };

  const fetchAnalysis = async (
    selectedStartDate: Date | undefined,
    selectedEndDate: Date | undefined
  ) => {
    const params = new URLSearchParams({
      perPage: '15',
      ...((selectedStartDate && {
        start_date: formatDate(selectedStartDate, 'yyyy-MM-dd'),
      }) ||
        {}),
      ...((selectedEndDate && {
        end_date: formatDate(selectedEndDate, 'yyyy-MM-dd'),
      }) ||
        {}),
    });

    try {
      setIsLoading(true);
      const res = await fetch(`${API_URLS.analysis}?${params.toString()}`);

      if (!res.ok) {
        throw new Error(`Failed to load analysis data (${res.status})`);
      }

      const { data } = await res.json();

      const parsedData = data.map((item: NeoAnalysis) => ({
        ...item,
        date_of_analysis: formatDate(item.date_of_analysis, 'yyyy-MM-dd'),
        avg_diameter_min: parseFloat(item.avg_diameter_min.toFixed(2)),
        avg_diameter_max: parseFloat(item.avg_diameter_max.toFixed(2)),
        max_velocity: parseFloat(item.max_velocity.toFixed(2)),
        smallest_miss_distance: parseFloat(
          item.smallest_miss_distance.toFixed(2)
        ),
      }));
      setAnalysisData(parsedData);
    } catch (error) {
      console.error('Error fetching analysis data:', error);
      toast.error('Error fetching analysis data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalysis(startDate, endDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Card className="w-full">
        <CardHeader className="flex flex-col gap-4">
          <CardTitle>NEO Analysis Table</CardTitle>
          <div className="flex gap-2 justify-center items-start md:items-end md:flex-row flex-col">
            <CalendarInput
              date={startDate}
              setDate={setStartDate}
              label="start"
            />
            <CalendarInput date={endDate} setDate={setEndDate} label="end" />
            <Button
              onClick={handleFilter}
              className="flex justify-center cursor-pointer"
              disabled={isLoading}
            >
              Filter
            </Button>
          </div>
        </CardHeader>
        <AnalysisTable data={analysisData} />
      </Card>

      <Card className="w-full">
        <CardHeader>
          <CardTitle>NEO Graphs</CardTitle>
        </CardHeader>
        <DisplayCharts data={analysisData} />
      </Card>
    </>
  );
};
