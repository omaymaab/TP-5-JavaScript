let secret = 5;
let tentetives=0;
let trouve= false;
while(!trouve){
    let prop=parseInt(prompt("deviner un nombre entre 1 et 10 :"));
    tentetives++;
    if (prop<secret){
        window.alert("trop petit");
    }
    else if(prop>secret) {
        window.alert("trop grand");
    }
else {
        trouve=true;
        window.alert("vous avez trouver"+tentetives+"tentetive(s)");
        console.log("score(tentatives):",tentatives);
    }     
}