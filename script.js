const submitButton = document.querySelector(".card__button");

const calculateAge = (year, month, day) => {
  const today = new Date();
  const birthdate = new Date(year, month - 1, day);

  let age = today.getFullYear() - birthdate.getFullYear();
  const monthdiff = today.getMonth() - birthdate.getMonth();

  if (
    monthdiff < 0 ||
    (monthdiff === 0 && today.getDate() < birthdate.getDate())
  ) {
    age--;
  }

  return age;
};

const onClickHandler = () => {
  const dayElement = document.querySelector(".card__input[name='day']");
  const monthElement = document.querySelector(".card__input[name='month']");
  const yearElement = document.querySelector(".card__input[name='year']");
  const resultElement = document.querySelector(".card__resultValue");

  resultElement.textContent = calculateAge(
    yearElement.value,
    monthElement.value,
    dayElement.value,
  );
};

submitButton.addEventListener("click", onClickHandler);
