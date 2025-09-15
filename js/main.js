let searchInput = document.getElementById("searchInput");
let buttonSearch = document.getElementById("submit");

clear();

// 1-instance
function getWeather(place) {
  let myHttp = new XMLHttpRequest();

  // establish connection
  myHttp.open(
    "Get",
    `https://api.weatherapi.com/v1/forecast.json?key=1b3d9f410bbe444db8d03854251309&q=${place}&days=3`
  );

  // 3-send request
  myHttp.send();

  // 4-convert
  myHttp.responseType = "json";

  // 5-Recevie response
  myHttp.addEventListener("load", function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      console.log(myHttp.response);
      display(myHttp.response);
    }
  });
}
getWeather("cairo");
function getWeatherIconByTemp(temp) {
  if (temp >= 35) {
    return '<i class="fa-solid fa-sun text-danger fs-1"></i>'; 
  } else if (temp >= 25) {
    return '<i class="fa-solid fa-sun text-warning fs-1"></i>'; 
  } else if (temp >= 15) {
    return '<i class="fa-solid fa-cloud-sun text-blue-400 fs-1"></i>';
  } else if (temp >= 5) {
    return '<i class="fa-solid fa-cloud text-secondary fs-1"></i>'; 
  } else {
    return '<i class="fa-solid fa-snowflake text-primary fs-1"></i>';
  }
}

// Display function
function display(data) {
  let date = new Date(data.current.last_updated);
  let formattedDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  let locationName = data.location.name;
  let country = data.location.country;
  let currentTemp = data.current.temp_c;
  let conditionText = data.current.condition.text;
  let conditionIcon = data.current.condition.icon;
  let windSpeed = data.current.wind_kph;
  let windDir = data.current.wind_dir;
  let humidity = data.current.humidity;
  let iconHTML = getWeatherIconByTemp(currentTemp);

  let tomorrow = data.forecast.forecastday[1].day;

  let todayBox = `
      <div class="col-lg-4 my-5">
        <div class="forecast-container position-relative" id="forecast">
          <div class="today forecast">
            <div class="forecast-header p-2 d-flex justify-content-between" id="today">
              <div class="day">${new Date(
                data.current.last_updated
              ).toLocaleDateString("en-US", { weekday: "long" })}</div>
              <div class="date">${formattedDate}</div>
            </div>
            
            <div class="forecast-content px-4 my-4" id="current">
              <div class="location fs-4">${locationName}, ${country}</div>
              <div class="degree">
                <div class="num display-2 fw-bold">
                  ${currentTemp}<sup><small class="fs-2">°</small></sup>C
                </div>
                <div class="forecast-icon mt-3">
                ${iconHTML}   
               </div>
              </div>
              <div class="custom text-black fs-4 mt-2">${conditionText}</div>
<div class="icons position-absolute d-flex justify-content-evenly align-items-center w-100 mt-3">
  <span class="d-flex align-items-center gap-2">
    <i class="fa-solid fa-umbrella text-warning fs-4"></i>
    <span>${humidity}%</span>
  </span>

  <span class="d-flex align-items-center gap-2">
    <i class="fa-solid fa-wind text-success fs-4"></i>
    <span>${windSpeed} km/h</span>
  </span>

  <span class="d-flex align-items-center gap-2">
    <i class="fa-solid fa-location-dot text-danger fs-4"></i>
    <span>${windDir}</span>
  </span>
</div>

            </div>
          </div>
        </div>
      </div>`;

  console.log("Condition:", conditionText, "Icon:", iconHTML);
  let nextDaysBoxes = "";

  data.forecast.forecastday.slice(1).forEach((dayData) => {
    let date = new Date(dayData.date);
    let weekday = date.toLocaleDateString("en-US", { weekday: "long" });
    let formattedDate = date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    });

    let minTemp = dayData.day.mintemp_c;
    let maxTemp = dayData.day.maxtemp_c;
    let condition = dayData.day.condition.text;
    let conditionIcon = dayData.day.condition.icon;

    let box = `
      <div class="col-lg-4 my-5">
        <div class="forecast-container">
          <div class="forecast-header p-2 d-flex justify-content-between">
            <div class="day">${weekday}</div>
            <div class="date">${formattedDate}</div>
          </div>
          <div class="forecast-content p-3 text-center">
            <div class="forecast-icon d-flex justify-content-center">
              <img src="https:${conditionIcon}" alt="${condition}" width="70" />
            </div>
            <div class="degree display-4 my-3">
              ${maxTemp}<sup><small class="fs-4">°</small></sup>C
            </div>
            <small class="display-6">${minTemp}<sup><small class="fs-6">°</small></sup></small>
            <div class="custom mt-2">${condition}</div>
          </div>
        </div>
      </div>`;

    nextDaysBoxes += box;
  });

  document.getElementById("myRow").innerHTML = todayBox + nextDaysBoxes;
}

buttonSearch.addEventListener("click", function () {
  getWeather(searchInput.value);
  clear();
});
//search Data
searchInput.addEventListener("input", function () {
  getWeather(searchInput.value);
});
function clear() {
  searchInput.value = "";
}

// ---------Responsive-navbar-active-animation-----------
function test() {
  var tabsNewAnim = $("#navbarSupportedContent");
  var selectorNewAnim = $("#navbarSupportedContent").find("li").length;
  var activeItemNewAnim = tabsNewAnim.find(".active");
  var activeWidthNewAnimHeight = activeItemNewAnim.innerHeight();
  var activeWidthNewAnimWidth = activeItemNewAnim.innerWidth();
  var itemPosNewAnimTop = activeItemNewAnim.position();
  var itemPosNewAnimLeft = activeItemNewAnim.position();
  $(".hori-selector").css({
    top: itemPosNewAnimTop.top + "px",
    left: itemPosNewAnimLeft.left + "px",
    height: activeWidthNewAnimHeight + "px",
    width: activeWidthNewAnimWidth + "px",
  });
  $("#navbarSupportedContent").on("click", "li", function (e) {
    $("#navbarSupportedContent ul li").removeClass("active");
    $(this).addClass("active");
    var activeWidthNewAnimHeight = $(this).innerHeight();
    var activeWidthNewAnimWidth = $(this).innerWidth();
    var itemPosNewAnimTop = $(this).position();
    var itemPosNewAnimLeft = $(this).position();
    $(".hori-selector").css({
      top: itemPosNewAnimTop.top + "px",
      left: itemPosNewAnimLeft.left + "px",
      height: activeWidthNewAnimHeight + "px",
      width: activeWidthNewAnimWidth + "px",
    });
  });
}
$(document).ready(function () {
  setTimeout(function () {
    test();
  });
});
$(window).on("resize", function () {
  setTimeout(function () {
    test();
  }, 500);
});
$(".navbar-toggler").click(function () {
  $(".navbar-collapse").slideToggle(300);
  setTimeout(function () {
    test();
  });
});

// --------------add active class-on another-page move----------
jQuery(document).ready(function ($) {
  // Get current path and find target link
  var path = window.location.pathname.split("/").pop();

  // Account for home page with empty path
  if (path == "") {
    path = "index.html";
  }

  var target = $('#navbarSupportedContent ul li a[href="' + path + '"]');
  // Add active class to target link
  target.parent().addClass("active");
});
