// Import required packages
const QRCodeTerminal = require("qrcode-terminal");
const QRCodeImage = require("qrcode");
const Jimp = require("jimp");
const QrCodeReader = require("qrcode-reader");

// The text/URL you want in the QR
const url = "https://github.com/your-username";

// 1. Show QR in terminal
QRCodeTerminal.generate(url, { small: true });

// 2. Save QR as image
QRCodeImage.toFile("qr.png", url, async function (err) {
  if (err) throw err;
  console.log("✅ QR Code saved as qr.png");

  try {
    const result = await scanQRCode("qr.png");
    console.log("📷 Scanned QR Code:", result);
  } catch (scanErr) {
    console.error("❌ Error scanning QR:", scanErr);
  }
});

// Function to scan QR from image
async function scanQRCode(imagePath) {
  // Jimp.read works fine with jimp@0.16.1
  const image = await Jimp.read(imagePath);

  const qr = new QrCodeReader();

  return new Promise((resolve, reject) => {
    qr.callback = (err, value) => {
      if (err) reject(err);
      else resolve(value.result);
    };
    qr.decode(image.bitmap);
  });
}
