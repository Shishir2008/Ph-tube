
const showLoder =()=>{
    document.getElementById('loder').classList.remove('hidden')
    document.getElementById('section-contener').classList.add('hidden')
}
const hiddeLoder =()=>{
    document.getElementById('loder').classList.add('hidden')
    document.getElementById('section-contener').classList.remove('hidden')
}

function removeClassList(){
    const activeClass = document.getElementsByClassName('active');
    for(const btn of activeClass ){
        btn.classList.remove('active')
    }
}
function categuri() {
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
        .then((res) => res.json())
        .then((data) => displayCateguris(data.categories))
}

function loadVideus(searchText = "") {
    showLoder()
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
        .then(respins => respins.json())
        .then(data =>{
            removeClassList()
            document.getElementById('btn-all').classList.add('active')
             displayVideos(data.videos)
        })
}
const loadCateguriVideus = (id)=>{
    showLoder()
    const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        removeClassList()
        const clickButton = document.getElementById(`btn-${id}`)
        clickButton.classList.add('active')
        console.log(clickButton)
        displayVideos(data.category)
    })
}
const lodeVideoDetails = (videoId)=>{
    console.log(videoId)
    const url = ` https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayVideoDelails(data.video))
}
const displayVideoDelails = (video)=>{
    console.log(video);
    document.getElementById('video_details').showModal();
    const detailsContenar = document.getElementById('details-contenar');
    detailsContenar.innerHTML=`
    
    <div class="card bg-base-100 image-full  shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${video.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
      
    </div>
  </div>
</div>
    `;

}

function displayCateguris(categuri) {
    // contener 
    const contener = document.getElementById('content-categuri');
    // apply for of loop
    for (let cat of categuri) {
        // create a div
        const div = document.createElement('div');
        div.innerHTML = `
        <button id="btn-${cat.category_id}"; onclick="loadCateguriVideus(${cat.category_id})" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${cat.category}</button>
        `;
        // append a child 
        contener.append(div);
    }
}


const displayVideos = (videos) => {
    const SectionContener = document.getElementById('section-contener');
    SectionContener.innerHTML="";
    if(videos.length==0){
        SectionContener.innerHTML=`
        <div class="col-span-full flex justify-center items-center flex-col py-20">
        <img class="w-[150px] mb-3" src="./asstes/Icon.png" alt="">
        <h2 class="text-2xl font-bold text-center">Oops!! Sorry, There is no <br> content here </h2>
       </div>
        `;
        hiddeLoder()
        return;
    }
    videos.forEach(element => {
        console.log(element)
        const contenerDiv = document.createElement('div');
       
        contenerDiv.innerHTML = `
         <div class="card bg-base-100 ">
            <figure class="relative">
                <img class="w-full h-[200px] object-cover" src="${element.thumbnail}" alt="Shoes" />
                <span class="absolute bottom-2 right-2 text-white bg-black rounded text-sm px-2">3hrs 56 min ago</span>
            </figure>
            <div class="flex gap-3 py-5 px-0 ">
                <div class="">
                    <div class="avatar">
                        <div class="ring-primary ring-offset-base-100 w-8 rounded-full ring-2 ring-offset-2">
                            <img src="${element.authors[0].profile_picture}" />
                        </div>
                    </div>
                </div>
                <div class="">
                    <h2 class="text-xl font-semibold">${element.title}</h2>
                    <p class="text-sm text-gray-400 flex gap-2">${element.authors[0].profile_name} ${element.authors[0].verified == true? `<img class="w-5 " src="https://img.icons8.com/?size=100&id=6xO3fnY41hu2&format=png&color=000000" alt="">` :``} </p>
                    <p class="text-sm text-gray-400">${element.others.views} views</p>
                </div>
            </div>
            <button onclick="lodeVideoDetails('${element.video_id}')" class="btn btn-block">Show Details</button>
        </div>
        `;
        SectionContener.append(contenerDiv)
    });
    hiddeLoder()
}



document.getElementById('search-input').addEventListener('keyup',(event)=>{
    const input = event.target.value;
    loadVideus(input);
})

categuri();

