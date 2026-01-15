const CLOUD_NAME = 'ds4w87svv'; //
const UPLOAD_PRESET = 'my_code_preset'; //

const fileInput = document.getElementById('fileInput');
const dropZone = document.getElementById('dropZone');
const placeholder = document.getElementById('uploadPlaceholder');
const previewContainer = document.getElementById('previewContainer');
const previewImg = document.getElementById('preview');
const loader = document.getElementById('loading');
const resultArea = document.getElementById('resultArea');
const linkText = document.getElementById('linkText');
const copyBtn = document.getElementById('copyBtn');

dropZone.onclick = () => fileInput.click();

fileInput.onchange = (e) => {
    if (e.target.files[0]) uploadImage(e.target.files[0]);
};

async function uploadImage(file) {
    placeholder.style.display = 'none';
    previewContainer.style.display = 'none';
    loader.style.display = 'block';
    resultArea.style.display = 'none';

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);

    try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
            method: 'POST', body: formData
        });
        const data = await res.json();

        loader.style.display = 'none';
        if (data.secure_url) {
            previewImg.src = data.secure_url;
            previewContainer.style.display = 'block';
            linkText.value = data.secure_url;
            resultArea.style.display = 'block';
        }
    } catch (err) {
        loader.style.display = 'none';
        placeholder.style.display = 'block';
        alert('Upload Failed!');
    }
}

copyBtn.onclick = () => {
    linkText.select();
    navigator.clipboard.writeText(linkText.value);
    document.getElementById('copySuccess').style.display = 'block';
    setTimeout(() => { document.getElementById('copySuccess').style.display = 'none'; }, 2000);
};