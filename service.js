document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // منع الصفحة من التحميل

    // إخفاء النموذج وإظهار رسالة النجاح
    this.style.display = 'none';
    document.getElementById('successMsg').style.display = 'block';

    // ملاحظة: هنا يمكنك لاحقاً ربط الكود بـ EmailJS أو API لإرسال الإيميل حقيقياً
    console.log("Form Submitted!");
});