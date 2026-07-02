/*
Given an API returning a list of todos, we want to fetch the list, create a separate block for each user, and display their todos in the appropriate block.

Use this endpoint URL to get the todos: https://dummyjson.com/todos?limit=10&skip=80. It will return the following structure with total of 10 todos:
{
  "todos": [
    {
      "id": 1,
      "todo": "Do something nice for someone I care about",
      "completed": true,
      "userId": 26
    },
  ],
}

Each block should contain the userId as the title of the block and the list of todos.
*/

let api='https://dummyjson.com/todos?limit=10&skip=80';

async function getdata() {
  const res=await fetch(api);
  const data = await res.json();
  console.log(data);

  // Group by userID
const users = {};

data.todos.forEach((todo)=>{
  console.log(todo);
  if(!users[todo.userId]){
    users[todo.userId]=[];
  }
  users[todo.userId].push(todo)
  
})



const container=document.getElementById('container');
for(let userId in users){

  let todoList = "";

  users[userId].forEach(function(todo) {
      if(todo.completed){
        todoList += "<li><s>" + todo.todo + "<s></li>";
      }
      else{
        todoList += "<li>" + todo.todo + "</li>";
      }
      
  });
  container.innerHTML += `
            <div class="card">
                <h2>User ${userId}</h2>
                <ul>
                    ${todoList}
                </ul>
            </div>
        `;
}


}



getdata();