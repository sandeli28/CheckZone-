const express = require("express");
const turf = require("@turf/turf");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Load your GeoJSON file (ensure it exists and has features with properties.Name)
const zones = JSON.parse(fs.readFileSync("./zone.geojson", "utf8"));

app.get("/getzone", (req, res) => {
    const { lat, lng } = req.query;
    
    if (!lat || !lng) {
        return res.status(400).json({ error: "lat & lng required" });
    }
    
    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);
    
    if (isNaN(latNum) || isNaN(lngNum)) {
        return res.status(400).json({ error: "lat & lng must be valid numbers" });
    }
    
    const point = turf.point([lngNum, latNum]);  // GeoJSON: [lng, lat]
    let zoneName = null;
    let additionalData = null;  // To hold extra properties if inside a zone
    
    for (let feature of zones.features) {
        if (turf.booleanPointInPolygon(point, feature)) {
            zoneName = feature.properties.Name;
            
            // Extract additional properties with fallbacks (only when inside)
            additionalData = {
                aZoneName: feature.properties.Name || feature.properties.PATTERNID || "", 
                aServiceName: feature.properties.Service || feature.properties.ServiceDay || "",
                aStartTime: feature.properties.START !== undefined ? feature.properties.START : 0,
                aEndTime: feature.properties.END !== undefined ? feature.properties.END : 0,
                aCloneID: feature.properties.LINEABBR !== undefined ? feature.properties.LINEABBR : 0,

            };
            
            break;  // Stop at the first matching zone
        }
    }
    
    // Build the response
    const response = {
        lat: latNum,
        lng: lngNum,
        inside: zoneName ? true : false,
        zone: zoneName
    };
    
    // Add additional data only if inside a zone
    if (additionalData) {
        response.additionalData = additionalData;
    }
    
    res.json(response);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});