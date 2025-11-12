import { formatDate } from 'date-fns';
import { useState } from 'react';
import { toast } from 'sonner';
import CalendarInput from './calendar-input';
import { Card, CardHeader, CardTitle } from './ui/card';
import { Spinner } from './ui/spinner';
import { API_URLS } from '@/lib/urls';
import { Button } from './ui/button';

export const ImportNewNeos = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [isImporting, setIsImporting] = useState(false);

  const handleImport = async () => {
    if (date && date > new Date()) {
      toast.error('Future dates are not allowed');
      return;
    }
    if (!date) {
      toast.error('Date is not selected');
      return;
    }

    try {
      setIsImporting(true);

      const params = new URLSearchParams({
        date: formatDate(date, 'yyyy-MM-dd'),
      });

      const response = await fetch(`${API_URLS.ingest}?${params.toString()}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const { message } = await response.json().catch(() => ({
          message: 'Failed to import data',
        }));
        throw new Error(message);
      }

      toast.success('Data imported successfully');
      window.location.reload();
    } catch (error) {
      console.error('Error importing data:', error);
      toast.error(
        error instanceof Error ? error.message : 'Error importing data'
      );
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Import New NEO Data</CardTitle>
        <div className="flex gap-2 justify-start items-center md:items-end md:flex-row flex-col">
          <CalendarInput date={date} setDate={setDate} />
          <Button
            className="cursor-pointer"
            onClick={handleImport}
            disabled={isImporting}
          >
            {isImporting ? (
              <>
                <Spinner /> ...Importing
              </>
            ) : (
              'Import and Analyse'
            )}
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
};
