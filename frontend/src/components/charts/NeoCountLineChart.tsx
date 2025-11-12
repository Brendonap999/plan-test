import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import type { NeoAnalysis } from '@/types';

type NeoCountLineChartProps = {
  data: NeoAnalysis[];
  height?: number;
  x_axis_name?: string;
  y_axis_name?: string;
};

const NeoCountLineChart = ({ data, height = 300 }: NeoCountLineChartProps) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);

  // Observe parent width for responsiveness
  useEffect(() => {
    if (!wrapperRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const newWidth = entries[0].contentRect.width;
      setWidth(newWidth);
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!data.length || width === 0) return;

    const parseDate = d3.timeParse('%Y-%m-%d');
    const formattedData = data.map((d) => ({
      date: parseDate(d.date_of_analysis)!,
      count: d.total_neo_count,
    }));

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 20, bottom: 30, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleTime()
      .domain(d3.extent(formattedData, (d) => d.date) as [Date, Date])
      .range([0, innerWidth]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(formattedData, (d) => d.count)!])
      .nice()
      .range([innerHeight, 0]);

    const line = d3
      .line<{ date: Date; count: number }>()
      .x((d) => x(d.date))
      .y((d) => y(d.count))
      .curve(d3.curveMonotoneX);

    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(x).ticks(5).tickSizeOuter(0));

    g.append('g').call(d3.axisLeft(y));

    g.append('path')
      .datum(formattedData)
      .attr('fill', 'none')
      .attr('stroke', '#3b82f6')
      .attr('stroke-width', 2)
      .attr('d', line);

    g.selectAll('.dot')
      .data(formattedData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', (d) => x(d.date))
      .attr('cy', (d) => y(d.count))
      .attr('r', 3)
      .attr('fill', '#1d4ed8');
  }, [data, width, height]);

  return (
    <div ref={wrapperRef} className="w-full">
      <svg ref={svgRef} width={width} height={height} />
    </div>
  );
};

export default NeoCountLineChart;
