//VARIABLE DECLARATION
const uploadInput = document.querySelector('#fup-upload'),
        uploadImg = document.querySelector('.fup-image img'),
        customBtn = document.querySelector('#fup-custom-btn'),
        cancelBtn = document.querySelector('#fup-cancel'),
        fileName = document.querySelector('#fup-file-name');

//custom button event
customBtn.addEventListener('click', ()=>{
    uploadInput.click();
});
//preview the image
//showing file name
uploadInput.addEventListener('change', e =>{
    if(e.target.files.length > 0) {
        const url = URL.createObjectURL(e.target.files[0]); //geting the url of the photo
        uploadImg.src = url;    //setting the file src
        uploadImg.classList.add('image-show'); //display the Image
        let fileTmpName = e.target.files[0].name; //geting the file name
        fileName.innerHTML = fileTmpName;   //showing the name of the file
        cancelBtn.classList.add('cancel__button-show'); //display the cancel button
    }
});
//Cancel Button
cancelBtn.addEventListener('click', ()=>{
    uploadImg.src = ""; //remove the photo
    fileName.innerHTML = "Photo Was Removed";   //remove the filename
    uploadImg.classList.remove('image-show'); //Hide the Image Again
    cancelBtn.classList.remove('cancel__button-show'); //Hide the cancel button Again
});