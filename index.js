
const edit=document.querySelectorAll(".edit");
const del=document.querySelectorAll(".del");
const addpro=document.querySelector(".addbtn"); 
const tableBody=document.querySelector("tbody");
const order=document.querySelector(".orders");
edit.forEach((edit)=>{
  edit.addEventListener("click",()=>
  {
    const row=edit.parentElement.parentElement;
  if(edit.innerHTML==="Edit")
  {
    for(var i=0;i<row.cells.length-1;i++)
    {
      const cell=row.cells[i];
      const value=cell.innerHTML;
      cell.innerHTML=`<input type="text" value="${value}"/>`;
    }
    edit.innerHTML="Save";
  }
  else{
    for (let i = 0; i < row.cells.length - 1; i++)
    {
      const input=row.cells[i].querySelector("input");
      row.cells[i].innerHTML=input.value;
    }
    edit.innerHTML="Edit";
  }
});
});
del.forEach((del)=>
{
del.addEventListener("click",()=>
{
  const row=del.parentElement.parentElement;
  row.remove();
  update();
});
});

addpro.addEventListener("click",()=>
{
  const newrow=document.createElement("tr");
   newrow.innerHTML = `
    <td><input type="text" placeholder="Name"></td>
    <td><input type="text" placeholder="Price"></td>
    <td><input type="text" placeholder="Quantity"></td>
    <td>
      <button class="edit">Save</button>
      <button class="del">Delete</button>
    </td>
  `;
  tableBody.appendChild(newrow);
  const newedit=newrow.querySelector(".edit");
   const newdel=newrow.querySelector(".del");
   newedit.addEventListener("click",()=>
  {
     const row=newedit.parentElement.parentElement;
     if(newedit.innerHTML==="Edit")
     {
      for(var i=0;i<row.cells.length-1;i++)
      {
        const cell=row.cells[i];
        const value=cell.innerHTML;
        cell.innerHTML=`<input type="text" value="${value}"/>`;
      }
      newedit.innerHTML="Save";
     }
     else{
for(var i=0;i<row.cells.length-1;i++)
      {
       const input=row.cells[i].querySelector("input");
       row.cells[i].innerHTML=input.value;
     }
      newedit.innerHTML="Edit";
  }
});
newdel.addEventListener("click",()=>
{
  const row=newdel.parentElement.parentElement;
  row.remove();
  update();
});
update();
});

function update()
{
  const number=document.querySelectorAll("tr").length-1;
  order.innerHTML=`total orders ${number}`;
}

const togglebtn=document.querySelector(".theme");
togglebtn.addEventListener("click",()=>
{
  document.body.classList.toggle("dark-mode");
  if(togglebtn.innerHTML==="Dark")
  {
    togglebtn.innerHTML="Light";
    togglebtn.style.backgroundcolor="white";
      togglebtn.style.Color="white"; 
  }
  else{
    togglebtn.innerHTML="Dark";
      togglebtn.style.Color="white"; 
    } 
});

const productlist=document.getElementById("pl");
const table=document.getElementById("pl-table");
productlist.addEventListener("click",(e)=>
{
   e.preventDefault();
   table.scrollIntoView({behavior:"smooth"});
})