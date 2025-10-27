let Train = new Array(
            "False",
            "True",
            "True",
            "True",
            "True",
            "True",
            "True",
            "True",
            "True",
            "True",
            "False",
            "True",
            "True",
            "True",
            "True",
            "True",
            "False",
            "True",
            "True",
            "False",
            "True",
            "True",
            "True",
            "True",
            "False",
            "True",
            "True",
            "True",
        )
        let first_tr = document.querySelector("#one");
        let second_tr = document.querySelector("#two");
        let third_tr = document.querySelector("#four");
        let fourth_tr = document.querySelector("#five");
        let six_tr = document.querySelector("#six");
        let count = 0;

        let form = document.forms[0];
        document.querySelector("#checkButton").addEventListener("click", function()
        {
            first_tr.textContent = form.elements.currency.value;
            second_tr.textContent = form.elements.input_date.value;
        })
        document.querySelector("#checkButton2").addEventListener("click", function()
        {
            third_tr.textContent = form.elements.currency.value;
            fourth_tr.textContent = form.elements.input_date.value;

            let selectedSeat = document.querySelector('.choose_buttons input[type="checkbox"]:checked');
            six_tr.textContent = selectedSeat.value;

            let seatIndex = parseInt(selectedSeat.value) - 1;

                if (seatIndex <= 10) 
                {
                    count = 25;
                    let her = document.querySelector(".text_here");
                    her.textContent = count;
                } 
                else 
                {
                    count = 50;
                    let her = document.querySelector(".text_here");
                    her.textContent = count;
                }

            if (Train[seatIndex] === "True") 
            {
                six_tr.textContent = selectedSeat.value;
            } 
            else 
            {
                six_tr.textContent = "Место уже занято";
            }
        })

        document.write("Занятые места: ")
        for (let i = 0; i < 20; i++) 
        {
            if(Train[i] !== "True")
            {
                document.write(i+1 + ", ");
            }
        }
        document.write(`<br>Стоимость билетов до 11 номера - по скидке`);