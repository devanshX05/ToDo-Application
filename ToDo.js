    let todoList=JSON.parse(localStorage.getItem("todoList")) || [];
    displayItems() ;


    // function addTodo() {
    //     let inputElement=document.querySelector("#todo_input"); //querySelector: "Find the element whose id is todo_input."
    //     let dateElement=document.querySelector("#todo_Date");
    //     let todoitem=inputElement.value; //it refers to the value inside the box, 
    //     let tododate=dateElement.value;
    //     todoList.push({item: todoitem, date: tododate});
    //     localStorage.setItem("todoList", JSON.stringify(todoList));
    //     inputElement.value=" ";
    //     dateElement.value=" ";

    //     displayItems() 
    // }

    function displayItems() {
        let containerElement=document.querySelector(".todoContainer");
        let newHTML=" ";

        for(let i=0; i<todoList.length; i++){
            let item=todoList[i].item;
            let date=todoList[i].date;
            newHTML+=`
                <span class="item">${item}</span>
                <span class="date">${date}</span>
                <Button class="deletebutton" onclick="todoList.splice(${i},1);
                localStorage.setItem('todoList', JSON.stringify(todoList)); displayItems();">Delete</Button>            
            `;
        }
        containerElement.innerHTML=newHTML;
        
    }
    async function addTodo() {

    let inputElement = document.querySelector("#todo_input");
    let dateElement = document.querySelector("#todo_Date");

    let todoitem = inputElement.value;
    let tododate = dateElement.value;

    todoList.push({
        item: todoitem,
        date: tododate
    });
    localStorage.setItem("todoList", JSON.stringify(todoList));

    displayItems();
    inputElement.value = "";
    dateElement.value = ""

    await fetch("https://hisnbrg.app.n8n.cloud/webhook-test/addTodo", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: todoitem,
            date: tododate
        })
    });

    inputElement.value = "";
    dateElement.value = "";
}