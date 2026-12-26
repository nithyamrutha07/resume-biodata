$(function(){
 const data=JSON.parse(localStorage.getItem("resumeBiodata")||"{}");
 $("#detailsForm").on("submit",function(e){
   e.preventDefault(); const details={};
   $(this).serializeArray().forEach(x=>details[x.name]=x.value.trim());
   localStorage.setItem("resumeBiodata",JSON.stringify(details));
   $("#message").text("Details saved. Generating your resume...");
   window.location.href="resume.html";
 });
 function put(id,value){$("#"+id).text(value||"Not provided");}
 if(location.pathname.endsWith("resume.html")){
   if(!data.fullName)$("#empty").prop("hidden",false);
   put("name",data.fullName);put("contact",[data.email,data.phone].filter(Boolean).join(" | "));put("address",data.address);
   put("objective",data.objective);put("skills",data.skills);put("projects",data.projects);put("strengths",data.strengths);put("hobbies",data.hobbies);
   $("#initials").text((data.fullName||"YN").split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase());
   put("education",[data.degree,data.college,data.period,data.previous].filter(Boolean).join(" | "));
 }
 if(location.pathname.endsWith("biodata.html")){
   if(!data.fullName)$("#empty").prop("hidden",false);
   [["Full Name",data.fullName],["Email",data.email],["Phone",data.phone],["Date of Birth",data.dob],["Gender",data.gender],["Nationality",data.nationality],["Languages Known",data.languages],["Address",data.address],["Education",[data.degree,data.college,data.period].filter(Boolean).join(", ")],["Hobbies",data.hobbies]].forEach(row=>{
     const div=$("<div>");$("<strong>").text(row[0]).appendTo(div);$("<span>").text(row[1]||"Not provided").appendTo(div);$("#details").append(div);
   });
   put("declaration",data.declaration);put("signature",data.fullName);
 }
});