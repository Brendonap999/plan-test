export type NeoAnalysis = {
  id: number;
  date_of_analysis: string;
  total_neo_count: number;
  avg_diameter_min: number;
  avg_diameter_max: number;
  max_velocity: number;
  smallest_miss_distance: number;
  created_at: string;
  updated_at: string;
  neos: NearEarthObject[];
};

export type NearEarthObject = {
  id: number;
  neo_reference_id: string;
  name: string;
  date: string;
  estimated_diameter_min_m: number;
  estimated_diameter_max_m: number;
  is_potentially_hazardous: boolean;
  absolute_magnitude_h: number;
  miss_distance_m: number;
  relative_velocity_m_s: number;
  created_at: string;
  updated_at: string;
  pivot: {
    analysis_id: number;
    neo_id: number;
  };
};
