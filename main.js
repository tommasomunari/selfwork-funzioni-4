function frase(frase1){

    frase1 = frase1.replace(/\W/g, "")

    let reverse = frase1.split("").reverse().join("")
   
    if(frase1 == reverse){
        return true
    }else{
        return false
    }
    
    
}

console.log(frase("i topi non avevano nipoti"));



