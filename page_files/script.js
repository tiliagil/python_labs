const l = console.log;
/*==========================================================================================================================================================================*/
/* Проверка устройства, на котором открыта страница */
function testWebP(callback) {
    var webP = new Image();
    webP.onload = webP.onerror = function () {
        callback(webP.height == 2);
    };
    webP.src = "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
}

testWebP(function (support) {
    if (support == true) {
        document.querySelector("body").classList.add("_webp");
    } else {
        document.querySelector("body").classList.add("_no-webp");
    }
});



/*==========================================================================================================================================================================*/
/* Функция определения браузера, на котором открыта страница */
function getBrowser() {
    let openBrowser;

    let getUserAgent = navigator.userAgent;
    if (getUserAgent.indexOf("Firefox") > -1) {
        openBrowser = "Mozilla Firefox";                // "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:61.0) Gecko/20100101 Firefox/61.0".
    } else if (getUserAgent.indexOf("Opera") > -1) {
        openBrowser = "Opera";
    } else if (getUserAgent.indexOf("Trident") > -1) {
        openBrowser = "Microsoft Internet Explorer";    // "Mozilla/5.0 (Windows NT 10.0; WOW64; Trident/7.0; .NET4.0C; .NET4.0E; Zoom 3.6.0; wbx 1.0.0; rv:11.0) like Gecko".
    } else if (getUserAgent.indexOf("Edge") > -1) {
        openBrowser = "Microsoft Edge";                 // "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36 Edge/16.16299".
    } else if (getUserAgent.indexOf("Chrome") > -1) {
        openBrowser = "Google Chrome or Chromium";      // "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Ubuntu Chromium/66.0.3359.181 Chrome/66.0.3359.181 Safari/537.36".
    } else if (getUserAgent.indexOf("Safari") > -1) {
        openBrowser = "Apple Safari";                   // "Mozilla/5.0 (iPhone; CPU iPhone OS 11_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/11.0 Mobile/15E148 Safari/604.1 980x1306".
    } else {
        openBrowser = "unknown";
    }

    if (openBrowser == "Mozilla Firefox") {
        document.body.classList.add("firefox");
    }
}
getBrowser();



/*==========================================================================================================================================================================*/
/* Глобальные константы и переменные */
let lockStatus = false;
const fixedElements = document.querySelectorAll("[data-fixed]");
let popupMessage, popupCloseButton;
const scrollWidth = window.innerWidth - document.body.offsetWidth + "px";
document.querySelector("body").style.setProperty("--scroll-width", scrollWidth);



/*==================================================================================================================================================================*/
/* Функции Анимации */
let _slideUp = (target, duration = 500, visibleHeight = 0, showmore = false) => {
    if (!target.classList.contains("_slide")) {
        target.style.transitionProperty = "height, margin, padding";
        target.style.transitionDuration = duration + "ms";
        target.style.height = target.offsetHeight + "px";
        target.offsetHeight;
        target.style.overflow = "hidden";
        target.classList.add("_slide");

        if (showmore) {
            target.style.height = visibleHeight ? `${visibleHeight}px` : `0px`;
        }

        if (!showmore) target.style.height = 0;
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;

        window.setTimeout(() => {
            if (!showmore) {
                target.style.display = "none";
            } else {
                target.hidden = !visibleHeight ? true : false;
            }

            !visibleHeight ? target.style.removeProperty("height") : null;
            target.style.removeProperty("padding-top");
            target.style.removeProperty("padding-bottom");
            target.style.removeProperty("margin-top");
            target.style.removeProperty("margin-bottom");
            !visibleHeight ? target.style.removeProperty("overflow") : null;
            target.style.removeProperty("transition-duration");
            target.style.removeProperty("transition-property");
            target.classList.remove("_slide");
        }, duration);
    }
}

let _slideDown = (target, duration = 500, visibleHeight = 0, addHeight = 0, showmore = false) => {
    if (!target.classList.contains("_slide")) {
        let height;
        target.classList.add("_slide");

        if (!showmore) {
            target.style.removeProperty("display");
            let display = window.getComputedStyle(target).display;
            if (display === "none")
                display = "block";
            height = target.offsetHeight;
            target.style.display = display;
            target.style.height = 0;
        } else {
            target.hidden = target.hidden ? false : null;
            visibleHeight ? target.style.removeProperty("height") : null;
            addHeight ? height = visibleHeight + addHeight : height = target.offsetHeight;
            target.style.overflow = "hidden";
            target.style.height = visibleHeight ? `${visibleHeight}px` : `0px`;
        }

        target.style.overflow = "hidden";
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;
        target.offsetHeight;
        target.style.transitionProperty = "height, margin, padding";
        target.style.transitionDuration = duration + "ms";
        target.style.height = height + "px";
        target.style.removeProperty("padding-top");
        target.style.removeProperty("padding-bottom");
        target.style.removeProperty("margin-top");
        target.style.removeProperty("margin-bottom");

        window.setTimeout(() => {
            if (!addHeight) {
                target.style.removeProperty("height");
                target.style.removeProperty("overflow");
            }
            target.style.removeProperty("transition-duration");
            target.style.removeProperty("transition-property");
            target.classList.remove("_slide");
        }, duration);
    }
}

let _slideToggle = (target, duration = 500) => {
    if (window.getComputedStyle(target).display === "none") {
        return _slideDown(target, duration);
    } else {
        return _slideUp(target, duration);
    }
}



/*==========================================================================================================================================================================*/
/* Обработка события "клик" на документе */
document.addEventListener("click", documentActions);

function documentActions(e) {
    const targetElement = e.target;

    if (document.querySelector(".popup-message.popup-open") && !e.target.closest("[data-popup] [class*='__content']")) {
        closePopup(popupMessage);
    }

    // Закрытие открытых элементов при "клике" вне них:
    if (document.querySelector(".open:not(.flatpickr-calendar)")
        && !e.target.closest(".open:not(.flatpickr-calendar)")
        && !e.target.closest("[data-button-open]")) {
        const openElements = document.querySelectorAll(".open:not(.flatpickr-calendar)");

        if (!document.querySelector(".menu-user.open") && window.innerWidth > 479.98) {
            changePaddingValue();
        }

        document.body.classList.remove("_lock");

        openElements.forEach(element => {
            element.classList.remove("open");
			if( element.classList.contains("header_fixed") ) {
				element.classList.remove("header_fixed");
			}
			if( element.classList.contains("search-cities") ) {
				animateHeaderOnScroll();
			}

        });
    }

    // Выбор города:
    if (targetElement.closest(".search-cities__item button")) {
        const selectedCityButton = targetElement;
        const currentCityItem = document.querySelector(".search-cities .active");
        const activeCity = document.querySelector("#city-button span");
        const cityList = document.querySelector(".search-cities");

		const city_code = selectedCityButton.dataset.cityCode;
		const href = selectedCityButton.dataset.href;

        if(city_code){
            $.ajax({
                url: "/geo/setCity/?city_code=" + city_code,
                dataType: "json"
            }).done(function (data) {
                if(href)
                    window.location.href = href;
                else
                    window.location.reload();
            }).fail(function () {
                if(href)
                    window.location.href = href;
                else
                    window.location.reload();
            });

        }else{
            if(href)
                window.location.href = href;
            else
                window.location.reload();
        }

//         setTimeout(() => {
//             currentCityItem.classList.remove("active");
//             selectedCityButton.classList.add("active");
//         }, 300);

//         activeCity.innerText = selectedCityButton.innerText;

//         cityList.classList.remove("open");
//         changePaddingValue();
        document.body.classList.remove("_lock");
    }
};



/*==========================================================================================================================================================================*/
/* Обработка события "клик" на кнопку выбора города */
if (document.querySelector(".search-cities")) {
    const cityButton = document.querySelector("#city-button");
    cityButton.addEventListener("click", openCities);
};

function openCities(clickPopup = false) {
    const cityList = document.querySelector(".search-cities");

    setTimeout(() => {
        cityList.classList.toggle("open");

        if (!clickPopup) {
            if (window.innerWidth > 479.98) {
                changePaddingValue();
                document.body.classList.toggle("_lock");
            } else {
                if (!document.querySelector(".menu-user.open")) {
                    changePaddingValue();
                    document.body.classList.toggle("_lock");
                }
            }
        }

        if (document.querySelector(".menu-user.open")) {
            document.querySelector(".menu-user").classList.remove("open");
        }
    }, 10);
}



/*==========================================================================================================================================================================*/
/* Обработка события "клик" на кнопку пользователя */
if (document.querySelector(".menu-user")) {
    const userButton = document.querySelector(".user-header__button");
    const userMenu = document.querySelector(".menu-user");
    const closeButton = document.querySelector(".menu-user__close-button");

    userButton.addEventListener("click", function(e) {
        if (document.body.classList.contains("authorized")) {
            userMenu.classList.toggle("open");

            if (document.querySelector(".search-cities.open")) {
                document.querySelector(".search-cities").classList.remove("open");

                if (window.innerWidth > 479.98) {
                    changePaddingValue();
                    document.body.classList.remove("_lock");
                }
            } else if (window.innerWidth < 479.98) {
                changePaddingValue();
                document.body.classList.toggle("_lock");
            }
        }
    });

    closeButton.addEventListener("click", function(e) {
        userMenu.classList.toggle("open");
        changePaddingValue();
        document.body.classList.remove("_lock");
    });
};


/*==========================================================================================================================================================================*/
/* Scroll Header */
const header = document.querySelector(".header[data-scroll]");
if( header ) {
	const headerHeight = Number(header.offsetHeight);
	let scrollPoint, scrollValue, scrollDirection, showPoint, showTimer, timer;
	let scrollTop = window.scrollY;
	scrollPoint = header.dataset.scroll ? header.dataset.scroll : 1;


	/* Позиция header */
	window.addEventListener("DOMContentLoaded", function(e) {
		animateHeaderOnScroll();
		// Если имеется верхний баннер или модалка с рекламой приложения:
		if (document.querySelector(".ad_bg") || document.querySelector(".top_get_app_wrap")) {
			/*
				Режимы фиксации header:
					1) баннер и реклама приложения;
					2) только баннер;
					3) только реклама приложения;
					4) отсутствуют оба.
			*/
			let mode;

			// Получаем режим фиксации header:
			if (document.querySelector(".ad_bg")) {
				mode = document.querySelector(".top_get_app_wrap") ? 1 : 2;
			} else {
				mode = 3;
			}

			// Если имеется модалка с рекламой приложения:
			if (document.querySelector(".top_get_app_wrap")) {
				document.body.classList.add("is-app-top");
				const closeButton = document.querySelector(".get_app_cross");

				if (document.querySelector(".ad_bg")) {
					document.body.classList.add("is-bg-top");
				}

				closeButton.addEventListener("click", function(e) {
					if (document.body.classList.contains("is-bg-top")) {
						mode = 2;
						scrollPoint = window.innerWidth > 720 ? 230 : 100;
					} else {
						mode = 4;
						scrollPoint = 50;
					}

					scrollData[1].closeAppBanner();
				});
			} else {
				document.body.classList.add("is-bg-top");
			}


			// Данные для фиксации header:
			let scrollData = [
				{
					breakpoint: "(max-width: 71.24875em)",
					getScrollPointMatches() {
						return mode === 1 || mode === 2 ? 230 : 50;
					},

					getScrollPointNoMatches() {
						return 50;
					},
				},
				{
					breakpoint: "(max-width: 48.06125em)",
					getScrollPointMatches() {
						return mode === 1 ? 308 : 230;
					},

					getScrollPointNoMatches() {
						return mode === 2 ? 230 : 50;
					},

					// Функция закрытия баннера:
					closeAppBanner() {
						const appBanner = document.querySelector(".top_get_app_wrap");
						if( appBanner ) appBanner.remove();
						document.body.classList.remove("is-app-top");
					}
				},
				{
					breakpoint: "(max-width: 45.06125em)",
					getScrollPointMatches() {
						return mode === 1 ? 178 : 100;
					},

					getScrollPointNoMatches() {
						return mode === 1 ? 308 : 230;
					},
				},
			];


			// Функция создания брэйкпоинтов:
			function createBreakpoints(scrollData) {
				scrollData.forEach((item, index) => {
					const matchMedia = window.matchMedia(item.breakpoint);
					matchMedia.matches ? onChangeScrollPoint(item, matchMedia) : null;

					matchMedia.addEventListener("change", () => {
						if (index === 1 && !matchMedia.matches && (mode === 1 | mode === 3)) {
							mode = document.body.classList.contains("is-bg-top") ? 2 : 4;
							scrollData[index].closeAppBanner();
						}

						onChangeScrollPoint(item, matchMedia);
					});
				})
			}

			// Функция изменения значения точки привязки header:
			function onChangeScrollPoint(item, matchMedia) {
				scrollPoint = matchMedia.matches ? item.getScrollPointMatches() : item.getScrollPointNoMatches();
				console.log( scrollPoint );
			}

			createBreakpoints(scrollData);
		}
	});

	// Функция анимации header при скролле:
	function animateHeaderOnScroll() {
		const cityList = document.querySelector(".search-cities");

		if( cityList.classList.contains("open") ) {
			header.classList.add("header_fixed");
			return;
		}

		if (scrollTop > scrollPoint) {
			!header.classList.contains("scroll") ? header.classList.add("scroll") : null;
			!header.classList.contains("header_fixed") ? header.classList.add("header_fixed") : null;
		} else {
			header.classList.contains("scroll") ? header.classList.remove("scroll") : null;
			header.classList.contains("header_fixed") ? header.classList.remove("header_fixed") : null;
		}
	}


	// Общий обработчик "скролла":
	function handleScroll() {
		scrollTop = window.scrollY;
		clearTimeout(timer);
		scrollDirection = scrollTop < scrollValue ? "up" : "down";
		scrollValue = scrollTop;

		animateHeaderOnScroll();
	}

	window.addEventListener("scroll", function () {
		// Общий обработчик (анимация header):
		handleScroll();
	})

}

/*==========================================================================================================================================================================*/
/* Анимация сердечек */
function createHeart() {
    const button = document.querySelector(".gift-card .nav-header__link");
	if( !button ) return;
    const heart = document.createElement("img");
    heart.setAttribute("src", "/application/data/header4/img/icons/heart.svg");
// 	heart.setAttribute("src", "/application/data/header4/img/icons/snowflake.svg");

    // Устанавливаем случайный размер сердца:
    const size = Math.random() * 15 + 10;                       // Размер от 10px до 25px.
    heart.style.width = size + "px";
    heart.style.height = size + "px";

    // Устанавливаем случайную позицию сердца по оси X:
    const xPosition = Math.random() * (button.clientWidth - size);
    heart.style.left = `calc(40% - ${xPosition}px)`;

    button.appendChild(heart);

    // Запуск анимации:
    animateHeart(heart);
}

function animateHeart(heart) {
    const duration = Math.random() * 5000 + 7000;               // Продолжительность анимации (от 7 до 12 секунд).
    const rotate = Math.random() * 50 + -25;
    const startPosition = -50;                                   // Начальная позиция анимации по оси Y.
    const endPosition = 50;                                    // Конечная позиция анимации по оси Y.

    // Создаем случайную траекторию движения сердца:
    const curve = Math.random() * 350 - 150;
    const keyframes = [
        { transform: `translate(${curve}px, ${endPosition}px) rotate(${rotate}deg)` },
        { transform: `translate(0, ${startPosition}px) rotate(0deg)` },
    ];

    const timing = {
        duration: duration,
        easing: "ease-out",
        fill: "forwards"
    };

    // После завершения анимации удаляем сердце:
    heart.animate(keyframes, timing).onfinish = function() {
        heart.remove();
    };
}

createHeart();

// Создание сердец каждые 1000 мс:
setInterval(createHeart, 1000);



/*==========================================================================================================================================================================*/
/* Функция изменения padding при контентного блока при открытии/закрытии фиксированных элементов */
function changePaddingValue() {
// 	window.addEventListener()
return;

    let paddingRightValue = document.body.classList.contains("_lock") ? 0 : scrollWidth;
    document.body.style.paddingRight = paddingRightValue;

    fixedElements.forEach(elem => {
        elem.style.paddingRight = paddingRightValue;
    });
}



/*==========================================================================================================================================================================*/
/* Spollers */
class Spollers {
    constructor(props, options) {
        this._actionSpoller = (e) => {
            this.onActionSpoller(e);
        };

        // Опции:
        this.startOptions = {
            typeMedia: "max",                                                           // Тип медиа-запроса.
            mediaValue: "",                                                             // Значение для медиа-запроса.
            unitValue: "em",                                                            // Значение единицы измерения для медиа-запроса.
            speed: 500,                                                                 // Скорость анимации раскрытия/скрытия споллеров.
        }
        options ? this.options = {...this.startOptions, ...options} : this.options = this.startOptions;

        // Запуск инициализации споллеров, в зависимости от их типа (обычные или с медиа-запросами):
        !this.options.mediaValue ? this.initSpollers(props) : this.initSpollersMedia(props);
    }


    /*=================================================================================*/
    /* Инициализация споллеров */
    initSpollers(spollersItem) {
        this.spollersItem = spollersItem;
        this.spollersOne = this.spollersItem.hasAttribute("data-one-spoller") ? true : false;
        this.spollersItem.classList.add("spollers-init");
        this.hideSpollerBody = true;
        this.initSpollerBody();
        this.spollersItem.addEventListener("click", this._actionSpoller);
    }


    /*=================================================================================*/
    /* Инициализация споллеров с медиа-запросами */
    initSpollersMedia(spollersItem) {
        this.spollersItem = spollersItem;
        this.spollersOne = this.spollersItem.hasAttribute("data-one-spoller") ? true : false;
        this.mediaQuery = `(${this.options.typeMedia}-width: ${this.options.mediaValue / 16}${this.options.unitValue})`;
        this.matchMedia = window.matchMedia(this.mediaQuery);
        this.matchMedia.matches ? this.initSpollers(spollersItem) : null;

        // Обработка срабатывания брэйкпоинтов:
        this.matchMedia.addListener(function () {
            this.spollersItem.classList.toggle("spollers-init");
            if (this.matchMedia.matches) {
                this.hideSpollerBody = true;
                this.spollersItem.addEventListener("click", this._actionSpoller);
            } else {
                this.hideSpollerBody = false;
                this.spollersItem.removeEventListener("click", this._actionSpoller);
            }
            this.initSpollerBody();
        }.bind(this));
    }


    /*=================================================================================*/
    /* Работа с кнопками споллера */
    initSpollerBody() {
        this.spollerTitles = this.spollersItem.querySelectorAll("[data-spoller]");
        this.spollerID = this.spollersItem.getAttribute("id") ? this.spollersItem.getAttribute("id") : "spollers";
        if (this.spollerTitles) {
            this.spollerTitles.forEach((spollerTitle, index) => {
                this.spollerTitle = spollerTitle;
                this.spollerTitle.setAttribute("id", `${this.spollerID}-${index + 1}`);
                this.controlPanelID = this.spollerTitle.nextElementSibling.getAttribute("id");

                // Если "активация" споллеров:
                if (this.hideSpollerBody) {
                    this.spollerTitle.removeAttribute("tabindex");
                    this.spollerTitle.setAttribute("aria-expanded", "false");
                    this.spollerTitle.setAttribute("aria-controls", `${this.controlPanelID}`);
                    this.spollerTitle.nextElementSibling.style.display = "none";
                    this.spollerTitle.nextElementSibling.setAttribute("aria-labelledby", `${this.spollerID}-${index + 1}`);
                    this.spollerTitle.nextElementSibling.hidden = true;

                // Если "деактивация" споллеров:
                } else {
                    this.spollerTitle.setAttribute("tabindex", "-1");
                    this.spollerTitle.nextElementSibling.style.display = "block";
                    this.spollerTitle.nextElementSibling.hidden = false;
                }
            });
        }
    }


    /*=================================================================================*/
    /* Обработка "клика" по кнопке споллера */
    onActionSpoller(e) {
        if (e.target.hasAttribute("data-spoller") || e.target.closest("[data-spoller]")) {
            this.activeTitle = e.target.hasAttribute("data-spoller") ? e.target : e.target.closest("[data-spoller]");

            if (!this.spollersItem.querySelectorAll("._slide").length) {
                // Вызов метода скрытия контента "неактивных" споллеров, если споллерам задан атрибут data-one-spoller:
                this.spollersOne && this.activeTitle.getAttribute("aria-expanded") === "false"
                    ? this.hideSpollersBody()
                    : null;

                if (this.activeTitle.getAttribute("aria-expanded") === "true") {
                    this.activeTitle.setAttribute("aria-expanded", "false");
                    this.activeTitle.nextElementSibling.setAttribute("hidden", "");
                } else {
                    this.activeTitle.setAttribute("aria-expanded", "true");
                    this.activeTitle.nextElementSibling.removeAttribute("hidden");
                }
                _slideToggle(this.activeTitle.nextElementSibling, this.options.speed);
            }
            e.preventDefault();
        }
    }


    /*=================================================================================*/
    /* Скрытие контента "неактивных" споллеров (если споллерам задан атрибут data-one-spoller) */
    hideSpollersBody() {
        this.currentTitle = this.spollersItem.querySelector("[aria-expanded='true']");
        if (this.currentTitle) {
            this.currentTitle.setAttribute("aria-expanded", "false");
            this.currentTitle.nextElementSibling.setAttribute("hidden", "");
            _slideUp(this.currentTitle.nextElementSibling, this.options.speed);
        }
    }
}



/*==========================================================================================================================================================================*/
/* Запуск конструктора Spollers */
function initSpollers() {
    // Spollers Menu Footer:
    if (document.querySelector("#spollers-menu-footer")) {
        const spollersMenuFooter = document.querySelector("#spollers-menu-footer");
        new Spollers(spollersMenuFooter, {
            mediaValue: "479.98",
            typeMedia: "max",
            speed: 400,
        });
    }
}
initSpollers();



/*==========================================================================================================================================================================*/
/* Работа с попапом "Выбрать город" */
if (document.querySelector(".popup-city")) {
    // "Клик" по кнопке "Другой город" в попапе "Выбрать город":
    const openCitiesButton = document.querySelector(".popup-city__button.button-no");

    openCitiesButton.addEventListener("click", function () {
        openCities(true);
    });
}
