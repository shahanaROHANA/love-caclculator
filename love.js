function calculateLove() {
    const boy = document.getElementById('boyName').value;
    const girl = document.getElementById('girlName').value;
    const result = document.getElementById('lovePercentage');
    if(boy === "" || girl === ""){
        alert("Please enter both names!");
        return
    }
    // Random percentage
    let loveScore = Math.floor(Math.random() * 100) + 1;
    result.textContent = loveScore + "%";
    if (loveScore>=80) {
        alert("perfect soulmates")
        
        
    } if (loveScore>=50 ) {
       alert("Strong Bond! Keep it Up!");
       

        
    }else {
        alert("Needs More Understanding!")
    }
    
    
}