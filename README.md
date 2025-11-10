<!-- 1. Summarised NEO Data:
   • NEO Reference ID neo_reference_id
   • Name name
   • Estimated Diameter Min (Meters) estimated_diameter.meters.estimated_diameter_min
   • Estimated Diameter Max (Meters) estimated_diameter.meters.estimated_diameter_max
   • Is Hazardous is_potentially_hazardous_asteroid
   • Absolute Magnitude absolute_magnitude_h
   • Miss Distance (metres) close_approach_data[].miss_distance.kilometers multiplied by 1000
   • Relative velocity (metres per second) close_approach_data[].relative_velocity.kilometers_per_hour devide by 3.6

2. Analysis Data
   • Date of Analysis
   • Total NEO Count
   • Average Estimated Diameter Min (Meters)
   • Average Estimated Diameter Max (Meters)
   • Max Velocity (Meters per second)
   • Smallest Miss Distance (Meters) -->

# Generate Swagger Documentation

php artisan l5-swagger:generate
