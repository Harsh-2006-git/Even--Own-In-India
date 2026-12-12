const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  {
    // Fresh HD photo: Indian student reading in park
    url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=85",
    dest: path.join(__dirname, "..", "public", "why", "fresh-pillar-1.jpg")
  },
  {
    // Fresh HD photo: Indian urban road with bus, traffic and street life
    url: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=900&q=85",
    dest: path.join(__dirname, "..", "public", "why", "fresh-pillar-2.jpg")
  },
  {
    // Fresh HD photo: Youth gathering & collaborating outdoors
    url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",
    dest: path.join(__dirname, "..", "public", "why", "fresh-pillar-3.jpg")
  }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Status ${res.statusCode} for ${url}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Saved: ${dest} (${fs.statSync(dest).size} bytes)`);
        resolve();
      });
    }).on('error', reject);
  });
}

async function run() {
  for (const item of images) {
    try {
      await download(item.url, item.dest);
    } catch (err) {
      console.error(`Error downloading ${item.dest}:`, err.message);
    }
  }
}

run();
