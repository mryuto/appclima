(() => {
  "use strict";

  const departmentSelect = document.getElementById("departmentSelect");
  const citySelect = document.getElementById("citySelect");
  const submitButton = document.getElementById("forecastSubmit");
  const cities = window.APP_CITIES;
  const departments = [...new Set(Object.values(cities).map(({ department }) => department))]
    .sort((a, b) => a.localeCompare(b, "es"));

  departmentSelect.insertAdjacentHTML(
    "beforeend",
    departments.map((department) => `<option value="${department}">${department}</option>`).join("")
  );

  departmentSelect.addEventListener("change", () => {
    const department = departmentSelect.value;
    const departmentCities = Object.entries(cities)
      .filter(([, city]) => city.department === department)
      .map(([name]) => name)
      .sort((a, b) => a.localeCompare(b, "es"));

    citySelect.replaceChildren(new Option(
      departmentCities.length ? "Selecciona una ciudad" : "No hay ciudades disponibles",
      ""
    ));
    departmentCities.forEach((city) => citySelect.add(new Option(city, city)));
    citySelect.disabled = departmentCities.length === 0;
    submitButton.disabled = true;
  });

  citySelect.addEventListener("change", () => {
    submitButton.disabled = !citySelect.value;
  });
})();
