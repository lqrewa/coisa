function pares(){
    
    let texto = '';
    for (let i=1;i <=10;i++)    
        {
            if (i % 2 === 0) {
                texto += i + "<br>";
            }
        }
        document.getElementById("resultado").innerHTML = texto;
}