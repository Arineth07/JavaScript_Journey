 function handleCostkeydown(event) {
      console.log(event.key);
      if (event.key === 'Enter') {
        calculateTotal();
      }
    }

    function calculateTotal() {
      const inputElement = document.querySelector('.js-cost');
      const cost = Number(inputElement.value);
      if(cost <0){
      document.querySelector('.js-Error').innerHTML =('Error: cost cannot be less than $0.');
    }else{
      const total = cost < 40 ? cost + 10 : cost;
      document.querySelector('.js-total').innerHTML = `Total Cost $${total}`;
      }
    }

    function subscribe() {
      const buttonElement = document.querySelector('.js-sub');
      if (buttonElement.innerText === 'Subscribe') {
        buttonElement.innerHTML = 'Subscribed';
        buttonElement.classList.add('is-subscribed');
      } else {
        buttonElement.innerHTML = 'Subscribe';
        buttonElement.classList.remove('is-subscribed');
      }
    }