import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

type LineChartProps<T> = {
  data: T[];
  xKey: keyof T; // field for X axis (e.g. "date_of_analysis")
  yKey: keyof T; // field for Y axis (e.g. "total_neo_count")
  height?: number;
  lineColor?: string;
};

const LineChart = <T extends Record<string, any>>({
  data,
  xKey,
  yKey,
  height = 300,
  lineColor = '#3b82f6',
}: LineChartProps<T>) => {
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

    // Prepare data
    const formattedData = data.map((d) => ({
      x: d[xKey],
      y: Number(d[yKey]),
    }));

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 20, bottom: 30, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Detect if X values are numeric or date-like (basic check)
    const firstX = formattedData[0].x;
    const isDate = firstX instanceof Date;

    // Scales
    const xScale = (isDate ? d3.scaleTime() : d3.scalePoint())
      .domain(formattedData.map((d) => d.x))
      .range([0, innerWidth]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(formattedData, (d) => d.y)!])
      .nice()
      .range([innerHeight, 0]);

    // Line
    const line = d3
      .line<{ x: any; y: number }>()
      .x((d) => (xScale as any)(d.x))
      .y((d) => yScale(d.y))
      .curve(d3.curveMonotoneX);

    // Axes
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(
        (isDate
          ? d3.axisBottom(xScale as d3.ScaleTime<number, number>)
          : d3.axisBottom(xScale as d3.ScalePoint<any>)
        ).tickSizeOuter(0)
      );

    g.append('g').call(d3.axisLeft(yScale));

    // Line path
    g.append('path')
      .datum(formattedData)
      .attr('fill', 'none')
      .attr('stroke', lineColor)
      .attr('stroke-width', 2)
      .attr('d', line);

    // Dots
    g.selectAll('.dot')
      .data(formattedData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', (d) => (xScale as any)(d.x))
      .attr('cy', (d) => yScale(d.y))
      .attr('r', 3)
      .attr('fill', lineColor);
  }, [data, width, height, xKey, yKey, lineColor]);

  return (
    <div ref={wrapperRef} className="w-full">
      <svg ref={svgRef} width={width} height={height} />
    </div>
  );
};

export default LineChart;
