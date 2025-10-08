const number = document.getElementById('number');
const convert = document.getElementById('convert-btn');
const output = document.getElementById('output');
const roman=[
  {
value:"M",
num:1000,},
{value:"CM",
num:900,},
{value:"D",
num:500,},
{value:"CD",
num:400,},
{value:"C",
num:100,},
{value:"XC",
num:90,},
{value:"L",
num:50,},
{value:"XL",
num:40,},
{value:"X",
num:10,},
{value:"IX",
num:9,},
{value:"V",
num:5,},
{value:"IV",
num:4,},
{value:"I",
num:1,}

]

const checkuser = () => {
 

  if (number.value.trim() === "") {
    output.innerText = "Please enter a valid number";
    return;
  }


  else if (number.value < 1) {
    output.innerText = "Please enter a number greater than or equal to 1";
    return;
  }
  else if(number.value>=4000){
    output.innerText="Please enter a number less than or equal to 3999";
    return;
  }
  

let result="";
let num=number.value;

for (let i=0;i<roman.length;i++){
  while(num>=roman[i].num){
    result+=roman[i].value;
    num -=roman[i].num;
  }
}
output.innerText=result;
};
convert.addEventListener("click", checkuser);
number.addEventListener("keydown", (e)=>{
  if(e.key==="Enter"){
    checkuser();
  }
});
