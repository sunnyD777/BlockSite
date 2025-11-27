chrome.storage.local.get(["sites","blockSites"],data=>{
     if(data.blockSites){
        const sites = data.sites || []
        console.log(window.location.href)
        for(let i = 0; i<sites.length;i++){
            console.log(sites[i])
            if (window.location.href.includes(sites[i])){
                console.log(`${window.location.href} contains site: ${sites[i]}`)
                document.body.innerHTML = `
                <div style="
                  display: flex; 
                  justify-content: center; 
                  align-items: center; 
                  height: 100vh; 
                  margin: 0; 
                  background-color: white; 
                  font-size: 96px;
                  color:black;
                  font-weight:bold";
                  >
                    No way José
                </div>
              `;                
              break;
            }
        }
    }
        })