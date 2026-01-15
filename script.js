document.addEventListener('DOMContentLoaded',()=>{
    function attachSlider(sliderID, imgID){
        const slider = document.getElementById(sliderID)
        const img = document.getElementById(imgID)
        slider.addEventListener('input',()=>{
            img.style.opacity = slider.value / 100
        })
    }

attachSlider("s1", "img1");
attachSlider("s2", "img2");
attachSlider("s3", "img3");
attachSlider("s4", "img4");
})