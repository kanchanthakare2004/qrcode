document.getElementById('qrForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  const upiId = document.getElementById('upiId').value;

  if (!upiId) {
    alert('Please enter a valid UPI ID.');
    return;
  }

  try {
    const response = await fetch('/generate-qr', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ upiId }),
    });

    const data = await response.json();

    if (data.success) {
      const qrCodesDiv = document.getElementById('qrCodes');
      qrCodesDiv.innerHTML = `
        <h3>PhonePe QR Code</h3>
        <img id="phonepeQR" src="${data.phonepe}" alt="PhonePe QR Code">
        <button onclick="downloadQR('phonepeQR', 'PhonePe_QR.png')">Download PhonePe QR</button>

        <h3>Paytm QR Code</h3>
        <img id="paytmQR" src="${data.paytm}" alt="Paytm QR Code">
        <button onclick="downloadQR('paytmQR', 'Paytm_QR.png')">Download Paytm QR</button>

        <h3>Google Pay QR Code</h3>
        <img id="googlepayQR" src="${data.googlepay}" alt="Google Pay QR Code">
        <button onclick="downloadQR('googlepayQR', 'GooglePay_QR.png')">Download Google Pay QR</button>

        <button onclick="clearQR()">Clear QR Codes</button>
      `;
    } else {
      alert('Error generating QR codes. Please try again.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Something went wrong. Please try again.');
  }
});


function downloadQR(imgId, filename) {
  const qrImage = document.getElementById(imgId);
  const link = document.createElement('a');
  link.href = qrImage.src;
  link.download = filename;
  link.click();
}


function clearQR() {
  const qrCodesDiv = document.getElementById('qrCodes');
  qrCodesDiv.innerHTML = '';
}
