// Simple in-memory toggle to simulate AutonomousDevBridge availability.
let devBridgeUp = true;

function isDevBridgeUp() {
  return devBridgeUp;
}

function disableDevBridge(ms = 0) {
  devBridgeUp = false;
  if (ms > 0) {
    setTimeout(() => {
      devBridgeUp = true;
    }, ms);
  }
}

function enableDevBridge() {
  devBridgeUp = true;
}

module.exports = {
  isDevBridgeUp,
  disableDevBridge,
  enableDevBridge
};
