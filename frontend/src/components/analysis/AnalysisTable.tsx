import type { NeoAnalysis } from '@/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';

type AnalysisTableProps = {
  data: NeoAnalysis[];
};

export const AnalysisTable = ({ data }: AnalysisTableProps) => {
  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Count</TableHead>
            <TableHead>Min Avg. Diameter</TableHead>
            <TableHead>Max Avg. Diameter</TableHead>
            <TableHead>Smallest Miss Distance</TableHead>
            <TableHead>Max max_velocity</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((record) => (
            <TableRow key={record.id}>
              <TableCell>{record.date_of_analysis}</TableCell>
              <TableCell>{record.total_neo_count}</TableCell>
              <TableCell>{record.avg_diameter_min}</TableCell>
              <TableCell>{record.avg_diameter_max}</TableCell>
              <TableCell>{record.smallest_miss_distance}</TableCell>
              <TableCell>{record.max_velocity}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
