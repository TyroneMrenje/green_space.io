
CREATE TABLE counties (
  osm_id BIGINT PRIMARY KEY,
  name_of TEXT NOT NULL,
  type_of TEXT NOT NULL,
  north DOUBLE PRECISION,
  south DOUBLE PRECISION,
  east DOUBLE PRECISION,
  west DOUBLE PRECISION,
  geom GEOMETRY(POLYGON, 4326)
);

UPDATE counties
SET geom = ST_MakeEnvelope(west, south, east, north, 4326);

