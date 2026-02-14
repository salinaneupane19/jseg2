// eg:1
// let datas=[10,20,"ram","hlo"];
// console.log(datas[2]);
// console.log(datas.length);
// let length=datas.length;
// for(let i=0;i<length;i++){
//     console.log(datas[i]);
// }
// array.forEach(element => {
// });
// datas.forEach(data =>{
//     console.log(data);
// });
// datas.push(100);
// datas.push("salina");
// datas.unshift("first");
// datas[10]="manual";
// console.log(datas);
// let poppedvalue=datas.pop();
// console.log(poppedvalue);
// console.log(datas);
// let poppedvalue=datas.shift();
// console.log(poppedvalue);
// console.log(datas);

// let newdata=datas.slice(1,3);
// (2-start index(include),3-end index(exclude))
// console.log(newdata);
// console.log(datas);
// let newdata=datas.splice(1,3);
// console.log(newdata);
// console.log(datas);

// let indexvalue=datas.indexOf("ram");
// console.log(indexvalue);
// let indexvalue=datas.lastindexOf("ram");
// console.log(indexvalue);

// let checkvalue=datas.includes("hlo");
// console.log(checkvalue);
// console.log(datas);

// array reverse-syntax
// datas.reverse();
// console.log(datas);
// let newdatas=["orange","apple"];
// let newarr=datas.concat(newdatas);
// console.log(newarr);
// let newdatas=["orange","apple"];
// let newarr=datas.concat(newdatas,datas);
// console.log(newarr);


// eg2:
// let fruits=["orange","apple","mango","banana"];
// console.log(fruits.sort());

// let numbers=[1,55,60,3,4,7];
// console.log(numbers.sort());
// console.log(numbers.sort(function(a,b){return a-b}));   :ascedending oreder
// console.log(numbers.sort(function(a,b){return b-a}));     :descending order

// let allnums=[1,2,3,4,5,6,7,8,9,10];
// let evennum=allnums.filter((num) => num%2 ==0);
// console.log(evennum);
// let total=allnums.reduce((sum,num)=> sum=sum+num);
// console.log(total);

// Array.map((element,index) => {   }); syntax
// let salaries=[100,200,300,1000];
// console.log(salaries.map((element) => {
//     let Increment=(10/100)*element;
//   let newelem=element + Increment;
//   return newelem;
//   console.log ("tyoeof salaries");
// }));
// let obj1= { key:value} syntax
// let emp={ name:"salina", faculty:"BIM",sub:"web", age:"20",}
// console.log(emp["name"]);
// console.log(emp.name);

// for in loop
// let employe=[{ name:"salina", salary:50000,},{name:"dipika", salary:60000},]
// for (let key in employe){
//     console.log(employe[key]);
// }

// let names="salina";
// for(let key in names){
//     console.log(names[key]);
// }

// exam related
// let names="salina";
// let count=0;
// for(let key in names){
//     let alphabet=names[key];
//     alphabet=alphabet.toLowerCase();
//     if(alphabet=="a"|| alphabet=="e"|| alphabet=="i"|| alphabet=="o"|| alphabet=="u")
//     {
//         count=count+1;
//     }}
//     let msg =`the no. of vowels character in ${names} is ${count}`;
//     console.log(msg);

// number object methods
//   let num=5
// //    Math.pow(Base,power)
//    let square=Math.pow(num,2);    
//   console.log(square);

// let num=5.2
//   console.log(Math.floor(num));
//   console.log(Math.ceil(num));
//  console.log(Math.round(num));

// let num=-5.4
// console.log(Math.abs(num));
// console.log(Math.sign(num));
// let num=25
// console.log(Math.cbrt(num));
// console.log(Math.sqrt(num));
// console.log(Math.max(1,2,3,4));
// console.log(Math.min(1,2,3,4));

// let nums=[1,2,3,4];
// console.log(Math.max(...nums));   using destructure  (spread operator=...)
// console.log(Math.max{nums});
// console.log(Math.random());
// console.log(Math.random()*10);
// let random=Math.floor(Math.random()*100);
// console.log(random);
// let computer=["rock","paper","scissor"];
// let arraylength=computer.length;
// let randomindex=Math.floor(Math.random()*arraylength);
// console.log(computer[randomindex]);