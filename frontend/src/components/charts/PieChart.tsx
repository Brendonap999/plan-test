import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

type PieChartProps<T> = {
  data: T[];
  labelKey: keyof T; // field for slice label
  valueKey: keyof T; // field for slice value
  height?: number;
  colors?: string[]; // optional custom color palette
};

const PieChart = <T extends Record<string, any>>({
  data,
  labelKey,
  valueKey,
  height = 300,
  colors,
}: PieChartProps<T>) => {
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

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const radius = Math.min(width, height) / 2;
    const colorScale = d3
      .scaleOrdinal<string>()
      .domain(data.map((d) => String(d[labelKey])))
      .range(
        colors ?? d3.schemeTableau10 // nice default palette
      );

    const pie = d3
      .pie<T>()
      .value((d) => Number(d[valueKey]))
      .sort(null);

    const arc = d3
      .arc<d3.PieArcDatum<T>>()
      .innerRadius(0)
      .outerRadius(radius - 10);

    const labelArc = d3
      .arc<d3.PieArcDatum<T>>()
      .innerRadius(radius * 0.7)
      .outerRadius(radius * 0.7);

    const g = svg
      .append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);

    const arcs = g
      .selectAll('.arc')
      .data(pie(data))
      .enter()
      .append('g')
      .attr('class', 'arc');

    // Draw slices
    arcs
      .append('path')
      .attr('d', arc)
      .attr('fill', (d) => colorScale(String(d.data[labelKey])));

    // Add labels
    arcs
      .append('text')
      .attr('transform', (d) => `translate(${labelArc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .style('font-size', '0.8rem')
      .style('fill', '#fff')
      .text((d) => String(d.data[labelKey]));
  }, [data, width, height, labelKey, valueKey, colors]);

  return (
    <div ref={wrapperRef} className="w-full flex justify-center items-center">
      <svg ref={svgRef} width={width} height={height} />
    </div>
  );
};

export default PieChart;
