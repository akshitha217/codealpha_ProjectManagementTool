function addProject(){

let project =
document.getElementById(
"projectName"
).value;

let projects =
JSON.parse(
localStorage.getItem("projects")
) || [];

projects.push(project);

localStorage.setItem(
"projects",
JSON.stringify(projects)
);

showProjects();
}

function showProjects(){

let projects =
JSON.parse(
localStorage.getItem("projects")
) || [];

let output="";

projects.forEach(project=>{

output += `
<div class="project">

<h3>E-Commerce Website</h3>
<p>Task: Design Home Page</p>

<input type="text" placeholder="Enter Task">

<button>Add Task</button>

</div>
`;
});

document.getElementById(
"projects"
).innerHTML=output;
}

showProjects();