const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  {
    // Real person responsibly putting waste in a bin / clean civic action
    url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=85",
    dest: path.join(__dirname, "..", "public", "why", "hd-dustbin.jpg")
  },
  {
    // Real India Gate & Delhi urban boulevard with traffic
    url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=85",
    dest: path.join(__dirname, "..", "public", "why", "hd-delhi-traffic.jpg")
  },
  {
    // Real young person caring and supporting an elderly person, genuine candid moment
    url: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=900&q=85",
    dest: path.join(__dirname, "..", "public", "why", "hd-elderly-help.jpg")
  },
  {
    // Real volunteers planting sapling in rich soil with green leaves, genuine community action
    url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=85",
    dest: path.join(__dirname, "..", "public", "why", "hd-tree-planting.jpg")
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
