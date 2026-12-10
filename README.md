# nepal-lst-analysis


**Author:** Charan Bhattarai  
**Citation:** Bhattarai, C. (2026)  
**Platform:** Google Earth Engine (GEE)  
**Dataset:** MODIS Terra MOD11A1 Version 6.1  
**Spatial Resolution:** 1 km  
**Study Period:** January–December 2024

---

## 1. Overview

This project uses Google Earth Engine to assess the spatial
and temporal characteristics of daytime Land Surface Temperature
(LST) across Nepal during 2024.

The analysis uses daily MODIS Terra MOD11A1 Version 6.1
satellite observations.

The workflow generates:

- Daily LST temporal analysis for Nepal.
- Annual mean daytime LST map.
- Google Drive export of annual mean LST.
- Spatial visualization of temperature patterns.

## 2. Study Area

The study area covers the entire country of Nepal.

The Nepal administrative boundary is loaded from a
Google Earth Engine FeatureCollection asset.

**Note:** Users must provide their own Nepal boundary
asset or upload an appropriate boundary dataset.

## 3. Data Sources

| Dataset | Source | Resolution |
|---|---|---|
| MODIS MOD11A1 V6.1 | NASA/USGS | 1 km |
| Nepal boundary | GEE user asset | Vector |

Dataset:

https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD11A1

## 4. Methodology

### Step 1: Study Area Definition

The Nepal boundary is imported into Google Earth Engine
and used as the Area of Interest (AOI).

### Step 2: MODIS Data Acquisition

Daily MODIS daytime LST observations are collected
for January 1 to December 31, 2024.

### Step 3: Temperature Conversion

MODIS LST is converted from Kelvin to Celsius:

LST (°C) = (LST × 0.02) − 273.15

### Step 4: Temporal Analysis

A daily regional mean LST time series is generated
using the spatial mean reducer.

### Step 5: Annual Mean LST

The mean of the daily LST image collection is
calculated to produce an annual mean LST image.

### Step 6: Export

The annual mean LST raster is exported to Google Drive
at 1 km nominal scale.

## 5. Repository Structure

```text
Nepal_MODIS_LST_2024/
│
├── Nepal_MODIS_LST_2024.js
├── README.md
├── CITATION.cff
├── LICENSE
└── outputs/
```

## 6. How to Run the Code

1. Open Google Earth Engine Code Editor:
   https://code.earthengine.google.com/

2. Copy the JavaScript file from this repository.

3. Import your Nepal boundary as an Earth Engine asset.

4. Update the boundary asset path if necessary.

5. Run the script.

6. View the temporal chart and mean LST map.

7. Start the export task from the Tasks panel.

## 7. Outputs

The workflow produces:

- Daily LST temporal chart.
- Annual mean daytime LST map.
- GeoTIFF export through Google Drive.

## 8. Limitations

- MODIS LST is a satellite-derived land surface
  temperature, not near-surface air temperature.
- The nominal spatial resolution is 1 km.
- Cloud and retrieval quality can affect observations.
- This basic workflow does not yet apply explicit
  MODIS quality-control masking.
- Annual means may be affected by missing observations.

## 9. Citation

If you use this code, please cite:

Bhattarai, C. (2026). Nepal MODIS Land Surface
Temperature Analysis (2024). GitHub repository.

## 10. Author

**Charan Bhattarai**

Research interests:
- Remote Sensing
- Google Earth Engine
- Climate Change
- Environmental Analysis
- Geospatial Science

---

*Developed using Google Earth Engine and publicly
available MODIS satellite data.*

