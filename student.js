let name = document.querySelector('#name')
let score = document.querySelector('#score')
let append = document.querySelector('#append')
let sort = document.querySelector('#sort')
let search = document.querySelector('#search')
let table = document.querySelector('.table')

let students=[]
function appendDetails(){
    
    let tr = document.createElement('tr')
    let td1 = document.createElement('td')
    let td2 = document.createElement('td')
    let obj = {
        name:name.value,
        score:score.value
    }
    students.push(obj)
    td1.textContent = name.value;
    td2.textContent = score.value;
    tr.append(td1);
    tr.append(td2);
    table.appendChild(tr);
    name.value='';
    score.value='';
}
append.addEventListener('click',appendDetails)

function displaySorted(){
    while(table.rows.length>1){
        table.deleteRow(1);
    }
    for(let i=0;i<students.length;i++){
        let name = document.createElement('td')
        let score = document.createElement('td')
        name.textContent = students[i].name;
        score.textContent = students[i].score;
        let tr = document.createElement('tr')
        tr.append(name);
        tr.append(score);
        table.appendChild(tr);
    }
}
sort.addEventListener('click',sortDetails)
function sortDetails(){
    students.sort((a,b)=>b.score-a.score);
    console.log(students);
    displaySorted()
}
function displayStudents(filtered){
    while(table.rows.length>1){
        table.deleteRow(1);
    }
    for(let i=0;i<filtered.length;i++){
        let name = document.createElement('td')
        let score = document.createElement('td')
        name.textContent = filtered[i].name;
        score.textContent = filtered[i].score;
        let tr = document.createElement('tr')
        tr.append(name);
        tr.append(score);
        table.appendChild(tr);
    }
}
append.addEventListener('click',()=>{
    appendDetails()
})
sort.addEventListener('click',()=>{
    sortDetails()
})
search.addEventListener('input',()=>{
    const filtered = students.filter(student=>student.name.toLowerCase().includes(search.value.toLowerCase()))
    displayStudents(filtered)
})