---
title: "NISAR Explained: How the NASA-ISRO Radar Satellite Maps a Changing Earth"
description: "What the NISAR satellite is, how its L-band and S-band radars work through clouds and darkness, what it tracks in India and worldwide, and how anyone can access its open data."
slug: nisar-satellite-explained
hub: learn
category: science-space
subcategory: space-missions
tags: [nisar, isro, nasa, radar, sar, earth-observation, remote-sensing, gslv]
type: supporting
tldr: "NISAR is a joint Earth-observing satellite of NASA and ISRO, launched on ISRO's GSLV-F16 on 30 July 2025 from Sriharikota. Flying at 747 km, it carries NASA's L-band radar and ISRO's S-band radar behind a 12-metre mesh reflector and maps almost all land and ice on Earth twice every 12 days, through clouds and at night, with open data."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.isro.gov.in/Mission_GSLVF16_NISAR.html
  - https://www.isro.gov.in/Mission_GSLVF16_NISAR_Home.html
  - https://science.nasa.gov/mission/nisar/mission-overview/
  - https://www.nasa.gov/news-release/nasa-isro-satellite-lifts-off-to-track-earths-changing-surfaces/
  - https://science.nasa.gov/blogs/nisar/2025/07/30/nasa-isros-nisar-mission-by-the-numbers/
  - https://bhoonidhi.nrsc.gov.in/NISAR/
  - https://www.earthdata.nasa.gov/data/instruments/l-sar
---

> [!NOTE]
> **Last checked 11 December 2026**
>
> Mission facts come from ISRO and NASA mission pages. For current data-product releases and instrument status, check NASA Earthdata and ISRO's Bhoonidhi portal. Written by Chirag Singhal.

## In short

- **NISAR** stands for NASA-ISRO Synthetic Aperture Radar. It is the first major joint Earth-science satellite built by NASA and ISRO.
- It launched on **30 July 2025** at 17:40 IST on ISRO's **GSLV-F16** from Sriharikota.
- It orbits at **747 km** in a sun-synchronous polar orbit and scans nearly all of Earth's land and ice twice every **12 days** over a planned **5-year** mission life.
- It carries two radars: **L-band** from NASA and **S-band** from ISRO, sharing a **12-metre** deployable mesh antenna.
- Unlike camera satellites, radar works through monsoon clouds, smoke and darkness, and measures tiny ground movements down to millimetres.
- Its science data are open and free to download from NASA Earthdata and ISRO's Bhoonidhi portal.

For the wider context of India's space programme, read the pillar guide on [ISRO missions explained](isro-missions-explained.md).

## Why radar instead of a normal camera

Most Earth observation satellites act like giant cameras. They capture sunlight reflected off land and water. That works well on clear days, and optical images are easy for human eyes to read.

Optical satellites have two limits that matter a lot in India:

1. **Clouds block them.** During the four months of the southwest monsoon, large parts of India sit under thick cloud cover. That is the exact season when floods, landslides and crop growth happen.
2. **Darkness blocks them.** An optical satellite cannot see the ground at night.

A radar satellite solves both problems. It does not wait for sunlight. It sends out its own microwave pulses toward Earth and listens to the echoes that bounce back. Microwaves pass straight through clouds, rain haze, smoke and darkness.

NISAR uses a method called **Synthetic Aperture Radar (SAR)**. A single radar dish in space would need to be kilometres wide to produce sharp images. SAR tricks physics by using the forward motion of the satellite. As NISAR moves along its orbit at about 7.5 km per second, it sends thousands of pulses and combines the echoes in software. The result acts like a much larger antenna and gives fine detail across a wide swath of ground.

## What L-band and S-band mean

NISAR is the first space mission to carry two radar frequencies on the same spacecraft: L-band and S-band. Each frequency interacts differently with leaves, branches, soil and ice.

| Band | Built by | Wavelength (approx.) | What it penetrates best | Main uses |
| --- | --- | --- | --- | --- |
| L-band | NASA (JPL) | About 24 cm | Dense forest canopies, dry soil, ice | Forest biomass, earthquakes, volcanoes, glaciers, groundwater subsidence |
| S-band | ISRO (SAC) | About 9 to 10 cm | Lighter vegetation, crop canopies, surface soil | Agriculture, crop type and moisture, wetlands, coastal zones, sea ice |

Think of wavelength as the size of the objects a wave notices. A 24 cm L-band wave passes right through small leaves and twigs and bounces off tree trunks and the ground below. That lets scientists measure how much wood is in a forest and whether the soil beneath it moved during an earthquake.

A shorter S-band wave of about 9 to 10 cm bounces off smaller structures, such as rice stalks, wheat heads and wet topsoil. That makes S-band especially useful for Indian agriculture, where fields are small and change week by week through the kharif and rabi seasons.

Putting both radars on one spacecraft means both views are taken at the same time, over the same patch of ground, from the same angle.

## How the work was split between NASA and ISRO

NISAR is a true hardware partnership, not a passenger ride.

```mermaid
flowchart LR
    subgraph NASA[NASA contributions]
        A[L-band SAR radar]
        B[12-metre mesh reflector and boom]
        C[High-rate communication subsystem]
        D[GPS receivers and solid-state recorder]
    end
    subgraph ISRO[ISRO contributions]
        E[S-band SAR radar]
        F[Spacecraft bus I-3K]
        G[GSLV-F16 rocket and Sriharikota launch]
        H[Spacecraft operations and ground support]
    end
    NASA --> I[NISAR spacecraft in 747 km orbit]
    ISRO --> I
    I --> J[Open science data via Earthdata and Bhoonidhi]
```

This split played to each agency's strengths. ISRO provided the spacecraft bus, the S-band radar, the GSLV-F16 launch vehicle and mission operations. NASA's Jet Propulsion Laboratory provided the L-band radar, the giant unfurlable reflector, the boom and the high-speed data system. Both agencies share the science archive.

### The 12-metre reflector

The most striking part of NISAR is its 12-metre wide gold-plated mesh reflector, roughly the size of a city bus. It had to fold tightly inside the GSLV-F16 fairing for launch, then unfold in orbit at the end of a long boom. Both radars bounce their signals off this single reflector using a technique called SweepSAR, which captures a wide strip of ground (over 240 km wide) without sacrificing resolution.

## Key mission numbers at a glance

| Parameter | Official figure |
| --- | --- |
| Launch date | 30 July 2025, 17:40 IST |
| Launch vehicle | GSLV-F16 from Satish Dhawan Space Centre, Sriharikota |
| Science orbit altitude | 747 km, sun-synchronous polar orbit |
| Exact repeat cycle | 12 days (scans nearly all land and ice twice every 12 days) |
| Radar frequencies | Dual-frequency SAR: L-band (NASA) and S-band (ISRO) |
| Antenna diameter | 12 metres (unfurlable mesh reflector) |
| Planned mission life | 5 years |

<!-- chart: {"spec":{"type":"bar","title":"How often NISAR and other major Earth missions repeat the same track (days)","xKey":"mission","yKey":"days","unit":"days","data":"table"},"$table":{"text":[0]}} -->
**How often NISAR and other major Earth missions repeat the same track (days)**

| mission | days |
| --- | ---: |
| NISAR (single spacecraft) | 12 |
| Sentinel-1A alone (ESA) | 12 |
| Landsat 9 alone (NASA/USGS) | 16 |
| ALOS-2 (JAXA L-band) | 14 |

A 12-day exact repeat cycle means NISAR flies over almost the exact same point in space every 12 days. Because it looks at the same spot on both the northbound (ascending) and southbound (descending) passes, most land areas are seen twice in every 12-day cycle.

## How interferometry measures millimetre movement

One of NISAR's most powerful tricks is **Interferometric SAR (InSAR)**. Here is how it works in plain English:

1. On Day 1, NISAR flies over a city or a fault line and records not only how bright the radar echo is, but also the **phase** of the returning wave (where in its crest-and-trough cycle the wave arrived).
2. On Day 13, NISAR returns to the exact same orbital track and records the phase again.
3. If the ground did not move, the wave phase matches. If the ground sank by 1 cm because too much groundwater was pumped, or shifted sideways by 20 cm during an earthquake, the round-trip distance changed and the phase shifts.
4. Subtracting the two images creates an interferogram: a map of tiny surface movements across hundreds of kilometres.

## What NISAR watches in India

India has high stakes in almost every area NISAR measures.

### 1. Himalayan tectonics and earthquakes

The Indian tectonic plate pushes north into Eurasia by a few centimetres every year. That slow squeeze builds stress along the Himalayan arc. NISAR's 12-day L-band passes track how stress accumulates between earthquakes and map exact ground rupture within days after one strikes.

### 2. Landslides in the Himalayas and Western Ghats

Hill slopes often begin to creep slowly weeks or months before a fatal landslide. Because L-band radar sees through mountain forests and monsoon clouds, researchers can monitor slow-moving slopes in Uttarakhand, Himachal Pradesh, Sikkim and Kerala.

### 3. Groundwater depletion and sinking cities

When aquifers are over-pumped, clay layers underground compact and the land surface slowly sinks, a process called subsidence. Parts of northern India, coastal deltas and fast-growing cities face subsidence risk. InSAR lets hydrologists measure sinking over wide regions without installing thousands of ground gauges.

### 4. Monsoon floods and agriculture

Because radar penetrates cloud cover, NISAR maps floodwater extent during the peak of the monsoon in Assam, Bihar, Odisha and river basins across the country. Calm water reflects radar waves away from the satellite, making flooded areas stand out starkly. Over farms, the S-band and L-band combination tracks sowing dates, crop height, soil moisture and harvest timing across India's smallholdings.

### 5. Glaciers and Himalayan lakes

Himalayan glaciers feed the Indus, Ganga and Brahmaputra river systems. NISAR tracks how fast glaciers flow, where ice thins, and how glacial lakes grow. Sudden drainage of a glacial lake (a GLOF) can devastate downstream valleys.

### 6. Mangroves, forests and coastal erosion

India's forests and coastal mangroves store carbon and buffer cyclones. L-band radar estimates woody biomass across the Western Ghats, northeast India and the Sundarbans, and tracks shoreline shifts along India's long coastline.

## What NISAR watches globally

NISAR is not only an India mission. Its 12-day global sweep makes it a planetary observatory.

- **Antarctica and Greenland ice sheets:** NISAR's orbit reaches close to the South Pole, giving dense measurements of how fast outlet glaciers slide into the ocean and contribute to sea-level rise.
- **Global tropical forests:** It tracks deforestation, forest degradation and regrowth in the Amazon, Congo Basin and Southeast Asia.
- **Volcanoes:** Before an eruption, magma rising underground often inflates a volcano's flanks by a few centimetres. Regular InSAR maps spot that inflation even on remote islands.
- **Permafrost thaw:** In the Arctic, thawing ground slumps and shifts, releasing carbon and damaging roads and buildings.

## India vs the world: how NISAR compares to other radar missions

| Mission | Agency | Radar band | Open data policy | Primary strength |
| --- | --- | --- | --- | --- |
| NISAR | NASA and ISRO | L-band and S-band | Fully open and free | Dual-frequency global mapping every 12 days |
| Sentinel-1 | ESA (Copernicus) | C-band | Fully open and free | Reliable European workhorse with two-satellite constellation |
| ALOS-2 / ALOS-4 | JAXA (Japan) | L-band | Partially restricted / commercial | High-resolution L-band, strong disaster response |
| RISAT / EOS-04 | ISRO | C-band | Selected products via Bhoonidhi | India-focused all-weather imaging |
| Commercial constellations (Capella, ICEYE) | Private companies | X-band | Paid | Very high resolution on-demand tasking over small sites |

NISAR stands out for two reasons. First, no previous civilian mission combined L-band and S-band on one platform. Second, its **open-data policy** puts L-band interferometry in the hands of students, state disaster agencies, universities and small startups at zero cost. Historically, high-quality L-band radar data were expensive or restricted.

## How students and researchers can use NISAR data

You do not need a university lab to inspect satellite radar data.

1. **NASA Earthdata Search:** Create a free Earthdata account and browse NISAR products hosted by the Alaska Satellite Facility (ASF DAAC).
2. **ISRO Bhoonidhi:** Register on `bhoonidhi.nrsc.gov.in` to browse and download ISRO Earth-observation datasets, including Indian NISAR products.
3. **Free tools to open SAR data:** QGIS (free desktop GIS) and ESA's SNAP toolbox open standard GeoTIFF and HDF5 radar files on an ordinary laptop. Python libraries such as `rasterio` and `xarray` let you script analysis.
4. **Watch the file size:** Raw and processed SAR scenes are large, often hundreds of megabytes to gigabytes per frame. Start with a single district or a cloud-hosted subset rather than downloading an entire state.

[Make flashcards of SAR and remote-sensing terms](https://oriz.in/learning/flashcards/)<!-- tool: learning flashcards label desc -->: Study with spaced-repetition flashcards in your browser.

## Common questions

### Can NISAR see inside buildings or underground?

No. L-band radar can penetrate a few centimetres into very dry sand or snow, and it passes through tree leaves to hit trunks and ground. It cannot see inside buildings, basements or deep underground aquifers. It measures groundwater loss indirectly by seeing the land surface sink above a drained aquifer.

### Is radar from space harmful to people?

No. The microwave energy that reaches the ground from 747 km up is tiny — far weaker than a mobile phone or Wi-Fi router.

### Why did NISAR take more than a decade to build?

The agreement was signed in 2014, and launch took place in July 2025. Building two state-of-the-art radars across two continents, integrating them at two separate centres, and fixing a thermal issue on the 12-metre reflector (which had to be shipped back to California for a reflective coating before final assembly in India) added years. Careful testing paid off at launch.

### Does NISAR replace optical satellites like Cartosat or Landsat?

No. Optical and radar satellites complement each other. Optical images show colour, plant health in visible and infrared light, and crisp human-readable detail. Radar shows structure, moisture, water boundaries and millimetre ground motion regardless of clouds. Most serious environmental studies combine both.

## Read next

- [ISRO missions explained: from Aryabhata to Gaganyaan](isro-missions-explained.md)
- [How to read an IMD monsoon forecast](../earth-and-weather/how-to-read-imd-monsoon-forecast.md)
- [Eclipses visible from India, 2027 to 2029](../astronomy-and-skywatching/eclipses-visible-from-india-2027-2029.md)
