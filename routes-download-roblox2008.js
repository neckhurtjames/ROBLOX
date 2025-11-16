// optional route: serve uploads/ROBLOX-2008.zip as a forced download
const path = require('path');
const fs = require('fs');

module.exports = function(app) {
  app.get('/download/roblox2008', (req, res) => {
    const file = path.join(__dirname, 'uploads', 'ROBLOX-2008.zip');
    if (!fs.existsSync(file)) return res.status(404).send('Not found');
    // second parameter forces the save-as filename
    res.download(file, 'ROBLOX-2008.zip');
  });
};
