 function calculate() {
      let input = document.getElementById("userInput").value;
      let months = document.getElementById("monthOption").value;
      let number = Number(input);
      let percentage = 0;
      if (months === "3") {
        percentage = 0.15; // 15%
      } else if (months === "6") {
        percentage = 0.25; // 25%
      } else if (months === "12") {
        percentage = 0.5; // 50%
      }

      let result = number * percentage;
      let results = document.getElementById("result").innerText = "Interest : " + result;
    total = number + result;
      let totalresults = document.getElementById("totalresult").innerText = `Total Amount of ${months} months : ` + total;
     permonth= total / months;
     let roundpremonth=Math.ceil(permonth) ;


      let grandtotal = document.getElementById("grand").innerText=`Per Months Installment : ` + roundpremonth  ;
    }

    function  resetinput(){
    document.getElementById("userInput").value="";
    document.getElementById("result").innerText="";
    document.getElementById("totalresult").innerText="";
    document.getElementById("grand").innerText="";
    }
    