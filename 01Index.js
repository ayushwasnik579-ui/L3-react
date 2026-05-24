// let ele1 = React.createElement('h1',{id:"first" , className:"para1" , style:{backgroundColor:"red"}},'Hello World');  
// let ele2 = React.createElement('h1',{id:"first" , className:"para1" , style:{backgroundColor:"red"}},'Hello coder army');  

// let rootElement = ReactDOM.createRoot(document.getElementById('root'));
// rootElement.render(ele1);
// rootElement.render(ele2);


/*
React.createElement() ka use karke do h1 elements banaye gaye hain.
Dono elements me same id, className aur style diya gaya hai.
ele1 ka text = "Hello World"
ele2 ka text = "Hello coder army"
ReactDOM.createRoot() ka use karke root element create kiya gaya.
Pehle rootElement.render(ele1) call hua,
isliye screen par "Hello World" show hoga.
Uske baad rootElement.render(ele2) call hua,
to React pehle wale content ko replace kar dega.
Final output me sirf "Hello coder army" dikhega.
*/

// *************************************************************************************************
let ele1 = React.createElement('h1',{id:"first" , className:"para1" , style:{backgroundColor:"red"}},'Hello World');  
let ele2 = React.createElement('h1',{id:"first" , className:"para1" , style:{backgroundColor:"red"}},'Hello coder army');  

let rootElement = ReactDOM.createRoot(document.getElementById('root'));

let div1 = React.createElement('div',{},[ele1,ele2]);
rootElement.render(div1);      // Do h1 elements create karke unhe ek parent div ke andar array ke form me pass kiya gaya hai, isliye render hone par dono texts screen par ek sath show honge.

