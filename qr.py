from flask import Flask, request, jsonify, render_template
import qrcode
import io
import base64

app = Flask(__name__, 
            static_folder='static',
            template_folder='templates')

@app.route('/')
def home():
   
    return render_template('qrh.html')

@app.route('/generate-qr', methods=['POST'])
def generate_qr():
    data = request.json
    upi_id = data.get('upiId')

    if not upi_id:
        return jsonify({'success': False, 'error': 'UPI ID is required'})

    qr_codes = {}
    payment_apps = ['PhonePe', 'Paytm', 'Google Pay']

    for app_name in payment_apps:
        url = f'upi://pay?pa={upi_id}&pn={app_name}&mc=1234'
        qr_img = qrcode.make(url)
        buffer = io.BytesIO()
        qr_img.save(buffer, format='PNG')
        buffer.seek(0)
        qr_codes[app_name.lower().replace(' ', '')] = f"data:image/png;base64,{base64.b64encode(buffer.getvalue()).decode()}"

    return jsonify({'success': True, **qr_codes})

if __name__ == '__main__':
    app.run(debug=True)
