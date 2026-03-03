const changeColor = () => {
  const colors = ["primary", "secondary", "success", "danger", "warning"];

  const title = document.querySelector("#title");
  const box = document.querySelector("#box");

  let currentColor = colors.find((color) =>
    title.classList.contains(`text-${color}`),
  );

  let index = colors.indexOf(currentColor);

  if (currentColor) {
    title.classList.remove(`text-${currentColor}`);
    box.classList.remove(`bg-${currentColor}`);
  }

  let nextColor = colors[(index + 1) % colors.length];

  title.classList.add(`text-${nextColor}`);
  box.classList.add(`bg-${nextColor}`);
};
