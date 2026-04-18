function openDetails(name, sub, desc, img) {
    document.getElementById('modalTitle').innerText = name;
    document.getElementById('modalSub').innerText = sub;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('modalImg').src = img;
    document.getElementById('proModal').style.display = 'block';
}

function closeProModal() {
    document.getElementById('proModal').style.display = 'none';
}