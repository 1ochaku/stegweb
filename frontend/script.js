// adding an event listener on the encoding button
const encode_btn = document.getElementById('encode-btn');

encode_btn.addEventListener('click', () => {
    console.log('Text is being embedded in the image!!');
});

// retrieving the file 
const encode_pic = document.getElementById('encode_pic');

encode_pic.addEventListener('change', (event) => {
    const pic = event.target.files[0];

    if (pic) { 
        console.log("File received of size: ", file.size);
    }
});

