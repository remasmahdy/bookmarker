var bookmarkName =document.getElementById('bookmarkName');
var bookmarkUrl =document.getElementById('bookmarkUrl');
var tableContent=document.getElementById('tableContent');
var arr=[];
if (localStorage.getItem('bookmark')!=null){
    arr=JSON.parse(localStorage.getItem('bookmark'))
    display();
} else {
    arr=[];
}
function add(){
    if(validation(bookmarkName)&&
       validation(bookmarkUrl)){

        var url = bookmarkUrl.value.trim();
    var name = bookmarkName.value.trim();
       if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url; }

        var bookMark={
        name:name,
        url:url,}


    arr.push(bookMark);
    console.log(arr);
    localStorage.setItem('bookmark',JSON.stringify(arr));
    display();
    clearInputs();
    }
}
function clearInputs(){
    bookmarkName.value=null;
    bookmarkUrl.value=null;

}


  function display(){
    var box ="";
    for (var i=0; i<arr.length ;i++){
        box+=`<tr>
                        <td>${i+1}</td>
                        <td>${arr[i].name}</td>
                        <td><a href="${arr[i].url}" target="_blank" class="btn btn-warning"><i class="fa-solid fa-eye"></i> Visit</a></td>
                        <td><button class="btn btn-danger" onclick="remove(${i})"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
                    </tr>
       `
    }
    tableContent.innerHTML=box;
}

function remove(x){
    arr.splice(x,1)
    localStorage.setItem('bookmark',JSON.stringify(arr));
    display();
}

function validation(element){
    var regex ={
        bookmarkName:/^.+$/,
        bookmarkUrl:/^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/

    }
    if(regex[element.id].test(element.value)){

        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        return true ;

    }
    else{
         element.classList.add('is-invalid');
         element.classList.remove('is-valid');
         return false;
    }

}
