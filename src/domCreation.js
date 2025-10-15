import hashtag from "../media/svg/hash-tag.svg";
import deleteIcon from "../media/svg/delete.svg";
import editIcon from "../media/svg/edit.svg"


export function domProject(name,id){
   let li=document.createElement("li");
   li.setAttribute("id",`project${id}`);
   let img=document.createElement("img");
   img.src= hashtag;
   img.setAttribute("class","headicon");
   li.appendChild(img);
   let div=document.createElement("div");
   div.setAttribute("class","headlist");
   div.setAttribute("id",`projectName${id}`);
   div.textContent=name;
   li.appendChild(div);
   //edit
   let editImg=document.createElement("img");
   editImg.src=editIcon;
   editImg.setAttribute("class","headicon");
   editImg.setAttribute("id",`edit${id}`);
   editImg.dataset.id=id;
   li.appendChild(editImg);
   //delete
   let deleteImg=document.createElement("img");
   deleteImg.src= deleteIcon;
   deleteImg.setAttribute("class","headicon");
   deleteImg.setAttribute("id",`delete${id}`);
   deleteImg.dataset.id=id;
   li.appendChild(deleteImg);
   //dialog
   let dialog=document.createElement("dialog");
   dialog.setAttribute("id",`dialog${id}`);

   let input=document.createElement("input");
   input.setAttribute("type","text");
   input.value=div.textContent;
   input.setAttribute("id",`input${id}`);
   input.dataset.id=id;
   dialog.append(input);

   let save=document.createElement("button");
   save.setAttribute("id",`save${id}`);
   save.textContent="save";
   save.dataset.id=id;
   dialog.append(save);

   li.appendChild(dialog);
   return li;
}
export function domToDo(tit,disc,prior,check){
   let task=document.createElement("div");
   task.setAttribute("class","task");
   //section 1
   let checkbox=document.createElement("input");
   checkbox.setAttribute("type","checkbox");
   checkbox.setAttribute("class","section1checkbox");
   checkbox.value=check;
   checkbox.addEventListener("click",()=>{
   });
   task.appendChild(checkbox);
   //section 2
   let section2=document.createElement("div");
   section2.setAttribute("class","section2task")
   let title=document.createElement("div");
   title.setAttribute("class","section2title")
   title.textContent=tit;
   section2.appendChild(title);
   let description=document.createElement("div");
   description.setAttribute("class","section2description");
   description.textContent=disc;
   section2.appendChild(description);
   task.appendChild(section2);
   //section 3
   let section3=document.createElement("div");
   section3.setAttribute("class","section3task");
   let priority=document.createElement("div");
   priority.setAttribute("class","section3priority");
   priority.textContent=prior;
   section3.appendChild(priority);
   let projectName=document.createElement("div");
   projectName.setAttribute("class","section3projectname");
   projectName.textContent="";
   section3.appendChild(projectName);
   task.appendChild(section3);

   return task;
}