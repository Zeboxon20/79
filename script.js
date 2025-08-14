 const input = document.getElementById('qrInput');
    const colorPicker = document.getElementById('colorPicker');
    const qrcodeContainer = document.getElementById('qrcode');

    let qr;

    function generateQRCode(text, color) {
      qrcodeContainer.innerHTML = "";
      qr = new QRCode(qrcodeContainer, {
        text: text,
        width: 200,
        height: 200,
        colorDark: color,
        colorLight: "#000000ff", 
        correctLevel: QRCode.CorrectLevel.H
      });
    }

    input.addEventListener("input", () => {
      if (input.value.trim() !== "") {
        generateQRCode(input.value, colorPicker.value);
      } else {
        qrcodeContainer.innerHTML = "";
      }
    });

    colorPicker.addEventListener("input", () => {
      if (input.value.trim() !== "") {
        generateQRCode(input.value, colorPicker.value);
      }
    });