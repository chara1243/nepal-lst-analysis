
/*
===============================================================================
PROJECT: MODIS LAND SURFACE TEMPERATURE ANALYSIS OF NEPAL (2024)
AUTHOR: Charan Bhattarai
CITATION: Bhattarai, C. (2026)
PLATFORM: Google Earth Engine
DATASET: MODIS/061/MOD11A1
SPATIAL RESOLUTION: 1 km
STUDY PERIOD: 01 January 2024 – 31 December 2024
===============================================================================

DESCRIPTION:
This script analyzes daily MODIS daytime Land Surface Temperature (LST)
over Nepal for 2024.

Major outputs:
1. Nepal boundary visualization.
2. Daily LST temporal analysis.
3. Annual mean LST map.
4. Export of annual mean LST to Google Drive.

NOTE:
Users must have access to the Nepal boundary asset used below.
===============================================================================
*/

// --------------------------------------------------------
// 1. STUDY AREA: NEPAL
// --------------------------------------------------------

var AOI = ee.FeatureCollection(
  "projects/mygeepr/assets/Nepal"
);

Map.centerObject(AOI, 7);

Map.addLayer(
  AOI,
  {color: "black"},
  "Nepal Boundary"
);

// --------------------------------------------------------
// 2. MODIS LAND SURFACE TEMPERATURE DATA
// --------------------------------------------------------

var modis = ee.ImageCollection("MODIS/061/MOD11A1")
  .filterDate("2024-01-01", "2025-01-01")
  .filterBounds(AOI)
  .select("LST_Day_1km");

// --------------------------------------------------------
// 3. KELVIN TO CELSIUS CONVERSION
// --------------------------------------------------------

var modcel = modis.map(function(img) {

  return img
    .multiply(0.02)
    .subtract(273.15)
    .rename("LST_Celsius")
    .copyProperties(img, ["system:time_start"]);

});

// --------------------------------------------------------
// 4. TEMPORAL ANALYSIS: DAILY MEAN LST
// --------------------------------------------------------

var chart = ui.Chart.image.series({
  imageCollection: modcel,
  region: AOI.geometry(),
  reducer: ee.Reducer.mean(),
  scale: 1000,
  xProperty: "system:time_start"
}).setOptions({

  title: "Nepal LST Temporal Analysis (2024)",

  vAxis: {
    title: "Land Surface Temperature (°C)"
  },

  hAxis: {
    title: "Date",
    format: "MMM"
  },

  lineWidth: 2,
  pointSize: 2,
  legend: {position: "none"}

});

print("Daily LST Temporal Chart:", chart);

// --------------------------------------------------------
// 5. ANNUAL MEAN LST
// --------------------------------------------------------

var mean = modcel
  .mean()
  .clip(AOI);

// --------------------------------------------------------
// 6. VISUALIZATION PARAMETERS
// --------------------------------------------------------

var imageVisparam = {

  min: 0,
  max: 40,

  palette: [
    "blue",
    "cyan",
    "green",
    "yellow",
    "orange",
    "red"
  ]

};

Map.addLayer(
  mean,
  imageVisparam,
  "Mean LST Nepal 2024"
);

// --------------------------------------------------------
// 7. EXPORT ANNUAL MEAN LST TO GOOGLE DRIVE
// --------------------------------------------------------

Export.image.toDrive({

  image: mean,

  description: "Mean_LST_Nepal_2024",

  folder: "GEE_Exports",

  fileNamePrefix: "Mean_LST_Nepal_2024",

  region: AOI.geometry(),

  scale: 1000,

  maxPixels: 1e13

});

// --------------------------------------------------------
// 8. PRINT INFORMATION
// --------------------------------------------------------

print("Study Area:", AOI);
print("MODIS Image Collection:", modis);
print("Number of Images:", modis.size());
print("Annual Mean LST:", mean);

