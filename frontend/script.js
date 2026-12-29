// adding an event listener on the encoding and decoding buttons
const encode_btn = document.getElementById('encode-btn');
const decode_btn = document.getElementById('decode-btn');

encode_btn.addEventListener('click', () => {
    
    // retrieving the file 
    const encode_pic = document.getElementById('encode-pic').files[0];
    
    if (!encode_pic) { 
        // throw error
        console.log("Invalid image!");
        return;
    }

    // retrieving the message
    const msg = document.getElementById('msg').value;

    if (msg.trim().length == 0) {
        // throw error
        console.log("Enter a message first :)");
        return;
    }
    
    console.log(encode_pic.size);
    console.log(msg);
    
    console.log('Text is being sent for embedding in the image!!');

    const formData = new FormData();
    formData.append('image', encode_pic);
    formData.append('message', msg);

    fetch('http://127.0.0.1:8080/encode', {
        method: 'POST',
        body: formData
    }).then(response => response.blob())
    .then(imageBlob => {
        const url = URL.createObjectURL(imageBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'encoded.png';
        a.click();
        URL.revokeObjectURL(url);
    }).catch(error =>{
        console.log(error);
    });
});


decode_btn.addEventListener('click', () => {
    // retrieving the file
    const decode_pic = document.getElementById('decode_pic').files[0];

    if(!decode_pic) {
        // throw error
        console.log("Invalid image!");
        return;
    }

    const formData = new FormData();
    formData.append('image', decode_pic);

    fetch('https://127.0.0.1:8080/decode', {
        method: 'POST',
        body: formData
    }).then(response => response.json())
    .then(data => {
        const decoded_msg = data.message;
        const resultDiv = document.getElementById('decode-result');
        resultDiv.textContent = `Decoded message: ${decoded_msg}`;
    }).catch(error => {
        console.log(error);
    });
});
