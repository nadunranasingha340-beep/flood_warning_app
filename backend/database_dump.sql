-- Daduru Oya Flood Prediction System - Telemetry Data Dump
-- Dates: 01/11/2025 to 14/11/2025 (14 days × 4 stations = 56 records)
-- Station IDs: 1=CHILAW, 2=KURUNEGALA, 3=NIKAWERATIYA, 4=WARIYAPOLA
-- Applied to: station_telemetry table

-- Clear existing telemetry data for this date range (idempotent)
DELETE FROM station_telemetry WHERE date BETWEEN '2025-11-01' AND '2025-11-14';

-- 01/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-01', 117.8, 3.03, 0.481634),
(2, '2025-11-01', 0, 2.34, 0.384849),
(3, '2025-11-01', 0, 3.69, 0.414099),
(4, '2025-11-01', 0, 5.13, 0.389183);

-- 02/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-02', 21.4, 2.59, 0.487643),
(2, '2025-11-02', 0, 2.33, 0.365855),
(3, '2025-11-02', 0, 3.69, 0.361397),
(4, '2025-11-02', 0, 5.11, 0.396039);

-- 03/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-03', 21.4, 2.17, 0.473615),
(2, '2025-11-03', 0, 2.33, 0.369925),
(3, '2025-11-03', 0, 3.69, 0.361387),
(4, '2025-11-03', 0, 5.11, 0.375977);

-- 04/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-04', 0, 1.82, 0.470118),
(2, '2025-11-04', 0, 2.33, 0.373996),
(3, '2025-11-04', 0, 3.69, 0.361377),
(4, '2025-11-04', 0, 5.11, 0.355914);

-- 05/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-05', 118.3, 3.09, 0.484239),
(2, '2025-11-05', 13.9, 2.64, 0.394698),
(3, '2025-11-05', 0, 3.68, 0.394698),
(4, '2025-11-05', 0, 5.5, 0.41698);

-- 06/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-06', 9.6, 2.44, 0.493321),
(2, '2025-11-06', 31.3, 2.62, 0.520774),
(3, '2025-11-06', 4.3, 3.73, 0.428019),
(4, '2025-11-06', 6.8, 5.1, 0.478046);

-- 07/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-07', 0, 2.17, 0.48571),
(2, '2025-11-07', 37.4, 2.52, 0.503321),
(3, '2025-11-07', 37.4, 4.12, 0.405225),
(4, '2025-11-07', 2.2, 5.39, 0.428152);

-- 08/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-08', 0, 1.76, 0.478469),
(2, '2025-11-08', 13.9, 2.55, 0.465758),
(3, '2025-11-08', 0, 3.94, 0.422085),
(4, '2025-11-08', 0, 5.46, 0.441293);

-- 09/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-09', 0, 1.73, 0.446696),
(2, '2025-11-09', 0, 2.43, 0.428195),
(3, '2025-11-09', 0, 3.83, 0.438945),
(4, '2025-11-09', 0, 5.42, 0.454434);

-- 10/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-10', 0, 1.73, 0.448079),
(2, '2025-11-10', 0, 2.42, 0.4584),
(3, '2025-11-10', 0, 3.75, 0.367123),
(4, '2025-11-10', 0, 5.5, 0.384279);

-- 11/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-11', 3.6, 2.76, 0.470651),
(2, '2025-11-11', 4.2, 2.41, 0.436346),
(3, '2025-11-11', 0, 3.74, 0.38503),
(4, '2025-11-11', 7.7, 5.44, 0.413903);

-- 12/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-12', 28.3, 2.12, 0.489805),
(2, '2025-11-12', 10.2, 2.46, 0.414292),
(3, '2025-11-12', 2.2, 3.74, 0.402937),
(4, '2025-11-12', 6, 5.32, 0.443528);

-- 13/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-13', 0, 1.98, 0.473018),
(2, '2025-11-13', 0, 2.41, 0.394712),
(3, '2025-11-13', 0, 3.33, 0.408708),
(4, '2025-11-13', 3.33, 5.32, 0.421401);

-- 14/11/2025
INSERT INTO station_telemetry (station_id, date, rainfall_mm, water_level_m, soil_moisture) VALUES
(1, '2025-11-14', 3.02, 2.03, 0.488227),
(2, '2025-11-14', 2.39, 2.39, 0.375133),
(3, '2025-11-14', 0, 3.73, 0.414479),
(4, '2025-11-14', 5.34, 5.34, 0.399274);
