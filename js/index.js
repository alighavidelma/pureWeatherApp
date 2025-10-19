const apiKey = "4a0c80befc704eb48ca9667affd1b920";

const input = document.querySelector("#search-input");
const btn = document.querySelector("#search-btn");
const result = document.querySelector("#response");

btn.addEventListener("click", async (e) => {
  let city = input.value.trim();
  e.preventDefault();
  if (!city) {
    result.innerHTML = `
    <span style='color:red'>نام شهر وارد نشده</span>`;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fa`
    );
    const data = await response.json();

    result.innerHTML = `
  <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${data.weather[0].description}">
  <p>دما: <h3>${data.main.temp}</h3></p>
  <p>وضعیت: <h3>${data.weather[0].description}</h3></p>
  `;
  } catch (error) {
    result.innerHTML = `
    <h3>خطا در برقراری ارتباط</h3>
    `;
  }
});
