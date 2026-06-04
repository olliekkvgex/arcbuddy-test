const path = require('path')

module.exports = {
  reactStrictMode: true,
  allowedDevOrigins: ['192.168.1.151', 'ashy-wrongdoer-unquote.ngrok-free.dev'],
  turbopack: {
    root: path.join(__dirname),
  },
}
