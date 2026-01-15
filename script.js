const CLOUD_NAME = 'ds4w87svv'; 
const UPLOAD_PRESET = 'my_code_preset'; 
// ... កូដផ្សេងទៀតដែលខ្ញុំបានឱ្យពីមុន ...
const fileInput = document.getElementById('fileInput');
const dropZone = document.getElementById('dropZone');
const loader = document.getElementById('loading');
const resultArea = document.getElementById('resultArea');
const preview = document.getElementById('preview');
const linkText = document.getElementById('linkText');
const copyBtn = document.getElementById('copyBtn');
const copySuccess = document.getElementById('copySuccess');

// ចុចដើម្បីបើកជ្រើសរើសរូប
dropZone.onclick = () => fileInput.click();

// Drag and Drop (ស្រេចចិត្ត)
dropZone.ondragover = (e) => { e.preventDefault(); dropZone.style.borderColor = "#0084ff"; };
dropZone.ondragleave = () => { dropZone.style.borderColor = "rgba(255, 255, 255, 0.1)"; };
dropZone.ondrop = (e) => { e.preventDefault(); uploadImage(e.dataTransfer.files[0]); };

fileInput.onchange = (e) => { if(e.target.files[0]) uploadImage(e.target.files[0]); };

async function uploadImage(file) {
    loader.style.display = 'block';
    resultArea.style.display = 'none';
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);

    try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
            method: 'POST',
            body: formData
        });
        const data = await res.json();

        if (data.secure_url) {
            loader.style.display = 'none';
            resultArea.style.display = 'block';
            linkText.innerText = data.secure_url;
            preview.src = data.secure_url;

            // មុខងារ Copy
            copyBtn.onclick = () => {
                navigator.clipboard.writeText(data.secure_url);
                copySuccess.style.display = 'block';
                setTimeout(() => copySuccess.style.display = 'none', 3000);
            };
        }
    } catch (err) {
        alert("ការ Upload មានបញ្ហា!");
        loader.style.display = 'none';
    }
}