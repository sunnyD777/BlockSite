const input = document.getElementById("siteInput")
const toggleBlocked = document.getElementById("toggle")

input.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
         addSite(input.value)
         addSiteToStorage(input.value)
         input.value=""
      }
})

toggleBlocked.addEventListener("change",(e)=>{
  chrome.storage.local.set({"blockSites":toggleBlocked.checked},()=>{console.log(`Set toggle value to ${toggleBlocked.checked}`)})
})

const addSite = (url) =>{
    const siteList = document.getElementById("sites")
    const site = document.createElement("li")
    site.className="site"
    const text = document.createElement("h3")
    const close = document.createElement("span")
    close.innerHTML="X"
    close.className="close"
    close.addEventListener('click',()=>{
          site.remove()
          removeSiteFromStorage(url)
    })
    text.innerHTML = url
    text.appendChild(close)
    site.appendChild(text)
    siteList.appendChild(site)
}

const removeSiteFromStorage = (site) =>{
    chrome.storage.local.get("sites",data=>{
        console.log(site)
        const sites = data.sites.filter(url=>url!=site)
        console.log(sites)
        chrome.storage.local.set({"sites":sites},()=>{
            console.log(`Removed ${site} to chrome storage`)
        })
    })
}

const addSiteToStorage = (site)=>{
    chrome.storage.local.get("sites",data=>{
        const sites = data.sites || []
        sites.push(site)
        chrome.storage.local.set({"sites":sites},()=>{
            console.log(`Added ${site} to chrome storage`)
        })
     })
}


chrome.storage.local.get(["sites","blockSites"],data=>{
    sites = data.sites || []
    console.log(sites)
    sites.forEach(site=>{addSite(site)})
    console.log(data.blockSites)
    toggleBlocked.checked = data.blockSites
})
