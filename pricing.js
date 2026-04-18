// الانتقال لخطوة التسجيل
function nextStep(planName) {
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'block';
    document.getElementById('plan-info').innerText = "Selected: " + planName;
}

// العودة لاختيار الخطة
function prevStep() {
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step1').style.display = 'block';
}

// إرسال الفورم والنجاح
document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'block';
});