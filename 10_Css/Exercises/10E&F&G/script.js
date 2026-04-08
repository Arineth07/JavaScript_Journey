function toggle(buttonClass) {
      const button = document.querySelector(`.${buttonClass}`);
      if (!button.classList.contains('is-toggled')) {
        turnOffPreviousButton();
        button.classList.add('is-toggled');
      } else {
        button.classList.remove('is-toggled');
      }
    }

    function turnOffPreviousButton() {
  const previousButton = document.querySelector('.is-toggled');
  if (previousButton) {
    previousButton.classList.remove('is-toggled');
  }
}
