const cl= console.log;

const box = document.getElementById('box')
const btnInfo = document.getElementById('btnInfo')
const btnHide = document.getElementById('btnHide')
const btnShow = document.getElementById('btnShow')
const btnToggle = document.getElementById('btnToggle')
const customBtn = document.getElementById('customBtn')

box.style.width = '300px';
box.style.height = '300px';
box.style.backgroundColor = 'purple';

let onHideHandler = () => {
    // box.style.display = 'none'
    box.classList.add('d-none');
}

let onShowHandler = () => {
    box.classList.remove('d-none');
}

let onToggleHandler = () => {
    box.classList.toggle('d-none');
}

// let onCustomHandler = () => {
//     let result = box.className;
//     if(result.includes('d-none')){
//         box.classlist.remove('d-none');
//         customBtn.innerText = 'Show'
//     }else{
//         box.classlist.add('d-none');
//         customBtn.innerText = 'Hide'
//     }
// }
    
let flag = true;
function onCustomHandler(){
    if(flag){
        this.innerText = 'show';
        box.style.display = 'none';
        flag = false; 
    }else{
        this.innerText = 'Hide';
        box.style.display = 'block';
        flag = true;
    }
}
btnHide.addEventListener('click',onHideHandler)
btnShow.addEventListener('click',onShowHandler)
btnToggle.addEventListener('click',onToggleHandler)
customBtn.addEventListener('click',onCustomHandler)











//documentObj.addEventListener('EventName', callBackFunction)

//btnInfo.addEventListener('click',function() {
  //box.classlist.add('d-none');
//});

//btnInfo.addEventListener('click',function() {
  //box.classlist.remove('d-none');
//});

//btnInfo.addEventListener('click',function() {
    //box.classlist.toggle('d-none');
//});

// let flag = true;
// let hideShow = () => {
//     if(flag === true){
//         box.style.display = 'none';
//         flag = false;
//     }else{
//         box.style.display = 'block';
//         flag = true;
//     }
// }

// const hideShow = () => {
//     let getClass = box.className;
//     if(getClass.includes('d-none')){
//         box.classList.remove('d-none');
//     }else{
//         box.classList.add('d-none');
//     }
// }


// btnInfo.addEventListener('click', hideShow);

































