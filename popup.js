const slider = document.getElementById("year");

function getOrg(url){
    if(url.includes("web.archive.org")){
        const parts = url.split("/");
        return parts.slice(5).join("/");
    }
    return url;
}

document.getElementById("btn").onclick = function (){
    const y = slider.value;

    chrome.tabs.query({active:true, currentWindow:true}, function(tabs){
        let current = tabs[0].url;
        current = getOrg(current);

        const archive = "https://web.archive.org/web/" + y + "id_/" + current;

        chrome.tabs.update(tabs[0].id, {url: archive});
    });
};