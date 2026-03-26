let saveBtn = document.querySelector("#input-btn")
const myLeads = []
const inputEl = document.querySelector("#input-el")
let ulEl = document.querySelector("#ul-el")
listItems = ""
let tabBtn = document.querySelector("#tab-btn")

let deleteBtn = document.querySelector("delete-btn")

if(leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    renderLeads()
}
const tabs = [
    {url: "https://www.linkdin.com/in/per-harald-borgan/"}
]

tabBtn.addEventListener("click"< function() {
    console.log(tabs[0].url)
})
deleteBtn.addEventListener("dblclick",function(){
    localStorage.clear()
    myLeads = ""
    listItems = ""
    ulEl.textContent = ""
})
saveBtn.addEventListener("click", function(){
    value = inputEl.value;
    listItems += 
    `<li>
        <a href='${value}' target='_blank'> ${value} </a>
    </li>`
    
    inputEl.value = "";
    renderLeads()
})
function renderLeads() {    
    ulEl.innerHTML = listItems
}

