const listBooks = async() => {
    const response = await fetch("https://practicadocker.onrender.com/api/books");
    const books= await response.json();
    let tableBook=``;

    books.forEach((books,index)=>{
        tableBook += `<tr>
        <td class='centered'>${books.id}</td>
        <td class='centered'>${books.author}</td>
        <td class='centered'>${books.title}</td>
        </tr>`
    });
    //document.getElementById("tableBody_Books").innerHTML= tableBook;
    tableBody_Books.innerHTML= tableBook;

}
window.addEventListener("load",function (){
    listBooks();
});