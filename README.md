🗺️ CheckZone – Location Zone Detection API

CheckZone is a lightweight Node.js + Express API that detects whether a given latitude/longitude point lies inside any polygon defined in a GeoJSON file.
It uses Turf.js for geospatial calculations and supports returning additional metadata from polygon properties.

🚀 Features

Detect whether a point (lat, lng) falls inside a polygon.

Supports any valid GeoJSON with a FeatureCollection.

Returns zone name and additional properties (Service name, Start/End time, Clone ID, etc.).

Fast and CORS-enabled API.

Easy to deploy with Docker.

📁 Project Structure
CHECKZONE/
│── node_modules/
│── Dockerfile
│── package.json
│── package-lock.json
│── requirement.txt
│── server1.js
└── zone.geojson

📦 Installation
1️⃣ Clone the repository
git clone https://github.com/yourusername/checkzone.git
cd checkzone

2️⃣ Install dependencies
npm install

3️⃣ Add or update your zone.geojson

Ensure your polygon features include:

"properties": {
  "Name": "Zone A",
  "Service": "Bus",
  "START": 9,
  "END": 18,
  "LINEABBR": 23
}

▶️ Running the Server

Start the server:

node server1.js


Server runs at:

http://localhost:3000

🌐 API Usage
GET /getzone

Check whether a point is inside a zone.

Request:
GET /getzone?lat=12.345&lng=77.123

Response (if inside a zone):
{
  "lat": 12.345,
  "lng": 77.123,
  "inside": true,
  "zone": "Zone A",
  "additionalData": {
    "aZoneName": "Zone A",
    "aServiceName": "Bus",
    "aStartTime": 9,
    "aEndTime": 18,
    "aCloneID": 23
  }
}

Response (if outside):
{
  "lat": 12.345,
  "lng": 77.123,
  "inside": false,
  "zone": null
}

🐳 Docker Support

Build the image:

docker build -t checkzone .


Run the container:

docker run -p 3000:3000 checkzone

🧪 Testing Example

Use curl:

curl "http://localhost:3000/getzone?lat=28.6139&lng=77.2090"


Or test from browser / Postman.

🛠️ Technologies Used

Node.js

Express.js

Turf.js

GeoJSON

Docker

📘 Notes

Ensure your GeoJSON polygons are valid (no self-intersections).

GeoJSON coordinates must be [longitude, latitude].

🤝 Contributing

Pull requests are welcome!
For major changes, open an issue to discuss what you’d like to improve.

📄 License

MIT License.
