const { app, action } = require("photoshop");


document.getElementById("apply")
.onclick = async()=>{


await action.batchPlay([

{
"_obj":"make",
"_target":[
{
"_ref":"adjustmentLayer"
}
]
}

],{});


alert("Dreamy Warm Glow Applied");


}
