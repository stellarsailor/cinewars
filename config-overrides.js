// webpack 5 no longer polyfills Node core modules. htmlparser2 pulls its WritableStream
// in through the package index, and that stream module is unused in the browser.
module.exports = function override(config) {
  config.resolve.fallback = { ...config.resolve.fallback, buffer: false, stream: false }
  return config
}
