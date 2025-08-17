 const clickButton = document.getElementById("button1");
        const hoverandLeaveButton = document.getElementById("button2");
        const headers = document.getElementById("heders");

        clickButton.addEventListener('click', ()=> {
              headers.style.background = 'red';
            //   document.write('Badhanka waa la gujiyay!');
        });

        hoverandLeaveButton.addEventListener('mouseover', ()=> {
              headers.style.background = 'yellow';

        })
         hoverandLeaveButton.addEventListener('mouseleave', ()=> {
              headers.style.background = 'white';
        })