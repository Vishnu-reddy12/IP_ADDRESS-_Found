const btn=document.getElementById("btn")

btn.addEventListener("click",()=>{
    const result=document.getElementById("result")
    result.innerHTML= "<h2>Fetching location...</h2>"

    fetch("https://ipinfo.io/json?token=5dca517637042a")
    .then(x=>x.json())
    .then(data=>{
       result.innerHTML =`
        <h3>${data.city},${data.country}</h3>
        <p><b>IP Adress: </b>${data.ip}</p>
        <p><b>Origin: </b>${data.org}</p>
        <p><b>postal: </b>${data.postal}</p>
        <p><b>Timezone: </b>${data.timezone}</p>
       `
    })
    .catch(err=>console.log(err))
})