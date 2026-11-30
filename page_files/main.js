//  Глобальные переменные

// Режим отладки
window.debug_mode = false;

// Вывод отладочной информации
function logger(data) {
	if(window.debug_mode) {
		var arr = Array.from(arguments);
		if(arr.length > 1){
			console.log(arr);
		}else{
			console.log(data);
		}
	}
}

// Хак для прыгающего блока с юзером
if(getCookie("head_width")) { $(".header_user_info").css({width:getCookie("head_width")})};

// Открытие блока покупки билета
window.open_rambler_kassa = function(widgetkey, session_ucs_id, rambler_cinema_id, session_rambler_id, movie_type) {

	if(typeof(dataLayer) != 'undefined') dataLayer.push({event: 'openWidget', testGroup: window.ab});

    if(typeof(widget) == 'undefined'){
		if( Array.isArray(app.service.arrPayEvents) ) {
			app.service.arrPayEvents.push(() => {
				if( movie_type == "zhdun" ) {
					widget.initWidget(session_ucs_id, 'zhdun');
				} else {
					widget.initWidget(session_ucs_id);
				}
			});
		}
		return;
	}

	if( movie_type == "zhdun" ) {
		return widget.initWidget(session_ucs_id, 'zhdun');
	}

	return widget.initWidget(session_ucs_id);

    if(!widgetkey) return;
    if(!(session_ucs_id && rambler_cinema_id) && !session_rambler_id) return;

	ticketManager.throwCookie('k_sessionId');
    if(session_rambler_id){
		logger('ticketManager.sessionWithRedirect(' + widgetkey + ', ' + session_rambler_id + ');');
        ticketManager.sessionWithRedirect(widgetkey, session_rambler_id);
    }else{
		logger('ticketManager.sourceSession(' + widgetkey + ', ' + session_ucs_id + ', ' + rambler_cinema_id + ');');
        ticketManager.sourceSession(widgetkey, session_ucs_id, rambler_cinema_id);
    }

};

// Функция создания куки
function createCookie(name, value, days) {
    var expires = "", date = new Date();
    if (days) {
        date.setTime(date.getTime()+(days*86400000));
        expires = "; expires="+date.toGMTString();
    }
    document.cookie = name+"="+value+expires+"; path=/";
}
function createCookieMinutes(name, value, minutes) {
    var expires = "", date = new Date();
    if (minutes) {
        date.setTime(date.getTime()+(minutes * 60000));
        expires = "; expires="+date.toGMTString();
    }
    document.cookie = name+"="+value+expires+"; path=/";
}


// Функция получения куки
function getCookie(name) {
    var value = "; " + document.cookie,
        parts = value.split("; " + name + "=");
    if (parts.length == 2) return parts.pop().split(";").shift();
}


// Чек мобильных браузеров
window.mobileAndTabletcheck = function() {
    var check = false;
    (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
    return check;
};

// Получение GET параметров
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
};

function getUrlParametersAll(name) {

    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)', 'g');
	var results = [];

	if(location.search){
		for(var tmp of location.search.matchAll(regex)) {
			if(tmp[1]) results.push(tmp[1]);
		}
	}
	return results;
};

// Вылидация email
function validateEmail(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}


function modalOpen(hash) {
	if ($("[data-auth]").hasClass("modal-open")) {
		modalClose();
		setTimeout(() => {
			$(hash).addClass("modal-open");
		}, 100);
	} else {
		$(hash).addClass("modal-open");
	}
}

function modalClose() {
	const modalOpen = $("[data-auth].modal-open");
	modalOpen.removeClass("modal-open");
}


// Main application Первая(основная) страница (большая часть функций тут!!!)
var app = {
    viewportWidth: 1140,
    worker_state: true,
    geo_wait_status: true,
    is_mobile_agent: false,
	globals: {},
	kt_session_storage: (sessionStorage ? sessionStorage : (localStorage ? localStorage : false)),


    init : function() {
        if($(".mobile_content").length >= 1) app.is_mobile_agent = true;


        $(document).on('click', 'div.buy_seance,a.buy_seance,button.buy_seance', function(e){
        	
        	console.log('a.buy_seance clicked ', );
        	
            e.preventDefault();

			if($(this).data('href')) {
				if($(this).data('href') == 'https://t.me/summer_cube_bot') {
					app.ShowMuzeonPopupFree('https://t.me/summer_cube_bot');
				} else {
					window.open($(this).data('href'));
				}
				return;
			}

            var session_ucs_id = $(this).data('id');
            var widgetkey = $(this).data('wk');
            var rambler_cinema_id = $(this).data('r-id');
            var rambler_seance_id = $(this).data('r-seance-id');
			var movie_type = $(this).data('movie-type');

			if( $(this).data('movie-code') == "zhdun" ) {
				movie_type = "zhdun";
			}

			var newGtmBuyListName = $(this).closest('[data-gtm-ga4-list]').data('gtm-ga4-list-name');
			if(newGtmBuyListName) { app.globals.gtm_buy_list_name = newGtmBuyListName; }

            window.open_rambler_kassa(widgetkey, session_ucs_id, rambler_cinema_id, rambler_seance_id, movie_type);

        });


		$(document).on('click', '.shedule_session', function(e){
			if($(this).attr('href')) {
				if($(this).attr('href') == 'https://t.me/summer_cube_bot') {
					e.preventDefault();
					app.ShowMuzeonPopupFree('https://t.me/summer_cube_bot');
				}

			}
			var newGtmBuyListName = $(this).closest('[data-gtm-ga4-list]').data('gtm-ga4-list-name');
			if(newGtmBuyListName) app.globals.gtm_buy_list_name = newGtmBuyListName;
		});

        this.viewportWidth = $(window).width();

        // слайдер на главной
        this.init_slider();
        this.init_slider_owl();

        this.init_tabs();
		this.init_alert_events();
		this.delayedGtm();
// 		this.initMobileAppAdv(); // скрываем на время показа анимационных баннеров




        this.shedule_click(); // в расписнии кинотеатра во вкладке "по времени" обрабатывает клики по линии с сеансом


        if($(".shedule_filters").length > 0)
            this.init_shedule_filters();

		if($(".kinoteka_filters").length > 0)
            this.init_kinoteka_filters();

        // Get user data from rambler
        if(typeof(auth) != 'undefined') this.auth.init();


		// Отображает по клику список фильмов в кинотеатре при клике на страние списка кинотеатров. Отключено в настоящий момент
		this.init_cinema_toggle();


		this.init_main_page_more_movies();

		this.init_cinemas();

        if($("#js_single_cinema_date").length > 0)
            this.init_single_cinema();

        if($(".wrap9 .cinema").length > 0)
            this.init_single_cinema2();

		if($(".wrap8.js_cinemas_list2").length > 0)
            this.init_cinemas_list2();

        if($(".js_simple_calendar").length > 0)
            this.init_simple_calendar();


        if($("#js_single_movie_date").length > 0){
            this.init_single_movie(false); // инициализируем карточку фильма полностью
        }else if($('.single_movie_card').length > 0){
            this.init_single_movie(true); // инициализируем карточку фильма для театра не полностью (только GTM-события)
        }

        if($(".js_change_content_url").length > 0)
            this.init_change_content_url();

        if($(".js_hide_content").length > 0)
            this.init_change_content();


        if($("#feedback_form").length > 0)
            this.init_feedback_form();

		if($("#franchising_form").length > 0)
            this.init_franchising_form();

		if($(".faq_block:not(.activated)").length > 0) {
			$(this).addClass('activated');
			app.init_responsive_tabs(); // используется на странице /bonus/faq/
		}

        this.geo.init();
        this.ad.init();    //Вывод Баннера
        this.local_ad.init();    //Локальные баннеры
		this.schedule_banners.init();    //баннеры в расписании

		var pthis = this;
		document.addEventListener('schedule_banners_reloaded', function(){
			pthis.schedule_banners.init();
		});

        this.init_common_features();
        this.attached_schedule.init();
		this.attached_forms.init();

        if(typeof(page_init) == 'function') page_init();

		this.service.init();
        this.ecommerce.init();
		this.premiere.init();


		// Обработка событий закрытия попапов при клике на документ
// 		this.common_click_events.init();

		// Обработка прилипания меню форматов
		this.scrollObjects.init();

    }, // init

    // рекламная сетка Rambler
    ad: {

        init : function () {
			app.ad.show_index_right_banner();
			app.ad.set_top_banner_empty_branding();
        },



        set_top_banner_empty_branding: function(){
			// пока отменяем баннеры по умолчанию
			var self_pointer = this;
			if(!$('body').hasClass('error_page')) $("body").addClass("empty_branding");
			$('.ad_bg').on('click', function(){
				var pth = $(this);
				var calc_link = '';
				var calc_text = '';

				if(pth.data('link-1600x900')){
					calc_text = pth.data('branding-text-1600x900');
					calc_link = pth.data('link-1600x900');
				}

				if(window.matchMedia("(max-width: 1139px)").matches){
					if(pth.data('link-1139x230')){
						calc_text = pth.data('branding-text-1139x230');
						calc_link = pth.data('link-1139x230');
					}
				}

				if(window.matchMedia("(max-width: 900px)").matches){
					if(pth.data('link-900x230')){
						calc_text = pth.data('branding-text-900x230');
						calc_link = pth.data('link-900x230');
					}
				}
				if(window.matchMedia("(max-width: 720px)").matches){
					if(pth.data('link-720x100')){
						calc_text = pth.data('branding-text-720x100');
						calc_link = pth.data('link-720x100');
					}
				}

				if(window.matchMedia("(max-width: 500px)").matches){
					if(pth.data('link-500x100')){
						calc_text = pth.data('branding-text-500x100');
						calc_link = pth.data('link-500x100');
					}
				}

				if(calc_text) self_pointer.top_banner_click_gtm_event(calc_text);
				if(calc_link) {
					window.open(calc_link, "_self", "noreferrer=1");
				}

			});
        },
		top_banner_click_gtm_event: function(branding_text){
			app.delayGtm({
				"event": "ecommerce_promoclick",
				"ecommerce": {
					"promoClick": {
						"promotions": [{
							"id": "block_pad_top",
							"name": "Брендинг - " + branding_text,
							"position": 1
						}]
					}
				}
			});

		},
        show_index_right_banner: function () {
			if($("#block_pad_id_516607631_516606553").length > 0){
				$.ajax({
					type: "GET",
					async: true,
					url: "/bn/",
					data: {city_id: window.city_id ? window.city_id : ''},
					dataType: "json"
				}).done(function(banner){
					if(banner.picture)
						$("#block_pad_id_516607631_516606553").html('<a rel="noreferrer" target="_blank" href="' + (banner.link ? banner.link : '') + '"><img src="' + banner.picture + '"></a>');
				});
			}
		},

    }, //ad

    // Авторизация и работа с программой лояльнрости
    auth : {
		init: async function () {
			// var u_data = auth.getUserDetails();
			// app.auth.init_user_block(u_data);
			let u_data = {
				islogged: false,
				email: "",
				phone: "",
				sessionId : ""
			};
			if(await isAuthSberIdUser()) {
				u_data = {
					islogged: true,
					sessionId: getCookie("k_sessionId"),
					phone: getCookie("k_sessionPhone"),
					avatar: getCookie("k_sessionAvatar"),
				};
				app.auth.init_user_block(u_data);
			}


			if(window.page_type && window.page_type[0] == "bonus") {
				$.ajax({
					type: "GET",
					async: true,
					url: "/bonus/" + (window.page_type[1] == "status" ? "" : window.page_type[1] + "/") + "?ajax=1&SessionId=" + ((u_data && u_data.sessionId) ? u_data.sessionId : ""),
					dataType: "json"
				}).done(function(data) {

					console.log('ajax reply data: ', data);
					// return;

					if(data.need_relogin){
						console.log('TYPE 1', );
						auth.logoutUser('noreload'); // Разлогиниваем
						app.auth.init_user_block(false);  // обнуляем блок авторизации
						auth.loginUser(); // Вызываем окно авторизации
// 						return;
					}
					//
					if(typeof data == "object" && data.hasOwnProperty("request_data") && (!data.request_data.error || data.status != 0)) {

						console.log('TYPE 2', );
						$("#lk_content").html(data.content);
						app.lk_events();
						if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();

						// If status == 2 (User need new card)
						if (data.status == 2) app.auth.start_card_session(data);
					}
					// Если ошибка ответа
					else {
						console.log('TYPE 3', );
						var error_msg = "";
						if(	data.hasOwnProperty("request_data") &&
							data.request_data.hasOwnProperty("error") &&
							data.request_data.error.message
						) {
							error_msg += data.request_data.error.message;
							// Если ошибка не про авторизацию (требуется подтверждение через email), то разлогиневаем, иначе - выводим ее
							if (data.request_data.error.code != 1631){
								console.log('Auth error, do redirect to /bonus page', );
		      					auth.createCookie("k_sessionId", "");
		      					location.href="/bonus/";
	      					}
      						// дальше идет блок в WebSocket получающий уведомление об авторизации
      						{

      						}

						}
						$("#lk_content").html(`

							<div style="display: flex; flex-flow: column; align-items: center; padding-top: 50px;">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 83 83" width="83px" height="83px" class="" style="fill:#6C1CFF;" >
						            <path d="M41.5 48.95a6.66 6.66 0 01-6.65-6.65v-19a6.65 6.65 0 0113.3 0v19a6.66 6.66 0 01-6.65 6.65zm0-30a4.36 4.36 0 00-4.35 4.35v19a4.35 4.35 0 008.7 0v-19a4.35 4.35 0 00-4.35-4.35zm0 47.94a6.65 6.65 0 116.65-6.65 6.66 6.66 0 01-6.65 6.65zm0-11a4.35 4.35 0 104.35 4.35 4.35 4.35 0 00-4.35-4.35z"></path>
						            <path d="M41.5 0A41.5 41.5 0 1083 41.5 41.5 41.5 0 0041.5 0zm0 80.7a39.2 39.2 0 1139.2-39.2 39.24 39.24 0 01-39.2 39.2z"></path>
						            <path d="M70.8 58.89a1.15 1.15 0 01-1-1.71 32.27 32.27 0 004.05-15.69A1.15 1.15 0 0175 40.35a1.15 1.15 0 011.15 1.15 34.57 34.57 0 01-4.34 16.81 1.15 1.15 0 01-1.01.58zM8 42.65a1.15 1.15 0 01-1.15-1.15 34.5 34.5 0 014.86-17.71 1.161 1.161 0 012 1.18 32.21 32.21 0 00-4.56 16.52A1.15 1.15 0 018 42.65z"></path>
						        </svg>
								<p class='preloader' style="margin: 30px 200px 150px;    width: 80%;" >${error_msg}</p>
							</div>

							<script>
								var pingerInterval = false; // ping timeout id
								var openedState = false; // флаг открытия сокета

							    var host = 'wss://kinoteatr.ru/aws/';
							    var socket = new WebSocket(host);

							    // событие получения сообщения
							    socket.onmessage = function(e) {

							        // если все хорошо - перегружаем страницу
							        if (e.data == "auth complete"){
							        	// alert("Complete");
							        	location.reload();
							        }

							    };

							    socket.onopen = function (event) {
									openedState = true;
									socket.send(getCookie('k_sessionMail'));

									pingerInterval = setInterval(() => {if(openedState) socket.send('PING'); }, 30000);
							    };

								socket.onclose = function() {
									openedState = false;
									if(pingerInterval){ // отключаем пинговалку, закрываем сокет
										clearInterval(pingerInterval);
										pingerInterval = false;
									}

								}



							</script>


							`);



					}
				});

			}
		},





		// отвечает за иконку в верхнем блоке
        init_user_block: function(data) {
            logger('init_user_block', data);

            // Если не зарегистрирован

            if(!data.islogged){
            	app.bottom.bCheckAuthFlag = true;
            	app.bottom.bUserUnregisteredFlag = true;

            	setTimeout(function(){app.bottom.wantToBannerShow()}, 0);
            } // Попытка отобразить баннер "Получай Бонусы уже с первой покупки"


            // новый вариант обработки авторизации
			if(data != null && typeof data == "object" && data.islogged) {
				$('body').addClass('authorized');
				let phone = data.phone;
				if(phone) {
					phone = phone.replace(/[^\d]*/g, '');
					if(phone.indexOf('7') == 0 || phone.indexOf('8') == 0 ) {
						phone = phone.substr(1);
					}
					phone = "+7 (" + phone.substr(0,3) + ") " + phone.substr(3, 3) + "-" + phone.substr(6);
				}
				$('.menu-user__mail').text( phone || "нет данных" );
			} else {
				$('body').removeClass('authorized');
			}
			//  конец: новый вариант обработки авторизации


        },

        start_card_session : function(data) {
            // Start popup logics
            if(data.status == 2 && data.hasOwnProperty("request_data") && data.request_data.cardStatus == 2) {
                // Есть неактивированная новая
                app.auth.init_card_popup(data, "activate", false, "");
            } else if(data.status == 2 && data.hasOwnProperty("request_data") && data.request_data.cardStatus == 1) {
                // Есть карта старого образца
                app.auth.init_card_popup(data, "main", false, "");
            } else {
                // Нет карты
                /* Если нужно аключить логику joinOldCard, то нужно:
                    заменить #1 на #2 (заменить main на old)
                */

                app.auth.init_card_popup(data, "main", false, "");   //   #1
                //app.auth.init_card_popup(data, "old", false, "");  //   #2
            }
        },

        // Всплывашка по картам лояльности
        init_card_popup  : function (data, type, error_flag, back_state) {
            // Init join/create card popup
            switch(type) {

                case "old":
                    $("#card_popup").remove();

                        var popup = app.auth.card_template_generator(
                            "У Вас есть карта «Киностатус» или «Территория кино» старого образца? Пожалуйста, введите номер карты: " +  "<div id='old_group' class='input_group " + (error_flag ? "input_error" : "")+ "'>" +
                            "<span class='sub_title'>Пинкод карты</span>" +
                            "<input class='lined_input' style='text-align: center;' type='text' id='popup_num' placeholder='xxxxxxxxxxxxxxxx'>" +
                            "</div><br>",
                            false,
                            '',
                            "<a class='sub_btn sub_blue' id='card_popup_old_join'>Перенести баллы с карты старой программы лояльности</a>" +
                            "<a class='sub_btn sub_blue' id='card_popup_next' >У меня нет карты старой программы лояльности</a>",
                            false,
                            false);

                        $("body").append(popup);
                        $.fancybox.open({
                            src  : '#card_popup',
                            type : 'inline',
                        });

                        $("#card_popup_next").on("click", function () {
                            app.auth.init_card_popup(data, "main", false, "");
                        });

                        $("#card_popup_old_join").on("click", function () {

                            $.ajax({
                                type: "GET",
                                // url: "/bonus/JoinOldCard/?rsxid=" + (window.user_rsxid ? window.user_rsxid : "") + "&number=" + $("#popup_num").val() ,
                                url: "/bonus/JoinOldCard/?SessionId=" + auth.getUserSession() + "&number=" + $("#popup_num").val() ,
                                dataType: "json"
                            }).done(function (data) {
                                if (data.status && data.hasOwnProperty("data") && data.data.status == 3) {
                                    $("#popup_num").remove();
                                    $("#card_popup_join").remove();
                                    $("#card_popup_create").remove();
                                    var next_btn = $("<a class='sub_btn sub_blue' id='card_popup_next' style='opacity: 0.3;'>Получить новую карту</a>");

                                    $("#card_popup_next").on("click", function () {
                                        app.auth.init_card_popup(data, "main", false, "");
                                    });

                                    $("#card_popup .popup_content").append()
                                } else if(data.status && data.hasOwnProperty("data") && data.data.message) {
                                    $("#old_group").addClass("input_error");
                                    $("#old_group .sub_title").html(data.data.message);
                                } else {
                                    $("#old_group").addClass("input_error");
                                    $("#old_group .sub_title").html("Ошибка");
                                }
                            }).fail(function () {
                                $("#old_group").addClass("input_error");
                                $("#old_group .sub_title").html("Ошибка");
                            });

                        });
                    break;


                case "main":

                    window.user_card_popup_block = false;

                    if(data.hasOwnProperty("request_data") && data.request_data.cardNumber) {
                        window.activate_popup_card_number = window.activate_popup_card_number ? window.activate_popup_card_number : data.request_data.cardNumber;
                        window.user_card_popup_block = true;
                        window.activate_popup_category = window.activate_popup_category ? window.activate_popup_category : data.request_data.Category;
                    }

                    var error_message = "";
                    var popup = {},
                        prefix_text = "";

                    if(data.hasOwnProperty("request_data") && data.request_data.cardNumber || window.user_card_popup_block) {
                        prefix_text += "<p>Вы являетесь владельцем карты " +
                            (window.activate_popup_category ? window.activate_popup_category : "?") + " № " +
                            (window.activate_popup_card_number ? window.activate_popup_card_number : "?") +
                            ". Баллы будут перенесены.</p>"
                    }

                    // Check if card popup open
                    if ($("#card_popup.fancybox-content").closest(".fancybox-slide").length <= 0) {
                        $("#card_popup").remove();

                        popup = app.auth.card_template_generator(
                            prefix_text + "У вас уже есть карта новой программы лояльности? Активируйте её, чтобы тратить накопленные бонусы",
                            false,
                            '/application/data/images/form_card.png',
                            "<a class='sub_btn sub_red' id='card_popup_join' style='opacity: 0.3;  margin-bottom: 5px;'>Активировать пластиковую карту</a>" +
                            "<a class='sub_btn sub_red' id='card_popup_create' style='opacity: 0.3;'>Выпустить виртуальную карту</a>",
                            false,
                            true);

                        $("body").append(popup);
                        $.fancybox.open({
                            src  : '#card_popup',
                            type : 'inline',
                        });
                    } else {
                        popup = $("#card_popup");
                        popup.find(".popup_content").html(
                            app.auth.card_template_content(
                                prefix_text + "У вас уже есть карта новой программы лояльности? Активируйте ее, чтобы тратить накопленные бонусы.",
                                false,
                                '/application/data/images/form_card.png',
                                "<a class='sub_btn sub_red' id='card_popup_join' style='opacity: 0.3; margin-bottom: 5px;'>Активировать пластиковую карту</a>" +
                                "<a class='sub_btn sub_red' id='card_popup_create' style='opacity: 0.3;'>Выпустить виртуальную карту</a>",
                                false,
                                true)
                        );
                    };

                    window.dataLayer.push({
                      event: "trackEvent",
                      eventCategory: "loyalty",
                      eventAction: "open",
                      eventLabel: "widgetPlasticCard"
                    });


                    popup.find("#rule_accept").change(function () {
                        if($("#rule_accept").prop("checked")) {
                            $("#card_popup_create").css({'opacity':'1'});
                            $("#card_popup_join").css({'opacity':'1'});
                        } else {
                            $("#card_popup_create").css({'opacity':'0.3'});
                            $("#card_popup_join").css({'opacity':'0.3'});
                        }
                    });

                    // Create new card click event
                    popup.find("#card_popup_create").click(function () {
                        if($("#rule_accept").prop("checked")) {

                        	window.dataLayer.push({
                        	  event: "trackEvent",
                        	  eventCategory: "loyalty",
                        	  eventAction: "click",
                        	  eventLabel: "releasePlasticCard"
                        	});

                            $.ajax({
                                type: "GET",
                                // url: "/bonus/GiveCard/?rsxid=" + (window.user_rsxid ? window.user_rsxid : ""),
                                url: "/bonus/GiveCard/?SessionId=" + auth.getUserSession(),
                                dataType: "json"
                            }).done(function (data) {
                                if (data.status && data.hasOwnProperty("data") && data.data.status == 3) {
                                    app.auth.init_card_popup(data, "create", false, "main");
                                } else {
                                    app.auth.init_card_popup(data, "error", false, "main");
                                }
                            });

                        }
                    });

                    // Join card click event
                    popup.find("#card_popup_join").click(function () {
                        if($("#rule_accept").prop("checked")) {

                            window.dataLayer.push({
                              event: "trackEvent",
                              eventCategory: "loyalty",
                              eventAction: "click",
                              eventLabel: "activatePlasticCard"
                            });

                            app.auth.init_card_popup({}, "join", false, "main");
                        }
                    });
                    break;


                case "cardinfo":
                    $("#card_popup").remove();

                    popup = app.auth.card_template_generator(
                        "Вы являетесь владельцем карты " + (data.request_data.Type ? data.request_data.Type : "?") + " № " + (data.request_data.cardNumber ? data.request_data.cardNumber : "?") + ". Чтобы перейти на новую программу лояльности." +
                        "Нажимая кнопку \"продолжить\" Вы соглашаетесь с условиями программы лояльности \"Территория Кино\"",
                        false,
                        '/application/data/images/card_popup.png',
                        "<a class='sub_btn sub_blue' id='card_popup_next'>Продолжить</a>",
                        false);

                    $("body").append(popup);
                    $.fancybox.open({
                        src  : '#card_popup',
                        type : 'inline',
                    });

                    // Join card click event
                    popup.find("#card_popup_next").click(function () {
                        app.auth.init_card_popup({}, "main", false, "");
                    });
                    break;

                case "create":
                    // Создана виртуальная карта, всё ок, можно только закрыть
                    $("#card_popup").find(".popup_content").html("<p class='popup_header'>Добро пожаловать в программу лояльности «Бонус»!</p>" +
                        "<p>Вам выпущена виртуальная карта. Для накопления или списания бонусов на сайте должен быть выполнен вход в личный кабинет." +
                        " В кассах кинотеатра используйте штрих-код карты.</p>" +
                        "<div class='card_popup_image'><img src='/application/data/images/form_card.png'></div>" +
                        "<a id='popup_close' class='sub_btn sub_blue'>Закрыть</a>");

                    $("#card_popup #popup_close, #card_popup .popup_close, .fancybox-close-small").on("click", function () {

                        window.dataLayer.push({
                          event: "trackEvent",
                          eventCategory: "loyalty",
                          eventAction: "ready",
                          eventLabel: "releasePlasticCard"
                        });

                        // Reload page if create card is successful
                        window.location.reload();
                    });
                    break;

                case "join_end":
                    // Создана виртуальная карта, всё ок, можно только закрыть
                    $("#card_popup").find(".popup_content").html("<p class='popup_header'>Добро пожаловать в программу лояльности «Бонус»!</p>" +
                        "<p>Ваша карта активирована. Для накопления или списания бонусов на сайте должен быть выполнен вход в личный кабинет. В кассах кинотеатра используйте штрих-код карты.</p>" +
                        "<div class='card_popup_image'><img src='/application/data/images/form_card.png'></div>" +
                        "<a id='popup_close' class='sub_btn sub_blue'>Закрыть</a>");

                    $("#card_popup #popup_close, #card_popup .popup_close, .fancybox-close-small").on("click", function () {
                        // Reload page if create card is successful
                        window.location.reload();
                    });
                    break;

                case "join":
                    var error_message = "";
                    // Init top user wrapper
                    if(error_flag) {
                        error_message = data.hasOwnProperty("request_data") ? (data.request_data.hasOwnProperty("error") ? data.request_data.error.message : "При выполнении действия что-то пошло не так. Обратитесь в службу поддержки или попробуйте выполнить действие повторно.") : (data.hasOwnProperty("error") ? data.error.message : "При выполнении действия что-то пошло не так. Обратитесь в службу поддержки или попробуйте выполнить действие повторно.");
                    }

                    $("#card_popup").find(".popup_content").html("<p>Введите данные карты</p>" +
                        "<div class='card_popup_image'><img src='/application/data/images/form_card.png'></div>" +
                        "<div class='input_group " + (error_flag ? "input_error" : "")+ "'>" +
                        "<span class='sub_title'>Номер бонусной карты (16 цифр, на обороте)</span>" +
                        "964301 <input style='width: auto;' class='lined_input' type='text' id='popup_num' placeholder='xxxxxxxxxx'>" +
                        "</div>" +
                        "<div class='input_group " + (error_flag ? "input_error" : "")+ "'>" +
                        "<span class='sub_title'>Пинкод карты</span>" +
                        "<input class='lined_input' style='text-align: center;' type='text' id='popup_pin' placeholder='xxxx'>" +
                        "</div><br>" +
                        (error_message != "" ? "<p style='color:red;'>" + error_message + "</p>" : "") +
                        "<a id='popup_back' class='cpopup_back'></a><a id='popup_join_end' class='sub_btn sub_red'>Готово</a>");

                    // Init back click event
                    $("#card_popup").find("#popup_back").on("click", function () {
                        app.auth.init_card_popup({}, "main", false, "main");
                    });

                    // Init confirm join click event
                    $("#card_popup").find("#popup_join_end").on("click", function () {
                        if($("#popup_pin").val().length == 4 && $("#popup_num").val().length == 10) {

                            $.ajax({
                                type: "GET",
                                // url: "/bonus/JoinCard/?cardNumber=964301" + $("#popup_num").val() + "&cardPin=" + $("#popup_pin").val() + "&rsxid=" + (window.user_rsxid ? window.user_rsxid : ""),
                                url: "/bonus/JoinCard/?cardNumber=964301" + $("#popup_num").val() + "&cardPin=" + $("#popup_pin").val() + "&SessionId=" + auth.getUserSession(),
                                dataType: "json"
                            }).done(function (data) {

                                window.dataLayer.push({
                                  event: "trackEvent",
                                  eventCategory: "loyalty",
                                  eventAction: "ready",
                                  eventLabel: "activatePlasticCard"
                                });

                                if (data.status && data.hasOwnProperty("data") && data.data.status == 3) {

                                    app.auth.init_card_popup(data, "join_end", false, "join");
                                } else {
                                    app.auth.init_card_popup(data, "join", true, "main");
                                }
                            });


                        } else {
                            if($("#popup_pin").val().length != 4) {
                                $("#popup_pin").closest(".input_group").addClass("input_error");
                                $("#popup_pin").closest(".input_group").find(".sub_title").html("PIN должен быть длиной в 4 символа");
                            }

                            if($("#popup_num").val().length != 10) {
                                $("#popup_num").closest(".input_group").addClass("input_error");
                                $("#popup_num").closest(".input_group").find(".sub_title").html("Номер должен быть длиной в 10 символа");
                            }
                        }
                    });
                    break;


                case "activate":
                    // Generate activate card popup
                    window.activate_popup_card_number = window.activate_popup_card_number ? window.activate_popup_card_number : data.request_data.cardNumber;
                    window.activate_popup_category = window.activate_popup_category ? window.activate_popup_category : data.request_data.Category;
                    var error_message = "";

                    if(error_flag) {
                        error_message = data.hasOwnProperty("request_data") ? (data.request_data.hasOwnProperty("error") ? data.request_data.error.message : "При выполнении действия что-то пошло не так. Обратитесь в службу поддержки или попробуйте выполнить действие повторно.") : (data.hasOwnProperty("error") ? data.error.message : "При выполнении действия что-то пошло не так. Обратитесь в службу поддержки или попробуйте выполнить действие повторно.");
                    }

                    var popup_content = "<p>Вы являетесь владельцем карты " +
                        (window.activate_popup_category ? window.activate_popup_category : "?") + " № " +
                        (window.activate_popup_card_number ? window.activate_popup_card_number : "?") +
                        ". Для активации введите PIN.</p>" +
                        "<div class='card_popup_image'><img src='/application/data/images/form_card.png'></div>" +
                        "<div class='input_group " + (error_flag ? "input_error" : "") + "'>" +
                        "<span class='sub_title'>Номер бонусной карты (16 цифр, на обороте)</span>" +
                        "<span id='popup_num' data-val='" + window.activate_popup_card_number + "'>" + window.activate_popup_card_number + "</span> " +
                        "</div>" +
                        "<div class='input_group " + (error_flag ? "input_error" : "") + "'>" +
                        "<span class='sub_title'>Пинкод карты</span>" +
                        "<input class='lined_input' type='text' id='popup_pin' style='text-align: center' placeholder='xxxx'>" +
                        "</div><br>" +
                        (error_message != "" ? "<p style='color:red;'>" + error_message + "</p>" : "") +
                        "<a id='popup_join_end' class='sub_btn sub_blue'>Готово</a>";

                    if ($("#card_popup.fancybox-content").closest(".fancybox-slide").length <= 0) {
                        $("#card_popup").remove();
                        var popup = $("<div id='card_popup' style='display: none;' class=" +
                            "'cpopup'><div class='popup_content'>" + popup_content + "</div><div class='popup_layer popup_close'></div></div>");

                        // Add popup and init fancybox
                        $("body").append(popup);
                        $.fancybox.open({
                            src: '#card_popup',
                            type: 'inline',
                        });
                    } else {
                        popup = $("#card_popup");
                        popup.find(".popup_content").html(popup_content);
                    }

                    // Init confirm join click event
                    $("#card_popup").find("#popup_join_end").on("click", function () {
                        if($("#popup_pin").val().length == 4) {

                            $.ajax({
                                type: "GET",
                                // url: "/bonus/ActivateCard/?cardNumber=" + $("#popup_num").attr("data-val") + "&cardPin=" + $("#popup_pin").val() + "&rsxid=" + (window.user_rsxid ? window.user_rsxid : ""),
                                url: "/bonus/ActivateCard/?cardNumber=" + $("#popup_num").attr("data-val") + "&cardPin=" + $("#popup_pin").val() + "&SessionId=" + auth.getUserSession(),
                                dataType: "json"
                            }).done(function (data) {

                            	window.dataLayer.push({
                            	  event: "trackEvent",
                            	  eventCategory: "loyalty",
                            	  eventAction: "ready",
                            	  eventLabel: "activatePlasticCard"
                            	});

                                if (data.status && data.data.status == 3) {
                                    app.auth.init_card_popup(data, "activate_end", false, "activate");
                                } else if(data.status) {
                                    app.auth.init_card_popup(data, "activate", true, "activate");
                                } else {
                                    app.auth.init_card_popup(data, "error", true, "activate");
                                }
                            });

                        } else {
                            $("#popup_pin").closest(".input_group").addClass("input_error");
                            $("#popup_pin").closest(".input_group").find(".sub_title").html("PIN должен быть длиной в 4 символа");
                        }
                    });
                    break;


                case "activate_end":
                    // Создана виртуальная карта, всё ок, можно только закрыть
                    $("#card_popup").find(".popup_content").html("<p class='popup_header'>Карта активирована успешно!</p>" +
                        "<p>Для накопления или списания баллов должен быть выполнен вход в личный кабинет. " +
                        "На кассе кинотеатра используйте штрих-код карты.</p>" +
                        "<div class='card_popup_image'><img src='/application/data/images/form_card.png'></div>" +
                        "<a id='popup_close' class='sub_btn sub_blue'>Закрыть</a>");

                    $("#card_popup #popup_close, #card_popup .popup_close, .fancybox-close-small").on("click", function () {
                        // Reload page if create card is successful
                        window.location.reload();
                    });
                    break;


                case "error":
                    var error_message = data.hasOwnProperty("request_data") ? (data.request_data.hasOwnProperty("error") ? data.request_data.error.message : "При выполнении действия что-то пошло не так. Обратитесь в службу поддержки или попробуйте выполнить действие повторно.") : (data.hasOwnProperty("error") ? data.error.message : "При выполнении действия что-то пошло не так. Обратитесь в службу поддержки или попробуйте выполнить действие повторно.");
                    // If operation with card failed
                    $("#card_popup").find(".popup_content").html("<p class='popup_header'>Ошибка!</p>" +
                        "<p>" + error_message + "</p>" +
                        "<a id='popup_back' class='cpopup_back'></a><a id='popup_close' class='sub_btn sub_blue'>Закрыть</a>").promise().done(function(){
                    });

                    $("#card_popup").find("#popup_close").on("click", function () {
                        $.fancybox.close();
                        $("#card_popup").remove();
                    });

                    $("#card_popup").find("#popup_back").on("click", function () {
                        app.auth.init_card_popup({}, back_state, false, back_state);
                    });

                    break;
            }
        }, // init_card_popup



        card_template_generator: function(text, header, image, buttons, ret_flag, confirm) {
            var content = '<div id="card_popup" style="display: none;" class="cpopup"><div class="popup_content">';

            if(header) content 	+= "<p class='popup_header'>" + header + "</p>";
            if(text) content 		+= "<p>" + text + "</p>";
            if(image) content 	+= "<div class='card_popup_image'><img src='" + image + "'></div>";
            if(confirm) content 	+= '<label class="checkbox-container" for="rule_accept">' +
                    						'<input type="checkbox" id="rule_accept"><span class="checkmark"></span>' +
                    						'я принимаю <a href="/application/data/rules.pdf" target="_blank">' +
                    						'правила и условия программы лояльности</a> и даю своё ' +
                    						'<a href="/application/data/accept.pdf" target="_blank">' +
                    						'согласие на обработку персональных данных</a>' +
                							'</label>';

            if(buttons) content += buttons;
            if(ret_flag) content += "<a id='popup_back' class='cpopup_back'></a>";

            return $(content + '</div><div class="popup_layer popup_close"></div></div>');

        },


        card_template_content: function(text, header, image, buttons, ret_flag, confirm) {
            var content = '';

            if(header) content += "<p class='popup_header'>" + header + "</p>";
            if(text) content += "<p>" + text + "</p>";
            if(image) content += "<div class='card_popup_image'><img src='" + image + "'></div>";
            if(confirm) content 	+= '<label class="checkbox-container" for="rule_accept">' +
                    						'<input type="checkbox" id="rule_accept"><span class="checkmark"></span>' +
                    						'я принимаю <a href="/application/data/rules.pdf" target="_blank">' +
                    						'правила и условия программы лояльности</a> и даю своё ' +
                    						'<a href="/application/data/accept.pdf" target="_blank">' +
                    						'согласие на обработку персональных данных</a>' +
                							'</label>';


            if(buttons) content += buttons;
            if(ret_flag) content += "<a id='popup_back' class='cpopup_back'></a>";

            return content;
        },


    },


    // события Личного кабинета
    lk_events : function () {

        // подгружаем barcode на странице: статус и абонемент
        if((window.page_type[1] == "status") || (window.page_type[1] == "abonement")) {
            $.getScript("/application/data/js/JsBarcode.code128.min.js", function () {
                // JsBarcode("#barcode").init();
                if(typeof(DrawJSBarcode) != 'undefined') DrawJSBarcode(); // отрисовываем карту. Фукнция должна быть на каждой странице
            });
        };



        // Инициализаци блоков личного кабинета при асинхронной загрузке контента
        $("#lk_content .js-register").on("click", function () {
            app.generate_iframe_popup_login();
        });

        $("#lk_content .js-login").on("click", function () {
            window.dataLayer.push({
              event: "trackEvent",
              eventCategory: "entrance",
              eventAction: "click",
              eventLabel: "widgetEntrance"
            });
            app.generate_iframe_popup_login();
        });



        $("#lk_content .js-create-card").on("click", function (e) {
            e.preventDefault();
            app.auth.init_card_popup({}, "main", false);
        });

        $("#lk_content .js-card-activate").on("click", function (e) {
            e.preventDefault();
            app.auth.init_card_popup({}, "activate", false, "main");
        });


		if($('#lk_content .bonus_personal_acivement_slider').length > 0) {
			if( this.viewportWidth >= 1140 ) {
				$('#lk_content .bonus_personal_acivement_slider').slick({
					dots: true,
					infinite: false,
					slidesPerRow: 3,
					rows: 2,
				});

			} else if( this.viewportWidth > 720 ) {

				$('#lk_content .bonus_personal_acivement_slider').slick({
					dots: true,
					infinite: false,
					slidesToShow: 4
				});
			} else if( this.viewportWidth > 550 ) {
				$('#lk_content .bonus_personal_acivement_slider').slick({
					dots: true,
					infinite: false,
					slidesToShow: 3
				});
			} else {
				$('#lk_content .bonus_personal_acivement_slider').slick({
					dots: true,
					infinite: false,
					slidesToShow: 2
				});
			}
		}

        $("#lk_content .js_card_flip").on("click", function () {
            var element = $(this).closest(".bonus_personal_card_single");
            if(element.hasClass("hover")) {
                element.removeClass("hover");
            } else {
                element.addClass("hover");
            }
        });

        $("#lk_content .js-history-open").on("click", function() {
            var el = $(this).closest(".history_block");
            if(el.hasClass("active")) {
                el.removeClass("active");
            } else {
                $('.history_block').removeClass("active");
                el.addClass("active");
            }
        });


        // Click logout button on profile page
        $(".js-personal-close").on("click", app.auth.logout);

        app.init_faq_form();

		if($(".faq_block:not(.activated)").length > 0) {
			$(this).addClass('activated');
			app.init_responsive_tabs(); // используется на странице /bonus/faq/
		}

    },


    geo : {
        ajax_param : true,
        calculated_lat : false,
        calculated_lon : false,
        coordinates_update : false,
        intervalHandler : false,

        init: function () {
            // ajax запрос на проверку потребности в показе выбиралки города
            $.ajax({
                url: "/geo/check/",
                dataType: "json",
                async: true,
                cache: false
            }).done(function(data) {
                if(data && data.status) {
                    if (app.geo.bCheckGeoAvaliable()) {
                        navigator.geolocation.getCurrentPosition(
                            // В случае получения координат - вызываем popup с учетом координат
                            app.geo.geo_popup,
                            function(err){
                                app.geo.setGeoError(err);
                                app.geo.geo_popup(false);
                                // В случае, когда коррдинат нет - пытаемся получить их через IP и вызвать popup с учетом координат по ip
                            });
                    } else {
                        app.geo.geo_popup(false);
                        // Если объект geolocation не определен - сразу работаем по ip
                    }
                } else {
                    app.geo.geo_send_data_init(); // Если показывать popup не требуется - инициализируем механизм неявного обновления координат

                    app.bottom.bSendGeoFlag = true;
                    // console.log("calling wantToBannerShow2");
                    // app.bottom.wantToBannerShow(); //"Получай Бонусы уже с первой покупки" отображается только в случае, если нет выбора города

                }
            });

            // Занесение данных в метрику GTM
            if(typeof(dataLayer) != 'undefined' && dataLayer && window.city && window.city_id) {
                dataLayer.push ({ "geo": {
                    region: window.city,
                    regionId: window.city_id,
                    testGroup: window.ab
                }});
            }

        }, // init

        geo_send: function(position) {
            if(position) {
                logger("Send geoposition " + position.coords.latitude + ' , ' + position.coords.longitude);
                $.ajax({
                    url: "/geo/set/" + "?lat=" + position.coords.latitude + "&lon=" + position.coords.longitude,
                });
                // сохраняем гео глобально, для чтения везде
                window.geoPosition = `${position.coords.latitude}, ${position.coords.longitude}`;

            } else {
                logger("Send geoposition error, sposition param is not set");
            }
        },

        geo_popup : function (position) {
			logger('geo_popup')
            var surl = "";
            app.geo_wait_status = false;
            if(position) { surl += "?lat=" + position.coords.latitude + "&lon=" + position.coords.longitude; }

            surl += (surl.indexOf("?") < 0 ? "?" : "&") + "pt=" + (window.pt ? window.pt : "") + "&pc=" + (window.pc ? window.pc : "");

            $.ajax({
                url: "/geo/" + surl,
                dataType: "json"
            }).done(function(data) {

                // версия заголовка 4
                if(data[0]["city"]){
                    const popupCity = document.querySelector(".popup-city") ? new Popup(".popup-city") : null;
                    if(popupCity) {
						const popupCityElem = document.querySelector(".popup-city__region span");
						popupCityElem.innerText = data[0]["city"];
						const popupButton = document.createElement("button");
						popupButton.setAttribute("data-popup-open", "#city-popup");
						popupCity.getOpenPopup(popupButton);
						popupCity.setAddData({cityCode: data[0]["city_code"], url: data[0]["link"]});
					}
				}
            });
        },

        geo_send_data_init: function () {
            logger("Init geo watcher");

            if (this.bCheckGeoAvaliable()) {
                // Выполняем обновление координат
                setTimeout(function () {
                        logger('geo_send_data_init after 200ms');
                        navigator.geolocation.getCurrentPosition(
                            app.geo.geo_send,
                            app.geo.setGeoError,
                            {
                                timeout: 100000
                            }
                        );

                }, 200);


                // Запускаем механизм обновления координат. Координаты не отправляются на сервер чаще 1 раза в 20 сек.
                this.intervalHandler = setInterval(function () {
                    logger('geo_send_data_init setInterval executed');
                    if(app.geo.coordinates_update){
                        logger('geo_send_data_init setInterval update coordinates');
                        app.geo.coordinates_update = false;
                        $.ajax({
                            url: "/geo/set/" + "?lat=" + app.geo.calculated_lat + "&lon=" + app.geo.calculated_lon,
                        });
                    }


                }, 20000);


                navigator.geolocation.watchPosition(function(position) {
                    logger("wathch position executed");
                    if(position.coords.latitude && position.coords.longitude && (position.coords.latitude != app.geo.calculated_lat || position.coords.longitude != app.geo.calculated_lon)){
                        app.geo.calculated_lat = position.coords.latitude;
                        app.geo.calculated_lon = position.coords.longitude;
                        app.geo.coordinates_update = true;
                    }

               }, app.geo.setGeoError);

            }


        },

        bCheckGeoAvaliable: function(){
            if(("geolocation" in navigator) && !getCookie('skip_browser_geo')) return true;
            return false;
        },
        setGeoError: function(pErr){
            if(pErr.code == 1 || pErr.code == 2){
                createCookie("skip_browser_geo", "1", 1);
                if(app.geo.intervalHandler){
                    clearInterval(app.geo.intervalHandler);
                    app.geo.intervalHandler = false;
                }
            }
        }
    },


    bottom : {
        bSendGeoFlag: false,
        bCheckAuthFlag: false,
        bUserUnregisteredFlag: false,

    	wantToBannerShow: function(){
            // Показываем баннер только в том случае, если не открываем всплывающее окно выбора города (bSendGeoFlag)
            // Прошла проверка на авторизацию пользователя (bCheckAuthFlag) и пользователь не авторизован (bUserUnregisteredFlag)

            // console.log('wantToBannerShow working');
            // console.log("flags: " +  this.bSendGeoFlag + " " +   this.bCheckAuthFlag+ " " +  this.bUserUnregisteredFlag);

            // if(this.bSendGeoFlag && this.bCheckAuthFlag && this.bUserUnregisteredFlag){


            // return; // временно закрываем верхнюю точку у меню

            if(this.bUserUnregisteredFlag){
	    		// окно всплывашки о бонусах, работает на всех страницах.
	    		console.log("wantToBannerShow working");

		            var modal_windows = `
					    <div class="modals">

					        <div id="modal_get_kinolubitel" class="pop_up_block">
					            <p class="caption">Присоединяйтесь к программе лояльности Бонус!</p>
					            <p class="text">И получайте до 20% бонусов!<br>1 бонус = 1 рубль </p>
					            <a href="/bonus/">Подробнее</a>

					        </div>
					    </div>
		            `;
		            $("body").append(modal_windows);

		     //        $.fancybox.open({
							// 	src : "#modal_get_kinolubitel"
							// });



		            // Если еще не жали на "Войти"
		            if (!getCookie("k_skip_cabinet_counter")){
		            	console.log("k_skip_cabinet_counter not found");

			            // снимаем обработчик логина
			            $('#js-top-login, #js-top-login-mob').off();

			            $("#js-top-login, #js-top-login-mob").click(function(event) {

			            	console.log('dot banner clicked');

							$.fancybox.open({
								src : "#modal_get_kinolubitel",
								opts : {
									afterShow : function( instance, current ) {
										// при закрытии окна - гасим красный кружок
										$('.cabinet_counter_top').hide();
										// запоминаем в куку
										createCookie("k_skip_cabinet_counter", "1", 365);

										// снимаем обработчик popup
										$('#js-top-login, #js-top-login-mob').off();
										// ставим новый обработчик
										$("#js-top-login, #js-top-login-mob").click(function(event) {
											app.generate_iframe_popup_login();
										});


									}// aftershow
								}
							});


							//  для планшетов
			            	if ($(window).width() > 720 ){
			            		$('#modal_get_kinolubitel').css({
									// 'left': leftPos - 153,
									'top':  200,
								});
			            	}

			            	// для десктоп
			            	if ($(window).width() > 1139 ){
			            		console.log("desktop modal")
								// прячем темный фон
								$('.fancybox-bg').css("opacity", "0");

								var leftPos  = $('#js-top-login')[0].getBoundingClientRect().left;
								var topPos  = $('#js-top-login')[0].getBoundingClientRect().top;
								console.log("leftpos=",leftPos, " topPos=", topPos );

								$('#modal_get_kinolubitel').css({
									'left': leftPos - 153,
									'top':  '50px',
									'width': '313px',
								});

			            	} // if


						}); // click

					} // if !getCookie

					// конец: окно всплывашки





			} // if

        },

    },

    // FAQ:  форма запроса
    init_faq_form: function () {
        var pth = this;

        $('#send_question .sub_btn').on('click', function(e){
        	e.preventDefault();
        	if ($('#send_question input[name="card_number"]').val() ==""){
        		pth.alert("Необходимо заполнить номер карты лояльности");
        		return;
        	}

        		if ($('#send_question input[name="email"]').val() ==""){
        		pth.alert("Необходимо заполнить поле Email");
        		return;
        	}


        	$('#send_question').submit();
        });


        $('#send_question').on('submit', function(e){

            logger(app.faq_form.enabled);
            if (!app.faq_form.enabled){
            	return false;
            }

            e.preventDefault();
            $.ajax({
                method: "POST",
                data: $(this).serialize(),
                url: "/bonus/send_form/",
                dataType: "json"
            }).done(function (data) {
                if(data.status) {
                    $("#tabq form").html("<h2>Данные успешно отправлены</h2>");
                }
            })

        });
    },

    // обратная связь проверка формы
    feedback_form_validator: function(form){
        $(form).find('input, textarea, select').on('change', function(){
            var r = app.check_feedback_form(form);
            if(r.status)
                $(form).find('.sub_btn').removeClass('sub_disabled');
            else
                $(form).find('.sub_btn').addClass('sub_disabled');
        });
        // $(form).find('input[name=q_type]').on('change', function(){
        //     if($(this).val() == 'Отзыв о конкретном кинотеатре')
        //         $(form).find('#form_cinema_select').show();
        //     else
        //         $(form).find('#form_cinema_select').hide();
        // });

		var fNQType = function(){
            var category = $(this).val();
			var subcategory = '';
            // Показ формы кинотеатров
//             if(
//                 (category == 'Качество кинопоказа') ||
//                 (category == 'Качество обслуживания (сотрудниками кинотеатра, горячей линии, социальных сетей)') ||
//                 (category == 'Забытые вещи') ||
//                 (category == 'Расписание и вопросы по репертуару') ||
//                 (category == 'Заявка на групповое посещение') ||
//                 (category == 'Аренда площади/зала кинотеатра')
// 			) {
//                 $(form).find('#form_cinema_select').show();
// 			} else {
//                 $(form).find('#form_cinema_select').hide();
// 			}

            // Показ доп вопроса
            if(category == 'Покупка билета') {
				$(form).find('#form_ext_question_select_div').show();
				var addQuestion = $('#js_form_ticket_buy');
				if(!addQuestion.data('activated')){
					addQuestion.data('activated', true);
					addQuestion.on('change', function(){
						subcategory = $(this).val();
						if(subcategory == 'Условия покупки билета'){
							$('#chatMessage').show();
							$('.common_form_fields').hide();
						} else if(subcategory == 'Проблема с покупкой билета') {
							$('#chatMessage').show();
							$('.common_form_fields').hide();
						} else if(subcategory == 'Условия оформления возврата') {
							$('#chatMessage').show();
							$('.common_form_fields').hide();
						} else if(subcategory == 'Проблема с оформлением возврата') {
							$('#chatMessage').hide();
							$(form).find('.js_form_cinema_select').show();
							$(form).find('.js_datetime').show();
							$(form).find('.js_form_film_fieldset').show();
							$(form).find('#order_id_fieldset').show();
							$('.common_form_fields').show();
							$('.js_req').show();
						} else {
							$('#chatMessage').hide();
							$(form).find('.js_form_cinema_select').show();
							$('.common_form_fields').hide();
						}

					});
				}
				addQuestion.trigger('change');
			} else {
                $(form).find('#form_ext_question_select_div').hide();
			}

            // Показ доп вопроса
            if(category == 'Акции и скидки') {
				$(form).find('#form_ext_question_select_actions_div').show();
				var addQuestion = $('#js_form_actions');
				if(!addQuestion.data('activated')){
					addQuestion.data('activated', true);
					addQuestion.on('change', function(){
						subcategory = $(this).val();
						if(subcategory == 'Узнать условия использования'){
							$('#chatMessage').show();
							$('.common_form_fields').hide();
						} else if(subcategory == 'Возникли проблемы с использованием') {
							$('#chatMessage').show();
							$('.common_form_fields').show();
							$(form).find('.js_form_cinema_select').show();
							$(form).find('.js_datetime').show();
							$(form).find('.js_form_film_fieldset').show();
							$(form).find('#order_id_fieldset').hide();
							$('.js_req').hide();
						} else {
							$('#chatMessage').hide();
							$(form).find('.js_form_cinema_select').hide();
							$('.common_form_fields').hide();
						}

					});
				}
				addQuestion.trigger('change');
			} else {
                $(form).find('#form_ext_question_select_actions_div').hide();
			}


			if(category == 'Карта Бонус') {
				$('.common_form_fields').hide();
				$('#chatMessage').show();
			}

			if(category == 'Подарочные карты') {
				$('.common_form_fields').hide();
				$('#chatMessage').show();
			}



//             if($(this).val() == 'Льготы и скидки/Акции и сертификаты' || $(this).val() == 'Покупка билета' || $(this).val() == 'Другое (чистота и порядок, предложение о сотрудничестве, вакансии, работа сайта и приложения, благодарности, и т.д.)'){
// 				$(form).find('#ny_2021_text_block').show();
// 			}else{
// 				$(form).find('#ny_2021_text_block').hide();
// 			}

			if($(this).val() == 'Заявка на групповое посещение'){
				$('.common_form_fields').show();
				$(form).find('.js_form_cinema_select').show();
				$(form).find('.js_datetime').show();
				$(form).find('.js_form_film_fieldset').show();
				$(form).find('#order_id_fieldset').hide();
				$('#chatMessage').hide();
				$('.js_req').show();

				$(form).find('#number_of_visitors').show();
				$(form).find('#org_name').show();
				$(form).find('[data-req-date]').hide();
				$(form).find('[data-req-time]').hide();
				$(form).find('[data-req-comment]').hide();
			}else{
				$(form).find('#number_of_visitors').hide();
				$(form).find('#org_name').hide();
// 				$(form).find('[data-req-date]').show();
// 				$(form).find('[data-req-time]').show();
// 				$(form).find('[data-req-comment]').show();
			}

            if(category == 'Сообщить из кинозала о проблеме') {
				$(form).find('#form_ext_question_select_hall_problem_div').show();
				$(form).find('.js_form_row_place').show();
				$(form).find('.js_form_cinema_select').show();
				$(form).find('.js_datetime').show();
				$(form).find('.js_req').show();
				$(form).find('.js_form_film_fieldset').show();
				$(form).find('#number_of_visitors').hide();
				$(form).find('#order_id_fieldset').hide();
				$('#chatMessage').hide();
				$('#hallProblemMessage').show();

				var addQuestion = $('#js_form_hall_problem');
				if(!addQuestion.data('activated')){
					addQuestion.data('activated', true);
					addQuestion.on('change', function(){
						subcategory = $(this).val();
						if(subcategory){
							$('.common_form_fields').show();
						} else {
							$('.common_form_fields').hide();
						}
					});
				}
				addQuestion.trigger('change');
			} else {
                $(form).find('#form_ext_question_select_hall_problem_div').hide();
				$(form).find('.js_form_row_place').hide();
				$('#hallProblemMessage').hide();
			}

			if(category == 'Забытые вещи в кинотеатре') {
				$('#chatMessage').hide();
				$('.common_form_fields').show();
				$(form).find('.js_form_cinema_select').show();
				$(form).find('.js_datetime').show();
				$(form).find('.js_form_film_fieldset').show();
				$(form).find('#order_id_fieldset').hide();
				$('.js_req').show();
			}

			if(category == 'Качество кинопоказа') {
				$('#chatMessage').hide();
				$('.common_form_fields').show();
				$(form).find('.js_form_cinema_select').show();
				$(form).find('.js_datetime').show();
				$(form).find('.js_form_film_fieldset').show();
				$(form).find('#order_id_fieldset').hide();
				$('.js_req').show();
			}

			if(category == 'Качество обслуживания в кинотеатре') {
				$('#chatMessage').hide();
				$('.common_form_fields').show();
				$(form).find('.js_form_cinema_select').show();
				$(form).find('.js_datetime').show();
				$(form).find('.js_form_film_fieldset').show();
				$(form).find('#order_id_fieldset').hide();
				$('.js_req').show();
			}

			if(category == 'Расписание и вопросы по репертуару') {
				$('#chatMessage').hide();
				$('.common_form_fields').show();
				$(form).find('.js_form_cinema_select').show();
				$(form).find('.js_datetime').show();
				$(form).find('.js_form_film_fieldset').show();
				$(form).find('#order_id_fieldset').hide();
				$('.js_req').hide();
			}


            if(category == 'Аренда') {
				$(form).find('#form_ext_question_select_rent_div').show();
				$('#chatMessage').hide();
				var addQuestion = $('#js_form_rent');
				if(!addQuestion.data('activated')){
					addQuestion.data('activated', true);
					addQuestion.on('change', function(){
						subcategory = $(this).val();
						if(subcategory == 'Аренда зрительного зала'){
							$('#rentMessage').show();
							$('.common_form_fields').hide();
						} else if(subcategory == 'Аренда площади') {
							$('#rentMessage').hide();
							$('.common_form_fields').show();
							$(form).find('.js_form_cinema_select').show();
							$('.js_req').show();
							$(form).find('.js_datetime').hide();
							$(form).find('.js_form_film_fieldset').hide();
							$(form).find('#order_id_fieldset').hide();
						} else {
							$('#rentMessage').hide();
							$(form).find('.js_form_cinema_select').hide();
							$('.common_form_fields').hide();
						}

					});
				}
				addQuestion.trigger('change');
			} else {
				$('#rentMessage').hide();
                $(form).find('#form_ext_question_select_rent_div').hide();


			}


			if(category == 'Другое') {
				$('#chatMessage').hide();
				$('.common_form_fields').show();
				$(form).find('.js_form_cinema_select').show();
				$(form).find('.js_datetime').hide();
				$(form).find('.js_form_film_fieldset').hide();
				$('.js_req').hide();
				$('#chatUrgent').show();
			}else{
				$('#chatUrgent').hide();
			}

			if(!category) {
				$('.common_form_fields').hide();
			}

        };

		var q_type = $(form).find('input[name=q_type]')
		q_type.on('change', fNQType);
		if(q_type.is(':checked')){
			fNQType.apply($(form).find('input[name=q_type]:checked'));
		}
    },


    check_feedback_form: function(form){
        var msg = '';
		var elCat = $(form).find('input[name=q_type]:checked');
		var elCinema = $(form).find('select[name=cinema]');
        if(elCat.length == 0) {
			msg += "Укажите тип отзыва\n";
		}

        if(
        	(
				(elCat.val() == 'Покупка билета') ||
				(elCat.val() == 'Заявка на групповое посещение') ||
				(elCat.val() == 'Сообщить из кинозала о проблеме') ||
				(elCat.val() == 'Забытые вещи в кинотеатре') ||
        		(elCat.val() == 'Качество кинопоказа') ||
        		(elCat.val() == 'Качество обслуживания в кинотеатре') ||
        		(elCat.val() == 'Аренда')
			) && !elCinema.val()
		) {
			msg += "Укажите конкретный кинотеатр\n";
		}

// 		if(elCat.val() == 'Заявка на групповое посещение'){
// 			if(!$(form).find('input[name=number_of_visitors]').val()){
// 				msg += "Не заполнено поле \"количество посетителей\"\n";
// 			}
// 		}


        if(
			elCat.val() == 'Покупка билета' &&
			!$(form).find('select[name=ext_question]').val()
		) {
			msg += "Выберите суть вопроса в выпадающем списке\n";
		}

        if(
			elCat.val() == 'Акции и скидки' &&
			!$(form).find('select[name=ext_question_actions]').val()
		) {
			msg += "Выберите суть вопроса в выпадающем списке\n";
		}

        if(
			elCat.val() == 'Сообщить из кинозала о проблеме' &&
			!$(form).find('select[name=ext_question_hall_problem]').val()
		) {
			msg += "Выберите суть вопроса в выпадающем списке\n";
		}

        if(
			elCat.val() == 'Аренда' &&
			!$(form).find('select[name=ext_question_rent]').val()
		) {
			msg += "Выберите суть вопроса в выпадающем списке\n";
		}



		if($(form).find('input[name=lastname]').val().length == 0) {
			msg += "Укажите ваше имя\n";
		}

        if($(form).find('input[name=email]').val().length == 0) {
            msg += "Укажите ваш контактный email\n";
		} else if(!validateEmail($(form).find('input[name=email]').val())) {
            msg += "Проверьте правильность введенного адреса электронной почты\n";
		}


        if($(form).find('textarea[name=comment]').val().length == 0) {
        	msg += "Поле для сообщения осталось пустым. Пожалуйста, заполните его\n";
		}

        if($(form).find('input#personal_data_agreement:checked').length == 0) {
        	msg += "Подтвердите согласие на обработку персональных данных\n";
		}

		if($(form).find('#form_cinema_select').is(':visible')){
            var hour 		= form.find('select[name=hour]').val();
            var minutes 	= form.find('select[name=minutes]').val();
            var date 		= $('#feedback_form_date').val();
			if(!hour || !minutes || !date){
				if(
					!(elCat.val() == 'Заявка на групповое посещение') &&
					!(elCat.val() == 'Акции и скидки') &&
					!(elCat.val() == 'Расписание и вопросы по репертуару') &&
					!(elCat.val() == 'Аренда') &&
					!(elCat.val() == 'Другое')
				){ // для заявки на групповое посещение дата+время не обяхательны
					msg += "Заполните пожалуйста дату и время\n";
				}
			}

			if(
				!(elCat.val() == 'Акции и скидки') &&
				!(elCat.val() == 'Аренда') &&
				!(elCat.val() == 'Расписание и вопросы по репертуару') &&
				!(elCat.val() == 'Другое')
			){
				var movie_name	= form.find('input[name=film]').val();
				if(!movie_name) {
					msg += "Укажите название фильма\n";

				}
			}
		}

		if(elCat.val() == 'Сообщить из кинозала о проблеме') {
			if(!$(form).find('input[name=hall]').val()) {
				msg += "Укажите зал\n";
			}
			if(!$(form).find('input[name=row]').val()) {
				msg += "Укажите ряд\n";
			}
			if(!$(form).find('input[name=place]').val()) {
				msg += "Укажите место\n";
			}

		}

	 	// проверяем корректность email формы
	 	let elEmail = $(form).find('input[name=email]');
	 	let formEmail = elEmail.val();
	 	if (!validateEmail(formEmail)){
	 		msg += "Некорректный email\n";
	 		elEmail.addClass('error');
	 	} else {
	 		elEmail.removeClass('error');
	 	}
	 	// console.log('formEmail: ', formEmail);

	 	// проверяем на корректность телефона

	 	let elPhone = $(form).find('input[name=phone]');
	 	let formPhone = elPhone.val();

	 	if (!(/8\-\(\d{3}\)\-\d{3}\-\d{2}\-\d{2}/.test(formPhone))){
	 		msg += "Некорректный номер телефона\n";
	 		elPhone.addClass('error');
	 	} else {
	 		elPhone.removeClass('error');
	 	}




        if(msg.length > 0) return {status:false, message:msg};

        return {status:true, message:msg};
    },

    // инициализация формы обратной связи
    init_feedback_form: function () {
		var pth = this;
        var form = $('#feedback_form');
		var bNowSending = false;
        $('#feedback_form .sub_btn').on('click', function(e){e.preventDefault(); form.submit();});
        app.feedback_form_validator(form);

		if(form.data("q-type-change-exec")) $('input[name=q_type]').trigger('change');

        // отправка формы
        form.on('submit', function(e){
            e.preventDefault();

            var r = app.check_feedback_form(form);
            if(!r.status){pth.alert(r.message); return;};

            var query_type 	= form.find('input[name=q_type]:checked').attr('id');
            var category 	= form.find('input[name=q_type]:checked').val();

			// разобраться с subcategory
			var subcategory = '';
			if(category == 'Покупка билета') {
				subcategory = form.find('select[name=ext_question]').val();
			}
			if(category == 'Акции и скидки') {
				subcategory = form.find('select[name=ext_question_actions]').val();
			}
			if(category == 'Сообщить из кинозала о проблеме') {
				subcategory = form.find('select[name=ext_question_hall_problem]').val();
			}
			if(category == 'Аренда') {
				subcategory = form.find('select[name=ext_question_rent]').val();
			}

            var cinema 		= form.find('select[name=cinema]').val();
            var city 		= form.find('select[name=city]').val();
            var movie_name	= form.find('input[name=film]').val();
            var hour 		= form.find('select[name=hour]').val();
            var minutes 	= form.find('select[name=minutes]').val();

            var lastname 	= form.find('input[name=lastname]').val();
            var date 		= $('#feedback_form_date').val();
            var email 		= form.find('input[name=email]').val();
            var phone 		= form.find('input[name=phone]').val();
            var comment 	= form.find('textarea[name=comment]').val();
			var order_id 	= form.find('input[name=order_id]').val();

			var row 		= form.find('input[name=row]').val();
			var place 		= form.find('input[name=place]').val();
			var hall 		= form.find('input[name=hall]').val();

			var number_of_visitors = form.find('input[name=number_of_visitors]').val();
			var org_name = form.find('input[name=org_name]').val();
            // режем несколько подряд идущих вопросов
            comment = comment.replace(/\?{2,}/g, "?");
            // console.log(comment);


            var arr = {
				method: "feedback",
				params: {
					category,
					query_type,
					subcategory,
					cinema,
					city,
					hour,
					minutes,
					date,
					movie_name,
					lastname,
					email,
					phone,
					comment,
					file: uploadObj_files,
					org_name,
					number_of_visitors,
					order_id,
					row,
					place,
					hall
				}
			};
            if(bNowSending) return;

			bNowSending = true;
            $.ajax({
                method: "POST",
                //data: $(this).serialize(),
                data: JSON.stringify(arr),
                url: "https://kinoteatr.ru/cgi-bin/api.pl",
                dataType: "json"
            }).done(function (data) {
                if(!data.error) {
					bNowSending = true; // стараемся избавиться от повторной отправки
                    $("#feedback_form")[0].reset();
                    // очитска file_uploader
                    if(typeof(uploadObj) != 'undefined') uploadObj.reset();
                    //  меняем кнопку и отключаем ссылку
                    form.find('.faq_form_content_btn').find('.sub_btn').css("background-color", "#43bf5c");
                    form.find('.faq_form_content_btn').find('.sub_btn').text("Отправлено!");
                    form.find('.faq_form_content_btn').find('.sub_btn').off("click").attr('href', "javascript: void(0);");

					window.location.href = "/feedback/?result=formsent" + (data.requestId ? ("&reqId=" + encodeURIComponent(data.requestId)) : "");

                }else{
					bNowSending = false;
                    if(data.error.message) pth.alert(data.error.message);
                }
            }).fail(function(){
				bNowSending = false;
				pth.alert("Ошибка отправки формы. Проверьте подключение к сети или попробуте позже.");
			})

        });


        // обработка маски для тел номеров. Аналог jquery mask
        var getKeyCode = function (str) {
            return str.charCodeAt(str.length - 1);
        }

        var mobileDevice = function(){
        	let check = false;
        	(function(a) { if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true; })(navigator.userAgent || navigator.vendor || window.opera);
        	return check;
        };

        $('.jsPhonemask').on((mobileDevice) ? 'input' : 'keypress', function(e) {
            // console.log('jsPhonemask -------------------------', );

            var $this = $(this);

            var keyCode = e.keyCode || e.which;
            if (keyCode == 0 || keyCode == 229) { //for android chrome keycode fix
                    keyCode = getKeyCode($this.val());
            }

            var key = keyCode;
            // console.log('keyCode: ', keyCode);
            // для моб версии стираем последний введеный символ, т.к. его надо отфильтровать ниже
            if (mobileDevice)
            	$this.val($this.val().slice(0, -1));

            var val = $this.val();
            var len = val.length + 1;


            // Если не цифры
            if (key < 48 || key > 57)  return false;
            if (mobileDevice && isNaN(key)) return false;

            if (len == 1) {
                // Если первой цифра но не 7 и не 8
                if ((key != 55) && (key != 56)) {
                    $this.val("8-(" + String.fromCharCode(key));
                    return false;
                } else {
                    $this.val("8-(");
                    return false;
                }
            }
            // открытие кода 903
            if ((len == 2) || (len == 3)) {
                $this.val("8-(" + String.fromCharCode(key));
                return false;
            }
            // закрытие кода 903
            if (len == 7) {
                $this.val(val + ")-" + String.fromCharCode(key));
                return false;
            }
            // все прочерки кода
            if ((len == 8) || (len == 12) || (len == 15)) {
                $this.val(val + "-" + String.fromCharCode(key));
                return false;
            }

            if (len > 17) {
                return false;
            }
            // для моб устройства добаляем букву стертую вначале
            if (mobileDevice)
            	$this.val($this.val() + String.fromCharCode(key));


        });
        // конец обработка маски для тел номеров

        $('.jsDigitmask').on((mobileDevice) ? 'input' : 'keypress', function(e) {
            var pthis = $(this);
            if(/\D+/.test(pthis.val())){
				pthis.val(pthis.val().replace(/\D*/g, ''));
			}

		});

        $('.jsDigitWSmask').on((mobileDevice) ? 'input' : 'keypress', function(e) {
            var pthis = $(this);
            if(/[^\d\s]/.test(pthis.val())){
				pthis.val(pthis.val().replace(/[^\d\s]/g, ''));
			}

		});



    },

	check_franchising_form: function(form){
        var msg = '';

		if($(form).find('input[name=lastname]').val().length == 0) msg += "Укажите ваше имя\n";
		if($(form).find('input[name=lastname]').val().length > 100) msg += "Слишком длинное имя\n";

		if($(form).find('input[name=city]').val().length == 0) msg += "Укажите ваш город\n";
		if($(form).find('input[name=city]').val().length > 100) msg += "Слишком длинное название города\n";

		if($(form).find('select[name=ext_question]').val().length == 0) msg += "Выберите интересующее направление сотрудничества в выпадающем списке\n";

        if($(form).find('input[name=email]').val().length == 0)
            msg += "Укажите ваш контактный email\n";
        else if(!validateEmail($(form).find('input[name=email]').val()))
            msg += "Проверьте правильность введенного адреса электронной почты\n";

        if($(form).find('textarea[name=comment]').val().length == 0) msg += "Поле комментарий осталось пустым. Пожалуйста заполните его\n";
		if($(form).find('textarea[name=comment]').val().length > 500) msg += "Слишкмо длинное поле \"комментарий\" - пожалуйста сократите его\n";

        if(msg.length > 0) return {status:false, message:msg};

        return {status:true, message:msg};
    },

	init_franchising_form: function () {
		var pth = this;
		var form = $('#franchising_form');
		form.find('input[name=phone]').mask('+7 (xxx) xxx xx xx', {translation:{'x':{pattern: /[0-9]/}}});

		$('#franchising_form .sub_btn').on('click', function(e){e.preventDefault(); form.submit();});
		// отправка формы
		form.on('submit', function(e){
			e.preventDefault();
			var r = app.check_franchising_form(form);
            if(!r.status){pth.alert(r.message); return;};

			var arr = { method: "franchising", params: {}};
			form.serializeArray().forEach(function (element) {
				arr.params[element.name] = element.value;
			});

			$.ajax({
				method: "POST",
				data: JSON.stringify(arr),
				url: "https://kinoteatr.ru/cgi-bin/api.pl",
				dataType: "json"
			}).done(function (data) {
				logger("data = ");
				logger(data);
				if(!data.error) {
					form.find('.faq_form_content_btn').find('.sub_btn').css("background-color", "#43bf5c");
					form.find('.faq_form_content_btn').find('.sub_btn').text("Отправлено!");
					form.find('.faq_form_content_btn').find('.sub_btn').off("click").attr('href', "javascript: void(0);");
				}else{
					if(data.error.message) pth.alert(data.error.message);
				}
			})
		});
	},

    // Слайдер на главной
    init_slider : function () {
        /* Image slider */

		// НЕ включаем, если нет объектов для обработки
		if(! (
				$('.left_control_slider_content').length > 0 ||
				$('.movie_card_slider_main').length > 0 ||
				$(".left_control_slider_text .text_slide.slick-slide > div").length > 0 ||
				$('.movie_card_slider_sub').length > 0 ||
				$('.movie_card_slider_main').length > 0 ||
				$(".cinemas_preview_slider_main").length > 0 ||
				$('.cinemas_preview_slider_sub div').length > 0
			)
		) return;
        $('.left_control_slider_content').slick({
            lazyLoad: 'progressive',
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            asNavFor: '.left_control_slider_text',
            infinite: true,
            speed: 500,     //скорость затухания
            fade: true,
            cssEase: 'linear',
            /*prevArrow: $('.prev_main_arrow'),
            nextArrow: $('.next_main_arrow'),*/
            prevArrow: false,
            nextArrow: false,
            dots: true
        });

        /* Text related slider */
        $('.left_control_slider_text').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            asNavFor: '.left_control_slider_content',
            dots: false,
            infinite: true,
            speed: 500,     //скорость затухания
            fade: true,
            cssEase: 'linear',
            prevArrow: false,
            nextArrow: false
        });

        if(this.viewportWidth > 1140) {

            /*$(".left_control_slider_text .left_control_slider_header").each(function (index) {
                $(this).dotdotdot({
                    ellipsis: "\u2026 ",
                    height: 120,
                });
            }); */

            $(".left_control_slider_text .text_slide.slick-slide > div").each(function (index) {
                /*if($(this).height() > 320 ) {
                    if($(this).find(".left_control_slider_header").height() >= 100) {
                        $(this).find("p.title").dotdotdot({
                            ellipsis: "\u2026 ",
                            height: 120,
                        });
                    } else {
                        $(this).find("p.title").dotdotdot({
                            ellipsis: "\u2026 ",
                            height: 200,
                        });
                    }
                }*/

                if($(this).height() > 320 ) {
                    $(this).find("p.title").dotdotdot({
                        ellipsis: "\u2026 ",
                        height: 180,
                    });
                }
            });



            $('.movie_card_slider_main').slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
                fade: true,
                speed: 500,     //скорость затухания
                asNavFor: '.movie_card_slider_sub'
            });

            // empty trailer
            // $.each($(".movie_slider_trailer"), function () {
            //     if($(this).find("img").height() < 250) {
            //         $(this).addClass("empty-trailer");
            //     }
            // });

            $('.movie_card_slider_sub').slick({
                asNavFor: '.movie_card_slider_main',
                infinite: true,
                speed: 500,     //скорость затухания
                variableWidth: true,
                dots: false,
                focusOnSelect: true
            });
        } else if(this.viewportWidth > 760) {
            $('.movie_card_slider_main').slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
                fade: true,
                speed: 500,     //скорость затухания
                cssEase: 'linear',
                dots: true,
            });
        }

        // Cinema item slider
        $(".cinemas_preview_slider_main").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: true,
        });

        // Cinema related slides
        $('.cinemas_preview_slider_sub div').click(function() {
            $('.cinemas_preview_slider_main').slick('slickGoTo',$(this).index());
        });

    },

    // хз что за слайдер
    init_slider_owl : function () {
        if($('.wrap3 .owl-carousel').length == 0) return;
        $('.wrap3 .owl-carousel').owlCarousel({
            items:3,
            margin: 2,
            nav:false,
            navText: ['',''],
            dots:false,
            loop : true,
            responsiveClass:true,
            responsive:{
                0:{
                    items:3,
                    stagePadding: 30
                },
                600:{
                    items:4,
                    stagePadding: 0
                },
                760:{
                    items:5
                },
                991:{
                    items:3
                }
            }
        }).on("dragged.owl.carousel", function (event) {
            // событие на drag карусели
//             console.log("OWL drageed");
            var nav = $(this).closest('.slider').find('.owl-carousel');
            var num = nav.find('.active a').data('owl');
            $('.slider .big_img a').fadeOut(100);
            $('.slider .big_img a[data-owl="'+num+'"]').fadeIn(300);
            $('.slider .big_img .current .cur').text(num);
        }).on('initialized.owl.carousel', function(event) {
//         	console.log("OWL init");
        });




        $('.slider .nav_arrow').on('click','.next',function() {

            var nav = $(this).closest('.slider').find('.owl-carousel');
            nav.trigger('next.owl.carousel');
            var num = nav.find('.active a').data('owl');
            $('.slider .big_img a').fadeOut(100);
            $('.slider .big_img a[data-owl="'+num+'"]').fadeIn(300);
            $('.slider .big_img .current .cur').text(num);
        })

        $('.slider .nav_arrow').on('click','.prev',function() {
            var nav = $(this).closest('.slider').find('.owl-carousel');
            nav.trigger('prev.owl.carousel', [300]);
            var num = nav.find('.active a').data('owl');
            $('.slider .big_img a').fadeOut(100);
            $('.slider .big_img a[data-owl="'+num+'"]').fadeIn(300);
            $('.slider .big_img .current .cur').text(num);
        });


        $('.slider .small').on('click', '.owl-item', function () {
            var num = $(this).find('a').data('owl');
            $('.owl-carousel').trigger('to.owl.carousel', num - 1);
            $('.slider .big_img a').fadeOut(100);
            $('.slider .big_img a[data-owl="' + num + '"]').fadeIn(300);
            $('.slider .big_img .current .cur').text(num);
            return false;
        });
    }, // slider_owl


    // меняет контент в блоке с табами, например на главной
    init_change_content: function() {

        $(".js_change_content li a").on("click", function (e) {
            e.preventDefault();
            var element = $(this).closest("li");
            if(!element.hasClass("tab-active")) {
                $(".js_change_content li.tab-active").removeClass("tab-active");
                element.addClass("tab-active");
                $(".js_hide_content.active").removeClass("active").css({"display":"none"});
                $(".js_hide_content[data-id='" + element.attr("data-tab") + "']").addClass("active").css({"display":"block"});
                send_gtm_list_items_data();
                if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
            }
        });

        function send_gtm_list_items_data(){
            if($('.gtm_list_items').length > 0){
                var pthis = $('.gtm_list_items:visible');
                pthis.each(function(){
					var pthis2 = $(this);
                    var gtm_obj = {listing: { currency: 'RUB', format: 'all'}, testGroup: window.ab};
                    gtm_obj.listing.type = pthis2.data('gtm-list-type');
                    var items = [];
                    pthis2.find('.movie_card').each(function(){
                        var cdata = {filmId: $(this).data('gtm-list-item-filmid'), filmName: $(this).data('gtm-list-item-filmname'), genre: $(this).data('gtm-list-item-genre') ? $(this).data('gtm-list-item-genre').split(',') : [], format:$(this).data('gtm-list-item-format') ? $(this).data('gtm-list-item-format').split(',') : [] };
                        items.push(cdata);
                    });
                    gtm_obj.listing.items = items;
                    if(typeof(dataLayer) != 'undefined') dataLayer.push(gtm_obj);
                    logger('send_gtm_list_items_data_main');
                    logger({gtm_obj});
                });
            }
        }

        send_gtm_list_items_data();

    },


    init_change_content_url: function() {

        $(".js_change_content_url li a").on("click", function (e) {
            e.preventDefault();
            var pthis = $(this);
            var url = pthis.attr('href');
            var element = pthis.closest("li");
            var insert_element_id = pthis.data('element-id');
            if(!insert_element_id) insert_element_id = 'js_main_content';
            if(url){
                $.ajax({
                    url: url,
                    async: true,
                }).done(function(data) {
                    $('#' + insert_element_id).html(data);
                    if(pthis.data('activate-selectric')) $(pthis.data('activate-selectric')).selectric();
                    window.history.pushState("change_content_url","",url);
					if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
                });
            }


            if(!element.hasClass("tab-active")) {
                $(".js_change_content_url li.tab-active").removeClass("tab-active");
                element.addClass("tab-active");
                $(".js_change_content_url.active").removeClass("active").css({"display":"none"});
            }
        });




    },


    init_cinema_toggle: function() {
		return; // Такой код надо переписать


        $.each($(".js-cinema-toggle"), function() {
            $(this).on("click", function() {
                var element = $(this);
                if(element.hasClass("active")) {
                    element.removeClass("active");
                    element.closest(".cinema_card").find(".tabs_container_main").removeClass("active");
                    element.html("Купить билет");
                } else if(!element.hasClass("loading")) {
                    if(!element.hasClass("loaded")) {
                        element.addClass("loading");
                        $.ajax({
                            url: "/ajax/cinema_load_movies/?cinema_id=" + element.attr("data-cinema-id"),
                        }).done(function(data) {
                            element.closest(".cinema_card").find(".tabs_container_main").html(data);
                            element.removeClass("loading");
                            element.addClass("loaded");
                            element.addClass("active");
                            element.closest(".cinema_card").find(".tabs_container_main").addClass("active");
                            element.html("Свернуть");
                        });
                    } else {
                        $(this).addClass("active");
                        $(this).closest(".cinema_card").find(".tabs_container_main").addClass("active");
                        $(this).html("Свернуть");
                    }
                }
            })
        });
    },

    // подгрузить еще фильмы: возможно устарело
    init_main_page_more_movies: function() {
		$('.load_more_movies_main_page, .load_more_movies_main_page_soon').on("click", function(e) {
			e.preventDefault();
			var pth = $(this);
			var isSoon = (pth.data('when') == 'soon' ? 1 : 0);

			$.ajax({
				url: '/ajax/main_page_more_movies/',
				data: {count: pth.data('count') ? pth.data('count') : 18, skip: pth.data('skip') ? pth.data('skip') : 20, soon: isSoon },
				dataType: 'json'
			}).done(function(data) {
				if(data.status){
					if(!isSoon){
						$(data.content).insertBefore('.load_more_movies_main_page_parent');
						if(!data.show_more_btn){
							$('.load_more_movies_main_page').hide();
						}else{
							$('.load_more_movies_main_page').data('skip', data.skip)
						}
					}
					else {

						$(data.content).insertBefore('.load_more_movies_main_page_soon_parent');
						if (!data.show_more_btn){
							$('.load_more_movies_main_page_soon').hide();
						} else {
							$('.load_more_movies_main_page_soon').data('skip', data.skip)
						}
					}
				}
			});
		});
    },

    // Страница с фильмом
    init_single_movie : function (only_gtm_flag) {

		var list_name = app.getStorageDataOnce('gtm-ga4-list-name');

        // отправка данных GTM
        function send_gtm_single_item_data(){

            if($('.gtm_single_movie').length == 1){
                var pthis = $('.gtm_single_movie');
                var gtm_obj = {detail: { format: pthis.data('gtm-format'), date: pthis.data('gtm-date')}, testGroup: window.ab};


                var items = [];
                var cdata = {filmId: pthis.data('gtm-list-item-filmid'), filmName: pthis.data('gtm-list-item-filmname'), genre: pthis.data('gtm-list-item-genre') ? pthis.data('gtm-list-item-genre').split(',') : [], format:pthis.data('gtm-list-item-format') ? pthis.data('gtm-list-item-format').split(',') : [] };
                items.push(cdata);

                gtm_obj.detail.items = items;
                if(typeof(dataLayer) != 'undefined') dataLayer.push(gtm_obj);
                logger('send_gtm_single_item_data');
                logger(gtm_obj);

            }



            // Ecommmerce zzz
            // отправка данных GTM для ecommerce
            if($('.gtm_single_movie_ecommerce').length == 1){
                var pthis = $('.gtm_single_movie_ecommerce');
                if(pthis.data('gtm-ec-id')){

					var strGenres = pthis.data('gtm-list-item-genre');
					var arrGenres = []; if(strGenres) { arrGenres = strGenres.split(/\s*,\s*/); }

					if(!list_name) list_name = "";
					app.globals.gtm_buy_list_name = list_name;

					var gtm_obj = {event: 'view_item', ecommerce: {items: [{
						item_name: pthis.data('gtm-ec-name'),
						item_id: pthis.data('gtm-ec-id'),
						item_category: arrGenres,
						item_category2:  pthis.data('gtm-list-item-format'),
						item_list_name: list_name,
						index: 1,
						quantity: 1
					}]}};

                    if(typeof(dataLayer) != 'undefined') {
						dataLayer.push(gtm_obj);
					}
                    logger('send_gtm_single_item_data e_commerce');
					logger(gtm_obj);
                }
            }

        }; // send_gtm_single_item_data

        send_gtm_single_item_data();
        if(only_gtm_flag) return;

        $(document).on('click', function (e) {
            var div = $(".wrap3 .select");
            if (!div.is(e.target)
                && div.has(e.target).length === 0) {
                div.find('.options').slideUp(0);
                div.removeClass('active');
            };
        });



        function init_format_btn() {


            var load_schedule_fn = function(s_link, srel, cb){
                var d = $.Deferred();
                $("#ajax_movie_content_load").addClass("disactive_ajax");
                $.ajax({
                    url: s_link
                }).done(function(data) {
                    $("#ajax_movie_content_load").html(data.content);
                    app.shedule_click();
                    init_format_btn();
                    window.history.pushState("", "", srel);

					if(data.dates_link) $("#js_single_movie_date").data('dates-link', data.dates_link);
                    $("#js_single_movie_date").closest("div").find("h2").html(data.schedule_header);
                    document.title = data.title;
                    $("#ajax_movie_content_load").removeClass("disactive_ajax");

                    send_gtm_single_item_data();
                    app.local_ad.init();

					app.scrollObjects.reinit();

                    d.resolve();
                }).fail(function () {
                    $("#ajax_movie_content_load").removeClass("disactive_ajax");
                    d.resolve();
                });

                return d.promise();
            };

            // смена формата в карточке фильма
            $(".js_change_movie_shedule_format").on("click", function (e) {
                e.preventDefault();
                var s_link = '';
                s_link = $(this).attr("href");
                if(!s_link) s_link = $(this).data("href");
                var srel = s_link;
                if(s_link.indexOf('#') > -1) {
                    s_link = s_link.split('#')[0] + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1" + "#" + s_link.split('#')[1];
                } else {
                    s_link = s_link + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                }
                load_schedule_fn(s_link, srel).done(function(){
                    if(app.scrollObjects.bMobileOpenedSelectorFlag && $('.filter_mob').length > 0){
                        // Отображение окна без анимации
                        $('.filter_mob').addClass('active-static');
						$('.the_best_header').addClass('mobile_hide');
                    }
                });

            });


            // сбрасываем фильтры
            $('.tags .clear').on('click', function () {
                var s_link = $('#movie_item_formats_line').data('clear-href');
                var srel = s_link;
                if(s_link.indexOf('#') > -1) {
                    s_link = s_link.split('#')[0] + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1" + "#" + s_link.split('#')[1];
                } else {
                    s_link = s_link + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                }
                load_schedule_fn(s_link, srel);
                // скываем крестик
                $('.tags .clear').hide();

                return false;
            });


            // открытие плашки с типами залов
            $('.wrap3 .select .val').on('click', function () {
                $(this).parent().find('.options').slideToggle(0);
                $(this).parent().toggleClass('active');
            });


            // Использование селектора выбора типа зала
            $('.wrap3 .select .options a, .wrap3 .js_change_movie_shedule_hall_type').on('click', function (e) {
				e.preventDefault();
                var s_link = ($(this).data('href'));
                var srel = s_link;
                if(s_link.indexOf('#') > -1) {
                    s_link = s_link.split('#')[0] + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1" + "#" + s_link.split('#')[1];
                } else {
                    s_link = s_link + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                }
                load_schedule_fn(s_link, srel).done(function(){
                    if(app.scrollObjects.bMobileOpenedSelectorFlag && $('.filter_mob').length > 0){
                        // Отображение окна без анимации
                        $('.filter_mob').addClass('active-static');
						$('.the_best_header').addClass('mobile_hide');
                    }
                });
            });


            // скрываем плашку мобильных форматов
            $('.wrap3 .filter_mob .close, .wrap3 .filter_mob .top p, .wrap3 .filter_mob .js_panel_close ').on('click', function () {
				$('.the_best_header').removeClass('mobile_hide');
                $(this).closest('.filter_mob').removeClass('active').removeClass('active-static');
                app.scrollObjects.bMobileOpenedSelectorFlag = false;
//                 app.scrollObjects.reset_formats();
				app.scrollObjects.reinit();

                return false;
            });

            // показываем плашку мобильных форматов
            $('.wrap3 .filter .button').on('click', function () {
				$('.the_best_header').addClass('mobile_hide');
                $('.wrap3 .filter_mob').addClass('active');
                app.scrollObjects.bMobileOpenedSelectorFlag = true;
//                 app.scrollObjects.reset_formats();
				app.scrollObjects.reinit();
                return false;
            });

            // сбрасываем мобильные фильтры в дефолт
            $('.wrap3 .filter_mob .reset').on('click', function () {

                app.scrollObjects.bMobileOpenedSelectorFlag = false;
                $('.wrap3 .filter_mob').removeClass('active').removeClass('active-static');

				$('.the_best_header').removeClass('mobile_hide');
                var s_link = $('#movie_item_formats_line').data('clear-href');
                var srel = s_link;
                if(s_link.indexOf('#') > -1) {
                    s_link = s_link.split('#')[0] + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1" + "#" + s_link.split('#')[1];
                } else {
                    s_link = s_link + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                }
                load_schedule_fn(s_link, srel);

                return false;
            });

        }

        init_format_btn();

        function change_date(v, step_type, date) {
            if(app.worker_state) {
                var lnk = $("#js_single_movie_date").data('dates-link'), surl = "";

                if(date){
                    if(date == "today") {
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                    } else {
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + 'day=' + date + "&ajax=1";
                    }
                } else {
                    if ($("#js_single_movie_date")[0].hasAttribute("data-today") && $("#js_single_movie_date").attr("data-today") == $("#js_single_movie_date").val()) {
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                    } else if ($("#js_single_movie_date")[0].hasAttribute("data-tomorrow") && $("#js_single_movie_date").attr("data-tomorrow") == $("#js_single_movie_date").val()){
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + "day=tomorrow&ajax=1";
                    } else {
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + 'date=' + $("#js_single_movie_date").val() + "&ajax=1";
                    }
                }

                if(step_type == "back") {
                    surl = window.location.href.split("#")[0] + (window.location.href.split("#")[0].indexOf("?") > 0 ? "&" : "?") + "ajax=1";
                }

                $("#ajax_movie_content_load").addClass("disactive_ajax");
                $.ajax({
                    url: surl
                }).done(function (data) {
					if(data.day_of_week_num){
						if(data.day_of_week_num == 2)
							$('#supervtornik_msg').show();
						else
							$('#supervtornik_msg').hide();
					}
                    $("#ajax_movie_content_load").html(data.content);
                    init_format_btn();

					if(data.dates_link) $("#js_single_movie_date").data('dates-link', data.dates_link);

                    $("#js_single_movie_date").closest("div").find("h2").html(data.schedule_header);
                    document.title = data.title;
                    $("#ajax_movie_content_load").removeClass("disactive_ajax");
                    send_gtm_single_item_data();
                    app.local_ad.init();
                }).fail(function () {
                    $("#ajax_movie_content_load").removeClass("disactive_ajax");
                });

                if(step_type != "back") {
                    if($("#js_single_movie_date").val() == "") {
                        window.history.pushState("", "", window.location.href.split("?")[0]);
                    } else {
                        if ($("#js_single_movie_date")[0].hasAttribute("data-today") && $("#js_single_movie_date").attr("data-today") == $("#js_single_movie_date").val()) {
                            window.history.pushState("", "", window.location.href.split("?")[0]);
                        } else if ($("#js_single_movie_date")[0].hasAttribute("data-tomorrow") && $("#js_single_movie_date").attr("data-tomorrow") == $("#js_single_movie_date").val()) {
                            window.history.pushState("", "", "?day=tomorrow");
                        } else {
                            window.history.pushState("", "", "?date=" + $("#js_single_movie_date").val());
                        }
                    }
                }
            }

        };

        // Срабатывает только при навигации (назад/вперед)
        window.onpopstate = function () {
            app.worker_state = false;
            var date_component = getUrlParameter("date");
            if(date_component) {
                if(date_component == "today") {
                    document.querySelector("#js_single_movie_date")._flatpickr.setDate($("#js_single_movie_date").attr("data-today"));
                } else if (date_component == "tomorrow") {
                    document.querySelector("#js_single_movie_date")._flatpickr.setDate($("#js_single_movie_date").attr("data-tomorrow"));
                } else {
                    document.querySelector("#js_single_movie_date")._flatpickr.setDate(date_component);
                }
            } else {
                if($("#js_single_movie_date")[0].hasAttribute("data-today") && $("#js_single_movie_date").attr("data-today") != "") {
                    document.querySelector("#js_single_movie_date")._flatpickr.setDate($("#js_single_movie_date").attr("data-today"));
                } else {
                    document.querySelector("#js_single_movie_date")._flatpickr.setDate($("#js_single_movie_date").attr("data-dates").split(",")[0]);
                }
            }


			var set_date_val = $("#js_single_movie_date").closest("div").find(".single_card_date_input.flatpickr-input.form-control.input").val();
			if(set_date_val) $("#js_single_movie_date").closest("div").find("h2").html("Расписание на " + set_date_val);

            app.worker_state = true;
            change_date({}, "back");
        };

        var s_dates = $("#js_single_movie_date").data("dates");
        if(typeof(s_dates) == 'undefined') s_dates = '';
        var date_picker = flatpickr("#js_single_movie_date",{
            disableMobile: "true",
            enable: s_dates.split(','),
            altInput: false,
            altFormat: "F j, Y",
            onChange: function(selectedDates, dateStr, instance) {
                change_date(selectedDates);

                /*$("#js_single_movie_date").closest("div").find("h2").html("Расписание на " + $("#js_single_movie_date").closest("div").find(".single_card_date_input.flatpickr-input.form-control.input").val()); */

            },
            onOpen: [
                function(selectedDates, dateStr, instance) {
                    var element = $(".flatpickr-calendar.open");
                    if(element.find(".rest_btn").length <= 0) {
                        element.addClass("rest_calendar");
                        var today = $("#js_single_movie_date")[0].hasAttribute("data-today") && $("#js_single_movie_date").attr("data-today") != "",
                            tomorrow = $("#js_single_movie_date")[0].hasAttribute("data-tomorrow") && $("#js_single_movie_date").attr("data-tomorrow") != "";

                        if(tomorrow) {
							element.addClass("have_today_tomorrow");
                            element.prepend($("<a href=\"" + $("#js_single_movie_date").data('dates-link') + "?day=tomorrow\" class='rest_btn btn_tomorrow col " + (today ? "col-md-6" : "col-md-12") + "'>Завтра</a>"));
                            element.find(".btn_tomorrow").on("click", function (e) {
                                e.preventDefault();
                                instance.setDate($("#js_single_movie_date").attr("data-tomorrow"));
                                instance.close();
                                change_date(selectedDates, "", "tomorrow");
                            });
                        }

                        if($("#js_single_movie_date")[0].hasAttribute("data-today") && $("#js_single_movie_date").attr("data-today") != "") {
							element.addClass("have_today_tomorrow");
                            element.prepend($("<a href=\"" + $("#js_single_movie_date").data('dates-link') + "\" class='rest_btn btn_today col " + (tomorrow ? "col-md-6" : "col-md-12") + "'>Сегодня</a>"));

                            element.find(".btn_today").on("click", function (e) {
                                e.preventDefault();
                                instance.setDate($("#js_single_movie_date").attr("data-today"));
                                instance.close();
                                change_date(selectedDates, "", "today");
                            });
                        }
                    }
                },
            ]
        });

    },



    // кинотеатры
    init_cinemas : function() {
        if($('.js_cinemas_cinema_select').length > 0) $('.js_cinemas_cinema_select').selectric({});
        if($('.js_cinemas_format_select').length > 0) $('.js_cinemas_format_select').selectric({});
    },

	init_simple_calendar: function(){
            var date_picker = flatpickr(".js_simple_calendar",{
                disableMobile: "false",
                altInput: true,
                altFormat: "F j, Y",
                onChange: function(selectedDates, dateStr, instance) {},
                onOpen: [
                    function(selectedDates, dateStr, instance){},
                ]
            });
	},

    // Карточка кинотеатра
    init_single_cinema: function () {

        // отправка данных GTM
        function send_gtm_single_cinema_data(){
            if($('.gtm_point').length == 1){
                var pthis = $('.gtm_point');
                var gtm_obj = {point: { format: pthis.data('gtm-format'), date: pthis.data('gtm-date')}, testGroup: window.ab};

                var items = [];
                var filmIds = {};
                $('.gtm_movie').each(function(){
                    var pthis_i = $(this);

                    if(!filmIds[pthis_i.data('gtm-list-item-filmid')]){
                        filmIds[pthis_i.data('gtm-list-item-filmid')] = true;
                        var cdata = {filmId: pthis_i.data('gtm-list-item-filmid'), filmName: pthis_i.data('gtm-list-item-filmname'), genre: pthis_i.data('gtm-list-item-genre') ? pthis_i.data('gtm-list-item-genre').split(',') : [], format:pthis_i.data('gtm-list-item-format') ? pthis_i.data('gtm-list-item-format').split(',') : [] };
                        items.push(cdata);
                    }
                });
                gtm_obj.point.items = items;
                if(typeof(dataLayer) != 'undefined') dataLayer.push(gtm_obj);
                logger('send_gtm_single_cinema_data');
                logger(gtm_obj);

            }

        }

        send_gtm_single_cinema_data();

        function init_format_btn() {
            $(".js_change_cinema_shedule_format").on("click", function (e) {
                e.preventDefault();
                logger($(this).attr("href") + ($(this).attr("href").indexOf('?') > -1 ? '&' : '?') + "ajax=1");

                var s_link = $(this).attr("href");
                var srel = s_link;
                if (s_link.indexOf('#') > -1) {
                    s_link = s_link.split('#')[0] + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1" + "#" + s_link.split('#')[1];
                } else {
                    s_link = s_link + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                }


                $("#ajax_cinema_content_load").addClass("disactive_ajax");
                $.ajax({
                    url: s_link
                }).done(function (data) {
                    $("#ajax_cinema_content_load").html(data.content).promise().done(function () {
                        app.shedule_click();
                        init_format_btn();
                        init_type_btn();
//                         app.scrollObjects.reset_header();
//                         app.scrollObjects.reset_formats();
						app.scrollObjects.reinit();

                        logger("replace_state");
                        window.history.pushState("", "", srel);
                        app.local_ad.init();
                        if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
                    });

                    $("#js_single_cinema_date").closest("div").find("h2").html(data.schedule_header);
                    document.title = data.title;
                    send_gtm_single_cinema_data();
                    $("#ajax_cinema_content_load").removeClass("disactive_ajax");
                }).fail(function () {
                    $("#ajax_cinema_content_load").removeClass("disactive_ajax");
                });
            });
        };

        function init_type_btn() {
            $(".js_cinema_type_link").on("click", function (e) {
                e.preventDefault();
                if (!$(this).hasClass("active")) {
                    $(".js_cinema_type_link.active").removeClass("active");
                    $(this).addClass("active");

                    var s_link = $(this).attr("href"),
                        srel = s_link;
                    if(s_link.indexOf('#') > -1) {
                        s_link = s_link.split('#')[0] + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1" + "#" + s_link.split('#')[1];
                    } else {
                        s_link = s_link + (s_link.indexOf('?') > -1 ? '&' : '?') + "ajax=1";
                    }

                    $("#ajax_cinema_content_load").addClass("disactive_ajax");
                    $.ajax({
                        url: s_link
                    }).done(function (data) {
                        $("#ajax_cinema_content_load").html(data.content).promise().done(function () {
                            app.shedule_click();
                            init_format_btn();
                            init_type_btn();
//                             app.scrollObjects.reset_header();
//                             app.scrollObjects.reset_formats();
							app.scrollObjects.reinit();
                            app.local_ad.init();
                            logger("replace_state");
                            window.history.pushState("", "", srel);
							if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
                        });

                        $("#js_single_cinema_date").closest("div").find("h2").html(data.schedule_header);
                        document.title = data.title;
                        $("#ajax_cinema_content_load").removeClass("disactive_ajax");
                        send_gtm_single_cinema_data();
                    }).fail(function () {
                        $("#ajax_cinema_content_load").removeClass("disactive_ajax");
                    });
                }
            });
        }

        init_format_btn();
        init_type_btn();
//         app.scrollObjects.reset_header();
//         app.scrollObjects.reset_formats();
		app.scrollObjects.reinit();

        // Single cinema change_date
        function change_date(v, step_type, date) {

            if (app.worker_state) {
                var lnk = $("#js_single_cinema_date").data('dates-link'),
                surl = "";
                var js_cinema_type_link = '';

                // При необходимости используем обычные ссылки вместо ajax-переходов
                var use_hard_links = false;
                if($("#js_single_cinema_date").data('hard-links')) use_hard_links = true;

                if($(".js_cinema_type_link.active").length) js_cinema_type_link = $(".js_cinema_type_link.active").attr("data-type");

                if(date){
                    if(date == 'today'){
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + (use_hard_links ? '&':"&ajax=1") + (js_cinema_type_link ? '&sched=' + js_cinema_type_link : '');
                    }else if(date == 'tomorrow'){
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + 'day=' + date + (use_hard_links ? '&':"&ajax=1") + (js_cinema_type_link ? '&sched=' + js_cinema_type_link : '');
                    }else{
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + 'date=' + date + (use_hard_links ? '&':"&ajax=1") + (js_cinema_type_link ? '&sched=' + js_cinema_type_link : '');
                    }

                } else {
                    if($("#js_single_cinema_date")[0].hasAttribute("data-tomorrow") && $("#js_single_cinema_date").attr("data-tomorrow") == $("#js_single_cinema_date").val()) {
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + "day=tomorrow"+ (use_hard_links ? '&':"&ajax=1") + (js_cinema_type_link ? '&sched=' + js_cinema_type_link : '');
                    } else if($("#js_single_cinema_date")[0].hasAttribute("data-today") && $("#js_single_cinema_date").attr("data-today") == $("#js_single_cinema_date").val()) {
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + (use_hard_links ? '':"ajax=1") + (js_cinema_type_link ? '&sched=' + js_cinema_type_link : '');
                    } else {
                        surl = lnk + (lnk.indexOf('?') > -1 ? '&' : '?') + 'date=' + $("#js_single_cinema_date").val() + (use_hard_links ? '':"&ajax=1") + (js_cinema_type_link ? '&sched=' + js_cinema_type_link : '');
                    }
                }


                if (step_type == "back") {
                    surl = window.location.href.split("#")[0] + (use_hard_links ? '' : (window.location.href.split("#")[0].indexOf("?") > 0 ? "&" : "?") + "ajax=1");
                }

                if(use_hard_links) return location.href=surl;

                $("#ajax_cinema_content_load").addClass("disactive_ajax");
                $.ajax({
                    url: surl,
                }).done(function (data) {
					if(data.day_of_week_num){
						if(data.day_of_week_num == 2)
							$('#supervtornik_msg').show();
						else
							$('#supervtornik_msg').hide();
					}
                    $("#ajax_cinema_content_load").html(data.content).promise().done(function () {
                        app.shedule_click();
                        init_format_btn();
                        init_type_btn();
//                         app.scrollObjects.reset_header();
//                         app.scrollObjects.reset_formats();
						app.scrollObjects.reinit();
                        send_gtm_single_cinema_data();
                        app.local_ad.init();
                        if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
                    });

                    $("#js_single_cinema_date").closest("div").find("h2").html(data.schedule_header);
                    document.title = data.title;

                    $("#ajax_cinema_content_load").removeClass("disactive_ajax");

                    if (step_type != "back") {
                        var date_component = "";
                        if(date) {
                            date_component = date == "today" ? "" : "day=" + date;
                        } else {
                            if($("#js_single_cinema_date")[0].hasAttribute("data-tomorrow") && $("#js_single_cinema_date").attr("data-tomorrow") == $("#js_single_cinema_date").val()) {
                                date_component = "day=tomorrow";
                            } else if($("#js_single_cinema_date")[0].hasAttribute("data-today") && $("#js_single_cinema_date").attr("data-today") == $("#js_single_cinema_date").val()) {
                                date_component = "";
                            } else {
                                date_component = $("#js_single_cinema_date").val() == "" ? "" : "date=" + $("#js_single_cinema_date").val();
                            }
                        }

                        var type_component = $(".js_cinema_type_link.active").attr("data-type") == "" ? "" : 'sched=' + $(".js_cinema_type_link.active").attr("data-type");
                        surl = date_component + (date_component == "" ? "" : type_component != "" ? "&" : "") + type_component;

                        if (surl) {
                            window.history.pushState("", "", "?" + surl);
                        } else {
                            window.history.pushState("", "", window.location.href.split("?")[0]);
                        }
                    }
                }).fail(function () {
                    $("#ajax_cinema_content_load").removeClass("disactive_ajax");
                });
            }
        };

        window.onpopstate = function () {
            app.worker_state = false;
            var date_component = getUrlParameter("date");
            if(date_component) {
                if(date_component == "today") {
                    document.querySelector("#js_single_cinema_date")._flatpickr.setDate($("#js_single_cinema_date").attr("data-today"));
                } else if (date_component == "tomorrow") {
                    document.querySelector("#js_single_cinema_date")._flatpickr.setDate($("#js_single_cinema_date").attr("data-tomorrow"));
                } else {
                    document.querySelector("#js_single_cinema_date")._flatpickr.setDate(date_component);
                }
            } else {
                if($("#js_single_cinema_date")[0].hasAttribute("data-today") && $("#js_single_cinema_date").attr("data-today") != "") {
                    document.querySelector("#js_single_cinema_date")._flatpickr.setDate($("#js_single_cinema_date").attr("data-today"));
                } else {
                    document.querySelector("#js_single_cinema_date")._flatpickr.setDate($("#js_single_cinema_date").attr("data-dates").split(",")[0]);
                }
            }
            app.worker_state = true;
            change_date({}, "back");
        };

        if(false) {
            $("#js_single_cinema_date").on("change", function () {
                change_date($(this).val());
            })
        } else {
            var s_dates = $("#js_single_cinema_date").data("dates");
            if(typeof(s_dates) == 'undefined') s_dates = '';
            var date_picker = flatpickr("#js_single_cinema_date",{
                disableMobile: "false",
                enable: s_dates.split(','),
                altInput: true,
                altFormat: "F j, Y",
                onChange: function(selectedDates, dateStr, instance) {
                    change_date(selectedDates);
                },
                onOpen: [
                    function(selectedDates, dateStr, instance){
                        var element = $(".flatpickr-calendar.open");
                        if(element.find(".rest_btn").length <= 0) {
                            element.addClass("rest_calendar");

                            var today = $("#js_single_cinema_date")[0].hasAttribute("data-today") && $("#js_single_cinema_date").attr("data-today") != "",
                                tomorrow = $("#js_single_cinema_date")[0].hasAttribute("data-tomorrow") && $("#js_single_cinema_date").attr("data-tomorrow") != "";


                            if(tomorrow) {
								element.addClass("have_today_tomorrow");
                                element.prepend($("<a href=\"" + $("#js_single_cinema_date").data('dates-link') + "?day=tomorrow\" class='rest_btn btn_tomorrow col "+ (today ? "col-md-6" : "col-md-12") + "'>Завтра</a>"));
                                element.find(".btn_tomorrow").on("click", function (e) {
                                    e.preventDefault();
                                    instance.setDate($("#js_single_cinema_date").attr("data-tomorrow"));
                                    instance.close();
                                    change_date(selectedDates, "", "tomorrow");
                                });
                            }

                            if(today) {
								element.addClass("have_today_tomorrow");
                                element.prepend($("<a href=\"" + $("#js_single_cinema_date").data('dates-link') + "\" class='rest_btn btn_today col " + (tomorrow ? "col-md-6" : "col-md-12") + "'>Сегодня</a>"));

                                element.find(".btn_today").on("click", function (e) {
                                    e.preventDefault();
                                    instance.setDate($("#js_single_cinema_date").attr("data-today"));
                                    instance.close();
                                    change_date(selectedDates, "", "today");
                                });
                            }
                        }
                    },
                ]
            });

            $(".shedule_header_left h2").on("click", function () {
                date_picker.open();
            });
        };

    },

	init_single_cinema2: function () {

		// отправка данных GTM
		function send_gtm_single_cinema_data(){
			if($('.gtm_point').length == 1){
				var pthis = $('.gtm_point');
				var gtm_obj = {point: { format: pthis.data('gtm-format'), date: pthis.data('gtm-date')}, testGroup: window.ab};

				var items = [];
				var filmIds = {};
				$('.gtm_movie').each(function(){
					var pthis_i = $(this);

					if(!filmIds[pthis_i.data('gtm-list-item-filmid')]){
						filmIds[pthis_i.data('gtm-list-item-filmid')] = true;
						var cdata = {filmId: pthis_i.data('gtm-list-item-filmid'), filmName: pthis_i.data('gtm-list-item-filmname'), genre: pthis_i.data('gtm-list-item-genre') ? pthis_i.data('gtm-list-item-genre').split(',') : [], format:pthis_i.data('gtm-list-item-format') ? pthis_i.data('gtm-list-item-format').split(',') : [] };
						items.push(cdata);
					}
				});
				gtm_obj.point.items = items;
				if(typeof(dataLayer) != 'undefined') dataLayer.push(gtm_obj);
				logger('send_gtm_single_cinema_data2');
				logger(gtm_obj);

			}

		}
		send_gtm_single_cinema_data();

		// отображение карты
		$('.wrap9 .show_hide').on('click', '.toggle', function () {
			if($(this).data('run-once-fn') && $(this).data('run-flag') == "0"){
				eval($(this).data('run-once-fn') + '();');
				$(this).data('run-flag', 1);
			}
			$(this).toggleClass('active');
			$(this).parent().find('.hide').slideToggle(100);
		});



		$('.wrap9 .toggle_block').on('click', '.name, .val', function () {
			$(this).closest('.toggle_block').toggleClass('active');
			$(this).closest('.toggle_block').find('.hide_block').slideToggle(100);

		});
		$('.wrap9 .tags').on('input', '.input input', function () {
			var val = $(this).val();
			if (val != ''){
				$(this).closest('.input').find('.clear_input').show();
			} else {
				$(this).closest('.input').find('.clear_input').hide();
			}
		});


		$('.wrap9 .tags').on('click', '.input .clear_input', function () {
			$(this).closest('.input').find('input').val('');
			$(this).hide();
		});


// 		$('.wrap9 .tags').on('click', '.group div, .toggle', function () {
// 			$(this).toggleClass('checked');
// 			return false;
// 		});


		$('.wrap9').on('click', '.more', function () {
			$(this).parent().find('.hide').removeClass('hide');
			$(this).hide();
			return false;
		});
// 		$('.tags').on('click', '.clear', function () {
// 			var div = $(".wrap9 .tags");
// 			div.find('.checked').removeClass('checked');
// 			div.find('.options').slideUp(0);
// 			div.removeClass('active');
// 			div.find('input').prop('checked', false);
// 			return false;
// 		});

		// открытие селекторов
		$('.wrap9').on('click', '.select .val', function () {
			$('.wrap9 .select .options').slideUp(0);
			$('.wrap9 .select').removeClass('active');
			$(this).parent().find('.options').slideToggle(0);
			$(this).parent().toggleClass('active');
		});

		// Сокрытие селекторов в случае клика вне зоны фильтров
		$(document).on('click', function (e) {
			var div = $(".wrap9 .select");
			if (!div.is(e.target)
				&& div.has(e.target).length === 0) {
				div.find('.options').slideUp(0);
				div.removeClass('active');
			};
		})


		$('.wrap9').on('click', '.select .options .check_p', function () {
			if ($(this).hasClass('checked')) {
				$('.select .options .check_p').removeClass('checked');
				var val  =  $(this).closest('.select').find('.name').text();
			} else {
				$('.select .options .check_p').removeClass('checked');
				$(this).addClass('checked');
				var val  = $(this).text();
			}
			$(this).closest('.select').find('.val').text(val);
		});
		$('.wrap9').on('click', '.toggle_block .check_p', function () {

			if ($(this).hasClass('checked')) {
				$('.toggle_block .check_p').removeClass('checked');
				var val  =  '';
			} else {
				$('.toggle_block .check_p').removeClass('checked');
				$(this).addClass('checked');
				var val  = $(this).text();
			}
			$(this).closest('.toggle_block').find('.val').text(val);
		});
		$('.wrap9 .sort').on('click', 'a', function () {
			$(this).parent().find('a').removeClass('active');
			$(this).addClass('active');
			return false
		});


// 		$('.wrap9 .filter_mob').on('click', '.reset', function () {
// 			$('.wrap9 .filter_mob .toggle').removeClass('checked');
// 			return false;
// 		});
		$('.wrap9 .popup_box').on('click', '.close', function () {
			$(this).closest('.popup_box').fadeOut(100);
			return false;
		});

		$('.wrap9 .slider .owl-carousel').owlCarousel({
			items:2,
			margin: 8,
			nav:true,
			navText: ['',''],
			dots:false,
			loop : false,
			responsiveClass:true,
			responsive:{
				0:{
					items:2,
					stagePadding: 30
				},
				460:{
					items:3,
					stagePadding: 30
				},
				630:{
					items:4,
					stagePadding: 0
				},
				991:{
					items:4
				}
			}
		});

		// смена дат
		var filter_obj = calc_filter_obj();
		window.fo = filter_obj;
		function calc_filter_obj(){
			var filter_data = {};
			var date_elem = $('.js_select_date.checked:first');
			if(date_elem.data('day')){
				filter_data.day = date_elem.data('day');
			}else if(date_elem.data('date')){
				filter_data.date = date_elem.data('date');
			}


			var time_keys = {};
			$('.js_select_time').each(function(){
				if($(this).hasClass('checked')){
					time_keys[$(this).data('time')] = true;
				}else{
					time_keys[$(this).data('time')] = false;
				}
			});

			var tmp_time_arr = [];
			for(var key in time_keys){
				if(time_keys[key]) tmp_time_arr.push(key);
			}

			if(tmp_time_arr.length > 0 ){
				filter_data['time[]'] = tmp_time_arr;
			}else{
				filter_data['time[]'] = '';
			}

			var fomats_keys = {};
			$('.wrap9 .tags .js_select_format_wrap').find('.js_select_format.checked').each(function(){
				fomats_keys[$(this).data('format')] = true;
			});


			var tmp_formats_arr = [];
			for(var key in fomats_keys){
				if(fomats_keys[key]) tmp_formats_arr.push(key);
			}

			if(tmp_formats_arr.length > 0 ){
				filter_data['formats[]'] = tmp_formats_arr;
			}else{
				filter_data['formats[]'] = '';
			}


			var tmp_hall_types_arr = [];
			$('input.js_select_hall_type:checked').each(function(){
				tmp_hall_types_arr.push($(this).data('hall-type'));
			});

			if(tmp_hall_types_arr.length > 0 ){
				filter_data['hall_types[]'] = tmp_hall_types_arr;
			}else{
				if(typeof(filter_data['hall_types[]']) != 'undefined') delete filter_data['hall_types[]'];
			}

			if($('.js_select_child.checked').length > 0) filter_data.child = 1;

			window.history.replaceState(filter_data, '', location.href);
			return filter_data;
		}


		$('.wrap9 .tags .js_select_date_wrap').on('click', '.js_select_date:not(.disabled)', function () {
			$('.js_select_date').removeClass('checked');

			$('.js_select_date[data-date='+$(this).data('date')+']').addClass('checked');

			$(this).data('day') ? filter_obj.day = $(this).data('day') : filter_obj.day = '';
			$(this).data('date') && !$(this).data('day') ? filter_obj.date = $(this).data('date') : filter_obj.date = '';

			if($(this).hasClass('js_soon')){
				load_schedule(filter_obj, true, false);
			}else{
				load_schedule(filter_obj);
			}
			return false;
		});


		$('.wrap9 .tags .js_select_time_wrap').on('click', '.js_select_time:not(.disabled), .js_select_time.disabled.checked', function () {

			var click_element = $('.js_select_time[data-time='+$(this).data('time')+']');
			if(!click_element.hasClass('checked')){
				click_element.addClass('checked');
// 				time_keys[$(this).data('time')] = true;
// 				$(this).data('time') ? filter_obj.time = $(this).data('time') : filter_obj.time = '';
			}else{
				click_element.removeClass('checked');
// 				$('.js_select_time').removeClass('checked');
// 				time_keys[$(this).data('time')] = false;
// 				if(typeof(filter_obj.time) != 'undefined') delete filter_obj.time;

			}

			var time_keys = {};
			$('.js_select_time').each(function(){
				if($(this).hasClass('checked')){
					time_keys[$(this).data('time')] = true;
				}else{
					time_keys[$(this).data('time')] = false;
				}
			});

			var tmp_time_arr = [];
			for(var key in time_keys){
				if(time_keys[key]) tmp_time_arr.push(key);
			}

			if(tmp_time_arr.length > 0 ){
				filter_obj['time[]'] = tmp_time_arr;
			}else{
				filter_obj['time[]'] = '';
			}

			load_schedule(filter_obj);
			return false;
		});




		$('.wrap9 .tags .js_select_format_wrap').on('click', '.js_select_format:not(.disabled), .js_select_format.checked.disabled', function () {
			if(!$(this).hasClass('checked')){
				$('.js_select_format_wrap').find('.js_select_format[data-format="' + $(this).data('format') + '"]').addClass('checked')
				$('.wrap9 .tags .js_select_format_wrap_mobile').find('input.js_select_format[data-format=' + $(this).data('format') + ']').prop('checked', true);
			}else{
				$('.js_select_format_wrap').find('.js_select_format[data-format="' + $(this).data('format') + '"]').removeClass('checked')
				$('.wrap9 .tags .js_select_format_wrap_mobile').find('input.js_select_format[data-format=' + $(this).data('format') + ']').prop('checked', false);
			}



			var fomats_keys = {};
			$('.wrap9 .tags .js_select_format_wrap').find('.js_select_format.checked').each(function(){
				fomats_keys[$(this).data('format')] = true;
			});


			var tmp_formats_arr = [];
			for(var key in fomats_keys){
				if(fomats_keys[key]) tmp_formats_arr.push(key);
			}

			if(tmp_formats_arr.length > 0 ){
				filter_obj['formats[]'] = tmp_formats_arr;
			}else{
				filter_obj['formats[]'] = '';
			}

			load_schedule(filter_obj);
			return false;
		});
		$('.wrap9 .tags .js_select_format_wrap_mobile').on('change', 'input.js_select_format:not(.disabled)', function () {
			logger('change formt');
			logger($(this).data('format'));
			logger($(this).prop('checked'));
			if($(this).prop('checked') && !$('.wrap9 .tags .js_select_format_wrap').find('.js_select_format[data-format="' + $(this).data('format') + '"]').hasClass('checked')){
				$('.wrap9 .tags .js_select_format_wrap:first').find('.js_select_format[data-format="' + $(this).data('format') + '"]').click();
			}else if(!$(this).prop('checked') && $('.wrap9 .tags .js_select_format_wrap').find('.js_select_format[data-format="' + $(this).data('format') + '"]').hasClass('checked')){
				$('.wrap9 .tags .js_select_format_wrap:first').find('.js_select_format[data-format="' + $(this).data('format') + '"]').click();
			}
			return false;
		});



		$('.wrap9 .tags .js_select_hall_type_wrap').on('change', 'input.js_select_hall_type.desktop:not(.disabled), input.js_select_hall_type.desktop.disabled.checked', function (e) {
			var hall_type_keys = {};

			$('.js_select_hall_type.mobile').removeClass('checked');

			$('.js_select_hall_type_wrap').find('input.js_select_hall_type:checked').each(function(){
				$('.js_select_hall_type.mobile[data-hall-type="' + $(this).data('hall-type') + '"]').addClass('checked');
				if($(this).is(':checked')) hall_type_keys[$(this).data('hall-type')] = true;
			});

			var tmp_hall_types_arr = [];
			for(var key in hall_type_keys){
				if(hall_type_keys[key]) tmp_hall_types_arr.push(key);
			}

			if(tmp_hall_types_arr.length > 0 ){
				filter_obj['hall_types[]'] = tmp_hall_types_arr;
			}else{
				if(typeof(filter_obj['hall_types[]']) != 'undefined') delete filter_obj['hall_types[]'];
			}

			load_schedule(filter_obj);
			return false;
		});

		$('.wrap9 .tags .js_select_hall_type_wrap').on('click', 'div.js_select_hall_type.mobile:not(.disabled), div.js_select_hall_type.mobile.checked.disabled', function (e) {
			if($(this).hasClass('checked')){
				$('input.js_select_hall_type.desktop[data-hall-type="' + $(this).data('hall-type') + '"]').prop('checked', false).change();
			}else{
				$('input.js_select_hall_type.desktop[data-hall-type="' + $(this).data('hall-type') + '"]').prop('checked', true).change();
			}
		});




		$('.wrap9 .tags').on('click', '.js_select_child:not(.disabled), .js_select_child.disabled.checked', function () {
			if(!$(this).hasClass('checked')){
				$(this).addClass('checked');
				filter_obj.child = 1;
			}else{
				$(this).removeClass('checked');
				if(typeof(filter_obj.child) != 'undefined') delete filter_obj.child;

			}

			load_schedule(filter_obj);
			return false;
		});

		// Открытие мобильного фильтра
		$('.wrap9 .filter').on('click', '.button', function () {
			$('.wrap9 .filter_mob').addClass('active');
			return false;
		});

		// Закрытие мобильного фильтра
		$('.wrap9 .filter_mob').on('click', '.close', function () {
			$(this).closest('.filter_mob').removeClass('active');
			return false;
		});


		// Сброс фильтров
		$('.wrap9 .tags').on('click', '.clear, .filter_mob .body .buttons > a.reset', function () {
			var div = $(".wrap9 .tags");

			// Снимаем активность со всех кнопок
// 			div.find('.checked').removeClass('checked');

			// Аннулируем все выбранные залы
			$('.js_select_hall_type').addClass('disabled');
			$('input.js_select_hall_type').prop('disabled', true);
			$('div.js_select_hall_type').addClass('disabled');
			$('input.js_select_hall_type').prop('checked', false);
			$('div.js_select_hall_type').removeClass('checked');
			$('.js_select_hall_type_wrap .checkbox__text').addClass('disabled');
			hall_type_keys = {};

			$('.js_select_date').addClass('disabled');
			$('.js_select_date').removeClass('checked');
			if(filter_obj.date) delete filter_obj.date;
			if(filter_obj.day) delete filter_obj.day;

			$('.js_select_format').addClass('disabled');
			$('.js_select_format').removeClass('checked');
			$('input.js_select_format').prop('checked', false);
// 			fomats_keys = {};

			$('.js_select_time').removeClass('checked');

			div.find('.options').slideUp(0);
			div.removeClass('active');

			filter_obj = {};
			load_schedule(filter_obj);
			div.find('.filter_mob').removeClass('active');
			return false;
		});

		function update_formats_filter(available_list, get_data){
			$('.js_select_format').addClass('disabled');
			$('input.js_select_format').prop('disabled', true);
			$('.js_select_format_wrap_mobile .checkbox__text').addClass('disabled');

			available_list.forEach(function(cfmt){
				$('.js_select_format[data-format='+cfmt+']').removeClass('disabled');

				$('input.js_select_format[data-format='+cfmt+']').removeClass('disabled');
				$('input.js_select_format[data-format='+cfmt+']').prop('disabled', false);
				$('input.js_select_format[data-format='+cfmt+']').parent().find('.checkbox__text').removeClass('disabled');
			});

			if(get_data){ // get_data передается только в случае возврата через back по событию onpopstate
				if(get_data.formats && Array.isArray(get_data.formats)){
					$('.js_select_format').removeClass('checked');

					filter_obj['formats[]'] = [];
					get_data.formats.forEach(function(cfmt){
						$('.js_select_format[data-format='+cfmt+']').addClass('checked');
						filter_obj['formats[]'].push(cfmt);
					});

// 					$('.js_select_format.disabled.checked').removeClass('checked');
				}else{
					$('.js_select_format').removeClass('checked');
					filter_obj['formats[]'] = [];
				}
			}
		}

		function update_dates_filter(available_list, date_active){
			$('.js_select_date').addClass('disabled');
			$('.js_select_date').removeClass('checked');
			available_list.forEach(function(cdate){
				$('.js_select_date[data-date='+cdate+']').removeClass('disabled');
			});
			$('.js_select_date[data-date='+date_active+']').addClass('checked');
		}

// 		function update_times_filter(get_data){
// 			$('.js_select_time').removeClass('checked');
// 			$('.js_select_time').addClass('disabled');
// 			if(get_data && get_data.time){
// 				if(typeof(get_data.time) == 'string'){
// 					$('.js_select_time[data-time='+get_data.time+']').addClass('checked');
// 				}else if(Array.isArray(get_data.time)){
// 					get_data.time.forEach(function(ctime){
// 						$('.js_select_time[data-time='+get_data.time+']').addClass('checked');
// 					});
// 				}
// 			}
// 		}

		function update_child_filter(b_child_avail, get_data){
			$('.js_select_child').removeClass('checked');
			if(!b_child_avail){
				$('.js_select_child').addClass('disabled');
			}else{
				$('.js_select_child').removeClass('disabled');
			}
			if(get_data && get_data.child){
				filter_obj.child = 1;
				$('.js_select_child').addClass('checked');
			}else{
				if(typeof(filter_obj.child) != 'undefined') delete filter_obj.child;
			}
		}

		function update_hall_types_filter(available_list, get_data){
			$('.js_select_hall_type').addClass('disabled');
			$('input.js_select_hall_type').prop('disabled', true);
			$('div.js_select_hall_type').addClass('disabled');
			$('.js_select_hall_type_wrap .checkbox__text').addClass('disabled');

			available_list.forEach(function(cht){
				$('.js_select_hall_type[data-hall-type="'+cht+'"]').removeClass('disabled');
				$('input.js_select_hall_type[data-hall-type="'+cht+'"]').prop('disabled', false);
				$('div.js_select_hall_type[data-hall-type="'+cht+'"]').removeClass('disabled');
				$('.js_select_hall_type[data-hall-type="'+cht+'"]').parent().find('.checkbox__text').removeClass('disabled');
			});

			if(get_data){ // get_data передается только в случае возврата через back по событию onpopstate
				if(get_data.hall_types && Array.isArray(get_data.hall_types) && get_data.hall_types.length > 0){
					$('.js_select_hall_type.checked').removeClass('checked');
					$('input.js_select_hall_type:checked').prop('checked', false);
					filter_obj['hall_types[]'] = [];
					get_data.hall_types.forEach(function(cht){
						$('.js_select_hall_type[data-hall-type="'+cht+'"]').addClass('checked');
						$('.js_select_hall_type[data-hall-type="'+cht+'"]').prop('disabled', false);
						$('input.js_select_hall_type[data-hall-type="'+cht+'"]').prop('checked', true);
						filter_obj['hall_types[]'].push(cht);
					});
				}else{
					$('.js_select_hall_type.checked').removeClass('checked');
					$('input.js_select_hall_type:checked').prop('checked', false);
					filter_obj['hall_types[]'] = [];
				}
			}
		}

		function update_times_filter(available_list, get_data){
			$('.js_select_time').removeClass('checked');

			if(Array.isArray(available_list) && available_list.length > 0){
				$('.js_select_time').addClass('disabled');
				available_list.forEach(function(ctime){
					$('div.js_select_time[data-time="' + ctime + '"]').removeClass('disabled');
				});
			}

			if(get_data){ // get_data передается только в случае возврата через back по событию onpopstate
				if(get_data.time && Array.isArray(get_data.time) && get_data.time.length > 0){
					filter_obj['time[]'] = [];
					get_data.time.forEach(function(ctime){
						$('.js_select_time[data-time="' + ctime + '"]').addClass('checked');
						filter_obj['time[]'].push(ctime);
					});
				}else{
					filter_obj['time[]'] = [];
				}
			}
		}

		function load_schedule(params, b_no_push_state, ajax){
			if(typeof(ajax) == 'undefined') ajax = true;
			var r_url = window.location.pathname;
			if($('.js_filter_wrap').data('filter-url')) r_url = $('.js_filter_wrap').data('filter-url');
			var q_str = '';
			if(params){
				for(var key in params){
					if(!(key == 'day' && params[key] == 'today')){
						if(Array.isArray(params[key])){
							for(var i = 0; i < params[key].length; i++){
								if(params[key][i]){
									if(q_str) q_str += '&';
									q_str += key + '=' + params[key][i];
								}
							}
						}else{
							if(params[key]){
								if(q_str) q_str += '&';
								q_str += key + '=' + params[key];
							}
						}
					}
				}
			}
			var append_symb = '?'; if(r_url.indexOf('?') != -1) append_symb = '&';
			r_url += (q_str ? (append_symb + q_str) : '');
			if(!b_no_push_state){
				window.history.pushState(params, '', r_url);

			}

			if(!ajax) return location.href = r_url;

			$.ajax({
				url: r_url,
			}).done(function (data) {

				if(data.day_of_week_num && data.day_of_week_num == 2){
					$('#supervtornik_msg').show();
				}else{
					$('#supervtornik_msg').hide();
				}

				if(data.content) $("#ajax_cinema_content_load").html(data.content);
				if(data.schedule_header) $("h2.h2").html(data.schedule_header);

				if(data.dates_available || data.date_active) update_dates_filter(data.dates_available, data.date_active);
				if(data.formats_available) update_formats_filter(data.formats_available, data.get_data );
				if(data.hall_types_available) update_hall_types_filter(data.hall_types_available, data.get_data);

				if(typeof(data.child_available) != 'undefined') update_child_filter(data.child_available, data.get_data);

				if(data.times_available) update_times_filter(data.times_available, data.get_data);

				if(data.filter_values){
					var fv = data.filter_values;
					if(fv.formats) $('.js_select_format_wrap .val').html(fv.formats);
					if(fv.date) $('.js_select_date_wrap .val').html(fv.date);
					if(fv.hall_types) $('.js_select_hall_type_wrap .val').html(fv.hall_types);
					if(fv.time) $('.js_select_time_wrap .val').html(fv.time);
				}
				if(data.filter_using) $('.b_active_filter').show(); else $('.b_active_filter').hide();

// 					app.shedule_click();
// 					init_format_btn();
// 					init_type_btn();
// 					app.scrollObjects.reset_header();
// 					app.scrollObjects.reset_formats();
// 					app.scrollObjects.reinit();
// 					app.local_ad.init();
// 					logger("replace_state");
// 					window.history.pushState("", "", srel);


// 				$("#js_single_cinema_date").closest("div").find("h2").html(data.schedule_header);
				document.title = data.title;
// 				$("#ajax_cinema_content_load").removeClass("disactive_ajax");
				send_gtm_single_cinema_data();
			}).fail(function () {
// 				$("#ajax_cinema_content_load").removeClass("disactive_ajax");
			});
		}

		window.onpopstate = function (event){
			if(event.state != null){
				load_schedule(event.state, true);
			}
		}
	},

	init_cinemas_list2: function () {
		$('.wrap8').on('click', '.cinema .collapse', function () {
			$(this).toggleClass('shown');
			$(this).closest('.cinema').find('.time_block').slideToggle();
			logger($(this).data('show'));
			if (!$(this).hasClass('shown')) {
				$(this).text($(this).data('show'))
			} else {
				$(this).text($(this).data('hide'))
			}
		});
		$('.wrap8 .toggle_block').on('click', '.name, .val', function () {
			$(this).closest('.toggle_block').toggleClass('active');
			$(this).closest('.toggle_block').find('.hide_block').slideToggle(100);

		});
		$('.wrap8 .tags').on('input', '.input input', function () {
			var val = $(this).val();
			if (val != ''){
				$(this).closest('.input').find('.clear_input').show();
			} else {
				$(this).closest('.input').find('.clear_input').hide();
			}
		});
		$('.wrap8 .tags').on('click', '.input .clear_input', function () {
			$(this).closest('.input').find('input').val('');
			$(this).hide();
		});
		$('.wrap8 .tags').on('click', '.group div, .days div, .toggle', function () {
			$(this).toggleClass('checked');
			return false;
		});
		$('.wrap8').on('click', '.more', function () {
			$(this).parent().find('.hide').removeClass('hide');
			$(this).hide();
			return false;
		});
		$('.tags').on('click', '.clear', function () {
			var div = $(".wrap8 .select");
			div.find('.checked').removeClass('checked');
			div.find('.options').slideUp(0);
			div.removeClass('active');
			div.find('input').prop('checked', false);
			return false;
		});
		$('.wrap8').on('click', '.select .val', function () {
			$('.wrap8 .select .options').slideUp(0);
			$('.wrap8 .select').removeClass('active');
			$(this).parent().find('.options').slideToggle(0);
			$(this).parent().toggleClass('active');
		});
		$(document).on('click', function (e) {
			var div = $(".wrap8 .select");
			if (!div.is(e.target)
				&& div.has(e.target).length === 0) {
				div.find('.options').slideUp(0);
				div.removeClass('active');
			};
		})
		$('.wrap8').on('click', '.select .options .check_p', function () {
			if ($(this).hasClass('checked')) {
				$('.select .options .check_p').removeClass('checked');
				var val  =  $(this).closest('.select').find('.name').text();
			} else {
				$('.select .options .check_p').removeClass('checked');
				$(this).addClass('checked');
				var val  = $(this).text();
			}
			$(this).closest('.select').find('.val').text(val);
		});
		$('.wrap8').on('click', '.toggle_block .check_p', function () {
			if ($(this).hasClass('checked')) {
				$('.toggle_block .check_p').removeClass('checked');
				var val  =  '';
			} else {
				$('.toggle_block .check_p').removeClass('checked');
				$(this).addClass('checked');
				var val  = $(this).text();
			}
			$(this).closest('.toggle_block').find('.val').text(val);
		});
		$('.wrap8 .sort').on('click', 'a', function () {
			$(this).parent().find('a').removeClass('active');
			$(this).addClass('active');
			return false
		});
		$('.wrap8 .filter_mob').on('click', '.close', function () {
			$(this).closest('.filter_mob').removeClass('active');
			return false;
		});
		$('.wrap8 .filter').on('click', '.button', function () {
			$('.wrap8 .filter_mob').addClass('active');
			return false;
		});
		$('.wrap8 .filter_mob').on('click', '.reset', function () {
			$('.wrap8 .filter_mob .toggle').removeClass('checked');
			return false;
		});
		$('.wrap8 .popup_box').on('click', '.close', function () {
			$(this).closest('.popup_box').fadeOut(100);
			return false;
		});
// 		function fixed() {
// 			if ($('.tags .panel').css('display') != 'none'){
// 				var st = $(this).scrollTop();
// 				var top = $('.tags').offset();
// 				var h = $('.tags .panel').height();
// 				if (st <= top.top) {
// 					$('.tags .scroll').removeClass('fixed');
// 				} else {
// 					$('.tags').height(h);
// 					$('.tags .scroll').addClass('fixed');
// 				}
// 			} else {
// 				var st = $(this).scrollTop();
// 				var top = $('.tags').offset();
// 				var h = $('.tags .filter').outerHeight();
// 				if (st <= top.top) {
// 					$('.tags .scroll').removeClass('fixed');
// 					$('.tags').height('auto');
// 				} else {
// 					$('.tags').height(h);
// 					$('.tags .scroll').addClass('fixed');
// 				}
// 			}
// 		};
// 		fixed();
// 		$(window).scroll(fixed);

	},

	init_kinoteka_filters: function(){
		function searchText(str){
			if(!str) {
				$('[data-filter-search]').removeClass('kinoteka_filter_search_hide');
				$('.ad_wrap').removeClass('ad_wrap_hide2');
				return;
			}
			str = str.toLowerCase().replace(/\\/g, "\\\\").replace(/'/g, "\\'");
			$('.ad_wrap').addClass('ad_wrap_hide2');
			var elements = $(`[data-filter-search*='${str}']`);
			elements.removeClass('kinoteka_filter_search_hide');
			$('[data-filter-search]').not(elements).addClass('kinoteka_filter_search_hide');
		}

		var js_title_search_timeout = false;
		$('#js_title_search').on('input', function(e){

			if(js_title_search_timeout){
				clearTimeout(js_title_search_timeout);
				js_title_search_timeout = false;
			}
			var search_str = $(this).val();
			if(!search_str){
				searchText();
			} else {
				js_title_search_timeout = setTimeout(function(){
					searchText(search_str);
				}, 500);
			}
		});

		$('#js_genre_select').selectric({
            multiple: {
                separator: '',
                keepMenuOpen: true,
                maxLabelEntries: false
            },
            labelBuilder : function(e) {
				if($('#js_genre_select').val().length == 0)
					return 'Жанры';
                if($('#js_genre_select').val().length == 1)
                    return e.text;
                else if($('#js_genre_select').val()[0] == e.value) {
					var add_str = " жанр";
					var genres_length = $('#js_genre_select').val().length;
					if(/[02-9]{0,1}[2-4]$/.test(genres_length)) add_str = " жанра";
					if(/[02-9]{0,1}[5-90]$/.test(genres_length)) add_str = " жанров";
					if(/1[0-9]$/.test(genres_length)) add_str = " жанров";
                    return genres_length + add_str;
				} else
                    return "";
            },
// 			openOnFocus: false,
        }).on("change", function (e) {
            var slist = $('#js_genre_select').val();
			if(slist.length == 0) {
				$("[data-filter-genres]").removeClass('kinoteka_filter_genre_hide');
				$(".ad_wrap").removeClass('ad_wrap_hide1');

				$('.js_genre_toggle').css({"background-color": "#17082a"});
				$('.js_genre_toggle > span').css({"color": "#63c"});
				return;
			}

			$('.js_genre_toggle').each(function() {
				var pthis = $(this);
				var genreToggle = pthis.data('genre-toggle');

				if(slist.includes(genreToggle)){
					pthis.css({"background-color": "#63c"});
					pthis.find('span').css({"color": "#fff"});
				}else{
					pthis.css({"background-color": "#17082a"});
					pthis.find('span').css({"color": "#63c"});
				}
			});

			$(".ad_wrap").addClass('ad_wrap_hide1');
			$("[data-filter-genres]").each(function() {
				var pthis = $(this);

				var flag_founded = false;
				slist.forEach(function(cGenre) {
					if(flag_founded) return;

					if(-1 != pthis.data('filter-genres').indexOf(cGenre)) {
						flag_founded = true;
					}
				});

				if(!flag_founded){
					pthis.addClass('kinoteka_filter_genre_hide');
				} else {
					pthis.removeClass('kinoteka_filter_genre_hide');
				}
			});
        });
		$("#js_refresh_kinoteka_filters").on("click", function () {
            $('#js_genre_select').val([]).selectric('refresh');
			$('#js_title_search').val('');

			$('#js_title_search').trigger('input');
			$('#js_genre_select').trigger('change');
		});

		$('.js_genre_toggle').on('click', function(e){
			e.preventDefault();
			var pthis = $(this);
			var currGenreToggle = pthis.data('genre-toggle');
			if(!currGenreToggle) return;
			var arrCurrentGenres = $('#js_genre_select').val();
			if(!arrCurrentGenres || !Array.isArray(arrCurrentGenres)) return;
			if(arrCurrentGenres.includes(currGenreToggle)){
				arrCurrentGenres = arrCurrentGenres.filter(it => it != currGenreToggle);
				$('#js_genre_select').val(arrCurrentGenres).selectric('refresh');
				$('#js_genre_select').trigger('change');
			}else{
				arrCurrentGenres.push(currGenreToggle);
				$('#js_genre_select').val(arrCurrentGenres).selectric('refresh');
				$('#js_genre_select').trigger('change');
			}

		});
	},

    // фильтры расписания
    init_shedule_filters : function () {



        function send_gtm_list_items_data(){
            if($('.gtm_list_items').length == 1){
                var pthis = $('.gtm_list_items');
                var gtm_obj = {listing: { currency: 'RUB', format: 'all'}, testGroup: window.ab};
                gtm_obj.listing.type = pthis.data('gtm-list-type');
                var items = [];
                $('.movie_card').each(function(){
                    var cdata = {filmId: $(this).data('gtm-list-item-filmid'), filmName: $(this).data('gtm-list-item-filmname'), genre: $(this).data('gtm-list-item-genre') ? $(this).data('gtm-list-item-genre').split(',') : [], format: $(this).data('gtm-list-item-format') ? $(this).data('gtm-list-item-format').split(',') : [] };
                    items.push(cdata);
                });
                gtm_obj.listing.items = items;
                if(typeof(dataLayer) != 'undefined') dataLayer.push(gtm_obj);
                logger('send_gtm_list_items_data');
                logger(gtm_obj);
            }
        }

        /*
		 * todo
		 change_list_state
			step_type: back при возврате, что угодно при движении вперед
			update_dates_list: флаг обновления списка дат
			date: дата
			change_state: флаг обновления календаря
		 */

        function change_list_state(step_type, update_dates_list, date, change_state, change_genres) {
            /*if(update_dates_list) {

                document.querySelector("#js_single_date_select")._flatpickr.clear();
            } */

            if(app.worker_state) {
                var period_component = $('#js_single_when_select').length > 0 ? $('#js_single_when_select').val() : "";
				var genre_component = '';
				if($('#js_multi_type_select').val() && Array.isArray($('#js_multi_type_select').val()) && $('#js_multi_type_select').val().length > 0){
					var genres = $('#js_multi_type_select').val();
					for(var i = 0; i < genres.length; i++){
						genre_component += '&genre[]=' + genres[i];
					}
				}
				if(change_genres) genre_component = '';

				var date_component =  "";
                if(date) {
                    if(date == "today"){
                        date_component =  "";
                    }else if(date == "tomorrow"){
                        date_component =  "day=tomorrow";
                    }else{
                        date_component =  "date=" + date;
                    }

                } else if(update_dates_list) {
                    date_component = "";
                } else {
					if($("#js_single_date_select").length) {
						if($("#js_single_date_select")[0].hasAttribute("data-tomorrow") && $("#js_single_date_select").attr("data-tomorrow") == $("#js_single_date_select").val()) {
							date_component = "day=tomorrow";
						} else if($("#js_single_date_select")[0].hasAttribute("data-today") && $("#js_single_date_select").attr("data-today") == $("#js_single_date_select").val()) {
							date_component = "";
							document.querySelector("#js_single_date_select")._flatpickr.setDate();
						} else {
							date_component = $("#js_single_date_select").val() == "" ? "" : "date=" + $("#js_single_date_select").val();
						}
					}
                }

                surl = date_component + (period_component == "" ? "" : (date_component == "" ? "" : "&")) + period_component + genre_component;

                $("#js_shedule_content").addClass("disactive_ajax");
                $.ajax({
                    url: "?ajax=1" + (surl == "" ? "" : "&" + surl),
                }).done(function (data) {
                    app.worker_state = false;
                    $("#js_shedule_content").html(data.content);
                    $("#js_shedule_content").removeClass("disactive_ajax");
                    if(data.cities_popup) $("#geo_popup").html(data.cities_popup);
                    if(data.dates_link) $("#js_single_date_select").data('dates-link', data.dates_link);

                    if(data.title) document.title = data.title;

                    send_gtm_list_items_data();
                    app.local_ad.init();

                    if(update_dates_list) {

                        document.querySelector("#js_single_date_select")._flatpickr.set('enable', data.dates);

                    }

                    if(change_genres){
						if(data.genres_list && Array.isArray(data.genres_list)){
							$('#js_multi_type_select').find('option').remove();
							for(var s_item of data.genres_list){
								$('<option>', {value: s_item.genre_code, text: s_item.genre}).appendTo('#js_multi_type_select');
							}
							$('#js_multi_type_select').selectric('refresh');
						}
					}

                    if(step_type != "back") {
                        if (surl == "")
                            window.history.pushState("", "", window.location.href.split("?")[0]);
                        else
                            window.history.pushState("", "", "?" + surl);
                    }


                    if(change_state) {
                        if(data.dates.indexOf(data.date_today) >= 0) {
                            $("#js_single_date_select").attr("data-today", data.date_today);
                            $(".btn_today").css({"display":"block"});
                        } else {
                            $(".btn_today").css({"display":"none"});
                        }

                        if(data.dates.indexOf(data.date_tomorrow) >= 0) {
                            $("#js_single_date_select").attr("data-today", data.date_tomorrow);
                            $(".btn_tomorrow").css({"display":"block"});
                        } else {
                            $(".btn_tomorrow").css({"display":"none"});
                        }

                        if(data.dates.indexOf(data.date_today) >= 0 && data.dates.indexOf(data.date_tomorrow) >= 0) {
                            if($(".btn_today").hasClass("col-md-12")) $(".btn_today").removeClass("col-md-12");
                            if($(".btn_tomorrow").hasClass("col-md-12")) $(".btn_tomorrow").removeClass("col-md-12");

                            $(".btn_tomorrow").addClass("col-md-6");
                            $(".btn_today").addClass("col-md-6");

                        } else {
                            if($(".btn_today").hasClass("col-md-6")) $(".btn_today").removeClass("col-md-6");
                            if($(".btn_tomorrow").hasClass("col-md-6")) $(".btn_tomorrow").removeClass("col-md-6");

                            $(".btn_tomorrow").addClass("col-md-12");
                            $(".btn_today").addClass("col-md-12");
                        }


                    }
                    app.worker_state = true;

					if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
                }).fail(function () {
                    $("#js_shedule_content").removeClass("disactive_ajax");
                });
            }
        };

        window.onpopstate = function (event) {
            app.worker_state = false;

            if(getUrlParameter("date")) {
                date_component = getUrlParameter("date");
            } else if (getUrlParameter("day")) {
                date_component = getUrlParameter("day");
            }



			var date_component = getUrlParameter("date");
			var period_component = getUrlParameter("when");
			var genre_component = getUrlParametersAll("genre[]");
			change_flag = true;



            if(period_component && $('#js_single_when_select').length > 0 && $('#js_single_when_select').prop('selectedIndex') != 1) {
                $('#js_single_when_select').prop('selectedIndex', 1).selectric('refresh');
                change_flag = true;
            } else if($('#js_single_when_select').length > 0 && $('#js_single_when_select').prop('selectedIndex') != 0) {
                $('#js_single_when_select').prop('selectedIndex', 0).selectric('refresh');
                change_flag = true;
            }

            if(date_component) {
                if(date_component == "today") {
                    document.querySelector("#js_single_date_select")._flatpickr.setDate();
                } else if (date_component == "tomorrow") {
                    document.querySelector("#js_single_date_select")._flatpickr.setDate($("#js_single_date_select").attr("data-tomorrow"));
                } else {
                    document.querySelector("#js_single_date_select")._flatpickr.setDate(date_component);
                }
            } else {
                document.querySelector("#js_single_date_select")._flatpickr.setDate();
            }


            if(Array.isArray(genre_component)) {
				$('#js_multi_type_select').val(genre_component).selectric('refresh');
			}else{
				$('#js_multi_type_select').val([]).selectric('refresh');
			}

            app.worker_state = true;
            if(change_flag) change_list_state("back");
        }; // Конец onpopstate

        $('#js_single_when_select').selectric().on("change", function () {
            change_list_state("next", true, false, true, true);

            var period_component = $('#js_single_when_select').val();

            document.querySelector("#js_single_date_select")._flatpickr.setDate();
        });


        flatpickr("#js_single_date_select", {
            disableMobile: "true",
            onChange: function (selectedDates, dateStr, instance) {
                change_list_state(false, false, dateStr, false, true);
            },
            enable: typeof($("#js_single_date_select").data("dates")) == 'undefined' ? [] : $("#js_single_date_select").data("dates").split(','),
            altInput: true,
            altFormat: "F j, Y",
            onOpen: [
                function (selectedDates, dateStr, instance) {
                    // logger(instance.calendarContainer);
                    var element = $(".flatpickr-calendar.open");
                    if(element.find(".rest_btn").length <= 0) {
                        element.addClass("rest_calendar");
                        var today = $("#js_single_date_select")[0].hasAttribute("data-today") && $("#js_single_date_select").attr("data-today") != "";
                        var tomorrow = $("#js_single_date_select")[0].hasAttribute("data-tomorrow") && $("#js_single_date_select").attr("data-tomorrow") != "";

                        if(tomorrow) {
							element.addClass("have_today_tomorrow");
                            // element.prepend($("<button class='rest_btn btn_tomorrow col " + (today ? "col-md-6" : "col-md-12") + "'>Завтра</button>"));
                            var dates_link = $("#js_single_date_select").data('dates-link');
                            element.prepend($("<a href=\"" + dates_link + (dates_link.indexOf('?') > -1 ? "&" : "?") + "day=tomorrow\" class='rest_btn btn_tomorrow col " + (today ? "col-md-6" : "col-md-12") + "'>Завтра</a>"));
                            element.find(".btn_tomorrow").on("click", function (e) {
                                e.preventDefault();
                                instance.setDate($("#js_single_date_select").attr("data-tomorrow"));
                                instance.close();
                                change_list_state(false, false, "tomorrow", false, true);
                            });
                        }

                        if(today) {
							element.addClass("have_today_tomorrow");
                            // element.prepend($("<button class='rest_btn btn_today col " + (tomorrow ? "col-md-6" : "col-md-12") + "'>Сегодня</button>"));
                            element.prepend($("<a href=\"" + $("#js_single_date_select").data('dates-link') + "\" class='rest_btn btn_today col " + (today ? "col-md-6" : "col-md-12") + "'>Сегодня</a>"));
                            element.find(".btn_today").on("click", function (e) {
                                e.preventDefault();
                                instance.setDate();
                                instance.close();
                                change_list_state(false, false, "today", false, true);
                            });
                        }
                    }
                    // logger(element.css("top"));
                }
            ]
        });


        $('#js_multi_type_select').selectric({

            multiple: {
                separator: '',
                keepMenuOpen: true,
                maxLabelEntries: false
            },
            labelBuilder : function(e) {
				if($('#js_multi_type_select').val().length == 0)
					return 'Жанры';
                if($('#js_multi_type_select').val().length == 1)
                    return e.text;
                else if($('#js_multi_type_select').val()[0] == e.value) {
					var add_str = " жанр";
					var genres_length = $('#js_multi_type_select').val().length;
					if(/[02-9]{0,1}[2-4]$/.test(genres_length)) add_str = " жанра";
					if(/[02-9]{0,1}[5-90]$/.test(genres_length)) add_str = " жанров";
					if(/1[0-9]$/.test(genres_length)) add_str = " жанров";
                    return genres_length + add_str;
				} else
                    return "";
            },
// 			openOnFocus: false,
        }).on("change", function () {
            var slist = $('#js_multi_type_select').val();
			var selected_date = false;
			if($("#js_single_date_select").val()) selected_date = $("#js_single_date_select").val();
			change_list_state('next', false, selected_date, false, false);
        });


        send_gtm_list_items_data();

        $("#js_refresh_movie_filters").on("click", function () {
            $('#js_single_when_select').prop('selectedIndex', 0).selectric('refresh');
            $('#js_multi_type_select').val([]).selectric('refresh');
            document.querySelector("#js_single_date_select")._flatpickr.clear();


        });

        // Open/close mobile filters block
        $(".shedule_filters_toggle .shedule_filters_header").on("click", function () {
            var element = $(this).closest(".shedule_filters_toggle");
            if(element.hasClass("active")) {
                element.removeClass("active");
            } else {
                element.addClass("active");
            }
        });


    }, //end init_shedule_filters

    // Виджет быстрой поку


	generated_sber_login_button: false,
    generate_iframe_popup_login: function(origin_page){
		logger('generate_iframe_popup_login');
		if(!this.generated_sber_login_button) {
			startAuthSberID();
			this.generated_sber_login_button = true;
		}
		modalOpen($("[data-auth]"));

		return;
		auth.loginUser(function(){
			app.auth.init_user_block(auth.getUserDetails());
		});
    },



    // инициализация табов только подсветка
    init_tabs : function () {


		$(".movie_card_mobile_open").on("click", function(){
            if($(this).hasClass("active")) {
                $(this).removeClass("active");
                $(".movie_card_mobile_toggel").removeClass("active");
            } else {
                $(this).addClass("active");
                $(".movie_card_mobile_toggel").addClass("active");
            }
        });


    },





    // общая инициализация
    init_common_features : function () {

		// кастомный select надстройка над sekect-тегом
        var selectric_selects = $('select.js_selectric');
        if(selectric_selects.length > 0) selectric_selects.selectric();

		// Смена города в списках кинотеатров на странице акций (внизу)
        $('select#action_cinemas_city_select').on('change', function(){
            $('.action_item_city_cinemas:visible').hide();
            $('.action_item_city_cinemas[data-city-code='+ $(this).val() +']').show();
        });

    },

    //
    init_responsive_tabs : function () {
		// используется на странице /bonus/faq/
        // $(".tab_content").hide();
		let lastOpenedId = "tab1";
		let bMobileVariant = !window.matchMedia("(min-width: 1140px)").matches;
        const matchMedia = window.matchMedia("(min-width: 1140px)");

		matchMedia.addEventListener("change", function(matchesData){
			if(matchesData.matches) {
				bMobileVariant = false;
				changeDesktopMobile({bMobileVariant});
			} else {
				bMobileVariant = true;
				changeDesktopMobile({bMobileVariant});
			}

		});

		function changeDesktopMobile(data) {
			if( data && data.bMobileVariant === false ) {
				$(".tab_content").hide();
				$(".tab_drawer_heading").removeClass("d_active");
				$(".mob_quest_block").removeClass("active");

				$('#' + lastOpenedIndex).addClass("active");
				$("#" + lastOpenedIndex).fadeIn();

				$("ul.tabs li").removeClass("active");
				$("ul.tabs li[rel^='" + lastOpenedIndex + "']").addClass("active");
			}
		}


        $(".tab_content:first").show();
		lastOpenedIndex = "tab1";

        // if in tab mode
        $("ul.tabs li").click(function() {
            if(!$(this).hasClass("active")) {
                $(".tab_content").hide();
                var activeTab = $(this).attr("rel");
				lastOpenedIndex = activeTab;
                logger("#"+activeTab);
                $("#"+activeTab).fadeIn();

				if (window.matchMedia("(min-width: 1140px)").matches) {
					$("ul.tabs li").removeClass("active");
				}
                $(this).addClass("active");


                // меняем URL
                window.history.replaceState( {} , 'foo', window.location.pathname + '#' + activeTab );

                $(".tab_drawer_heading").removeClass("d_active");
                $(".tab_drawer_heading[rel^='"+activeTab+"']").addClass("d_active");
            }

        });

        if (window.matchMedia("(min-width: 1140px)").matches) {
            // вызовы на scroll окна
            $(window).scroll(function () {
				if(bMobileVariant) return;
                // если проскролили окно с ответом на 40 пикселей к границе окна
//                  console.log ("scrollTop() - .offset().top = " +  ($(document).scrollTop() - $(".faq_block").offset().top));



                if($(document).scrollTop() - $(".faq_block").offset().top > 40) {


					logger($(document).scrollTop(), $(".faq_block").offset().top, $("footer").offset().top);

                    if(
						$(document).scrollTop() - $(".faq_block").offset().top > 0  // прокрутка домотала до .faq_block (блок с вопросами)
						&&
						$(document).scrollTop() + 250 < $("footer").offset().top // прокрутка не домотала до footer-блока (отступ футера)
					) {
                        //  закрепляем FAQ блок при скролле окна

                        // $('.faq_block .tab_container').css('position', 'fixed').css('top', 110).css('bottom', "auto").css('left', $(".tabs").offset().left + $(".faq_block .tabs").width()).css('bottom', "auto");
                        $('.faq_block .tab_container').css('position', 'sticky').css('top', 100);

                    } else {
                        // $('.faq_block .tab_container').css('position', 'absolute').css('top', "auto").css("bottom", 20).css('left', 395);
                        $('.faq_block .tab_container').css('position', 'sticky').css('top', 100);
                    }
                } else {
                    // скролим как обычно
                    // $('.faq_block .tab_container').css('position', 'static');
                    $('.faq_block .tab_container').css('position', 'sticky').css('top', 100);
                }
            });
        }



        // события на моб FAQ
        $(".tab_drawer_heading").click(function() {
            var d_activeTab = $(this).attr("rel");
			if(!$(this).hasClass("d_active")) {
				lastOpenedIndex = d_activeTab;
//                 $(".tab_content").hide();

                $("#"+d_activeTab).fadeIn();

//                 $(".tab_drawer_heading").removeClass("d_active");
                $(this).addClass("d_active");

                // выделяем контейнер
//                 $(".mob_quest_block").removeClass("active");
                $(this).parent().addClass("active");


//                 $("ul.tabs li").removeClass("active");
                $("ul.tabs li[rel^='" + d_activeTab + "']").addClass("active");

                // меняем URL
                window.history.replaceState( {} , 'foo', window.location.pathname + '#' + d_activeTab );
            } else {
				$("#"+d_activeTab).fadeOut();
				$(this).removeClass("d_active");
				$(this).parent().removeClass("active");
				$("ul.tabs li[rel^='" + d_activeTab + "']").removeClass("active");
			}
        });

        $('ul.tabs li').last().addClass("tab_last");

    },



    // в расписнии кинотеатра во вкладке "по времени" обрабатывает клики по линии с сеансом
    shedule_click : function () {
        $(".shedule_time_line").on("click", function() {
            if($(this).find(".shedule_time_movie_card").hasClass("active"))
                return 0;

            if($(".shedule_time_movie_card.active").length > 0) {
                $(".shedule_time_movie_card.active").removeClass("active");
            }

            $(this).find(".shedule_time_movie_card").addClass("active");
        });
    },


    // баннерная сеть
    local_ad : {

        b_flag_working: false,
        b_first_run: true,

        init: function(){
            if(app.local_ad.b_flag_working) return;
            if($('.ad_wrap:not(.activated):visible').length > 0){

                app.local_ad.b_flag_working = true;
                var banner_len = 0;
                var geo_code = '';
                var page_code = '';
                var page_type = '';
                var page_template = '';

                var movie_id = '';
                var cinema_id = '';

				var isksm = (getCookie("k_sessionId") ? 1 : 0);

                var selector = $('.ad_wrap:not(.activated):visible');
                selector.each(function(){
                    var pth = $(this);
                    if(pth.data('num')) banner_len += pth.data('num');

                    if(pth.data('geo')) geo_code = pth.data('geo');
                    if(pth.data('page-code')) page_code = pth.data('page-code');
                    if(pth.data('page-type')) page_type = pth.data('page-type');
                    if(pth.data('template')) page_template = pth.data('template');
                    if(pth.data('movie-id')) movie_id = pth.data('movie-id');
                    if(pth.data('cinema-id')) cinema_id = pth.data('cinema-id');
                });



                $.ajax({
                   url: "https://kinoteatr.ru/cgi-bin/banner2.pl",
                   async: true,
                   method: "GET",
                   dataType: "json",
                   data: {
                        banners_total: banner_len,
                        region: geo_code,
                        page_code,
                        page_type,
                        template: page_template,
                        movie_id,
                        cinema_id,
						isksm
                   },
                   success: function(result){
                        if(result && Array.isArray(result) && result.length > 0){

							var gtm_promotions = [];
							result.forEach(function(item, index){
								item.position = (index+1);
								gtm_promotions.push({
									id: item.id,
									position: item.position,
									name: item.name
								})
							});

                            selector.each(function(){
                                var pth = $(this);
                                pth.addClass('activated');
                                if((pth.data('min-num') && pth.data('min-num') > 0 && result.length >= pth.data('min-num')) || !pth.data('min-num')){
                                    app.local_ad.insertBanners(result, pth);
                                    app.local_ad.b_flag_working = false;
                                    if(app.local_ad.b_first_run){
                                        $(window).bind('resize',app.local_ad.init);
                                    }
                                }
                            });


							if(typeof(dataLayer) != 'undefined') dataLayer.push({
								'event': 'ecommerce_promoview',
								'ecommerce': {
									'promoView': {
										'promotions': gtm_promotions
									}
								}
							});

                        }
                   }
                });


            }
        },

		sendClickGtm: function(e){
			var pth = $(this);

			app.delayGtm({
				'event': 'ecommerce_promoclick',
				'ecommerce': {
					'promoClick': {
						'promotions': [{
							id: pth.attr('data-id'),
							name: pth.attr('data-name'),
							position: pth.attr('data-position'),
						}]
					}
				}
			});

		},
        insertBanners: function (banners, element){
			if(!element.data('num')) return;
            var num = element.data('num');
            var new_element = $('<div>', {class: "wrap wrap_images js-actions"});
            var b_have_elements = false;

            for(var i = 0; i < num; i++){
                if(banners.length > 0){
                    var b_element = banners.shift();
                    if(element.hasClass('noframe')){
                        //element.append($('<a>', {href: b_element.href, target: "_blank"}).append($('<img>', {src: b_element.img, class: "actions lazyload"})));
                        element.append($('<a>', {href: b_element.href, target: "_blank",  rel: "noreferrer", "data-position": b_element.position, "data-id": b_element.id, "data-name": b_element.name}).append($('<img>', {class: "actions lazyload"}).attr("data-src", b_element.img)).on('click', app.local_ad.sendClickGtm));
                    }else{

                        //new_element.append($('<a>', {href: b_element.href, target: "_blank"}).append($('<img>', {src: b_element.img, class: "actions lazyload"})));
                        new_element.append($('<a>', {href: b_element.href, target: "_blank",  rel: "noreferrer", "data-position": b_element.position, "data-id": b_element.id, "data-name": b_element.name}).append($('<img>', {class: "actions lazyload"}).attr("data-src", b_element.img)).on('click', app.local_ad.sendClickGtm));
                    }

                    b_have_elements = true;
                }
            }
            if(b_have_elements){
                if(!element.hasClass('noframe')){
                    if(element.hasClass('wideframe')){
                        element.append($('<div>',{class: "wrap_images_actions"}).append(new_element));
                    }else{
                        element.append($('<div>',{class: "wrap_images_actions"}).append(new_element));
                    }

                }

            }
        }

    },

	schedule_banners: {
		init: function(){

			var wrapper = $('.supervtornik_banner_wrapper');
			if( !wrapper.length ) return;

			var filter = wrapper.data('filter');

			$.ajax({
				url: "/sbn/",
				async: true,
				method: "GET",
				dataType: "json",
				data: filter,
				success: function(result){
					if(result.sch_banner_link) $('a', wrapper).attr('href', result.sch_banner_link);

					if(result.sch_banner_pic_desktop) {
						$('.hide-sm.hide-xs img', wrapper).attr('src', result.sch_banner_pic_desktop).on('load', function(){
							$('.hide-sm.hide-xs.vhidden', wrapper).removeClass('vhidden');
						});
					}
					if(result.sch_banner_pic_tablet) {
						$('.hide-md.hide-xs img', wrapper).attr('src', result.sch_banner_pic_tablet).on('load', function(){
							$('.hide-md.hide-xs.vhidden', wrapper).removeClass('vhidden');
						});
					}
					if(result.sch_banner_pic_mobile) {
						$('.hide-sm.hide-md img', wrapper).attr('src', result.sch_banner_pic_mobile).on('load', function(){
							$('.hide-sm.hide-md.vhidden', wrapper).removeClass('vhidden');
						});
					}
				}
			});



		}
	},

    attached_forms : {

        insert_element_id: 'attached_form',
        insert_element_selector: '#attached_form',
        form_id: false,
        default_city_code: false,
		schedule_template: false,
		no_autoload: false,

        init: function(){
            var o = $(app.attached_forms.insert_element_selector);
            if(o.length > 0 && o.data('form-id') && o.data('default-city-code')){

				if(o.data('no-autoload')){
					this.no_autoload = true;
				}
				if(o.data('template')){
					this.template = o.data('template');
				}
                app.attached_forms.initEvent(o.data('form-id'), o.data('default-city-code'));
			}
        },

        initEvent: function(form_id, default_city_code, addParams = {}){
            if( !form_id ) return;
			app.attached_forms.form_id = form_id;
            app.attached_forms.default_city_code = default_city_code;
            if(this.no_autoload) return;
			app.attached_forms.load_form(default_city_code, addParams);
        },
        load_form: function(city_code, other_params = {}){
            let sendData = Object.assign({
					form_id: app.attached_forms.form_id,
                    city_code: city_code
			}, other_params);

			if(this.template){
				sendData.template = this.template;
			}
            $.ajax({
                  url: '/ajaxForms/',
                  async: true,
                  dataType: 'json',
                  data: sendData
              }).done(function(data) {
                  if(data.status) $(app.attached_forms.insert_element_selector).html(data.content);
              });

      }

    },// attached forms

    // подключаемое расписание
    attached_schedule : {

        insert_element_id: 'attached_schedule',
        insert_element_selector: '#attached_schedule',
        change_city_selector: '#schedule_change_city',
        calendar_selector: '#schedule_calendar',
        schedule_id: false,
        default_city_code: false,
		schedule_template: false,
		no_autoload: false,

        init: function(){
            app.attached_schedule.initChangeCityLinks();
            var o = $(app.attached_schedule.insert_element_selector);
            if(o.length > 0 && o.data('schedule-id') && o.data('default-city-code')){
				if(o.data('no-autoload')){
					this.no_autoload = true;
				}
				if(o.data('template')){
					this.template = o.data('template');
				}
                app.attached_schedule.initEvent(o.data('schedule-id'), o.data('default-city-code'));
			}
        },
        initChangeCityLinks: function(){
            $(document).on('click', '.sched2_change_region', function(e){
                e.preventDefault();
                var city_code = $(this).data('city-code');
                if(city_code) app.attached_schedule.load_schedule(city_code);
            });
        },
        initScheduleElements: function(){
            $(app.attached_schedule.change_city_selector).selectric();


            $(app.attached_schedule.change_city_selector).on('change', function(e){
              e.preventDefault();
              app.attached_schedule.load_schedule($(this).val());
            });

            var dates_list = $("#schedule_calendar").data('dates');
            var aDatesList = [];
            if(dates_list) aDatesList = dates_list.split(',');
            var date_picker = flatpickr(app.attached_schedule.calendar_selector,{
                disableMobile: "true",
                enable: aDatesList,
                altInput: true,
                altFormat: "F j, Y",
                onChange: function(selectedDates, dateStr, instance) {
                  app.attached_schedule.load_schedule($('#schedule_change_city').val(), {dates: dateStr});
                }
            });
        },
        initEvent: function(schedule_id, default_city_code, addParams = {}){
            app.attached_schedule.schedule_id = schedule_id;
            app.attached_schedule.default_city_code = default_city_code;
            if(this.no_autoload) return;
			app.attached_schedule.load_schedule(default_city_code, addParams);
            app.attached_schedule.initScheduleElements();

            $('.change_region_schedule').on('click', function(e){
              e.preventDefault();
              var pthis = $(this);
              $.ajax({
                      url: pthis.data('canonical'),
                      async: true,
                      data:{
                          city_code: pthis.data('city-code')
                      }
                  }).done(function(data) {
                      $(app.attached_schedule.insert_element_selector).html(data);
                      if(pthis.data('activate-selectric')) $(pthis.data('activate-selectric')).selectric();
                      if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
                  });

            });
        },
        load_schedule: function(city_code, other_params = {}){
            let sendData = Object.assign({
					schedule_id: app.attached_schedule.schedule_id,
                    city_code: city_code
			}, other_params);

			if(this.template){
				sendData.template = this.template;
			}
            $.ajax({
                  url: '/schedule2/',
                  async: true,
                  dataType: 'json',
                  data: sendData
              }).done(function(data) {
                  if(data.status) $(app.attached_schedule.insert_element_selector).html(data.content);
                  app.attached_schedule.initScheduleElements();
                  if(typeof(app.ecommerce.initListEvents) == 'function') app.ecommerce.initListEvents();
              });

      }

    },// attached schedule
    service : {
        init: function() {
            this.popups();
            this.openWidget();
			this.payEvents();
			this.delayedEvents();
        },

		delayedEvents: function(){
			if( typeof(delayedEvents) != 'undefined' ){
				if(Array.isArray(delayedEvents)) {
					delayedEvents.forEach(it => {
						if(typeof(it) == 'function') it();
					});
				}
			}
		},
        popups: function(){
            var pth = this;

			var send_data = {};
			if(window.pt) 					send_data.page_type = window.pt;
			if(window.city_id) 				send_data.city_id = window.city_id;
			if(window.movie_id) 			send_data.movie_id = window.movie_id;
			if(window.movie_code) 			send_data.movie_code = window.movie_code;
			if(window.cinema_code) 			send_data.cinema_code = window.cinema_code;
			if(window.cinema_id) 			send_data.cinema_id = window.cinema_id;
			if(window.event_category_id)	send_data.event_category_id = window.event_category_id;
			if(location.pathname)			send_data.url = location.pathname;

			// для раздела Кимноподарок не вызываем
			if (/\/podarok\//.test(window.location.pathname)){
				return;
			}


            $.ajax({
                  url: '/service/',
                  async: true,
                  dataType: 'json',
                  data: send_data
              }).done(pth.popups_cb);
        },

        // всплывашка с объявлением
        popups_cb: function(data){
			logger("popups_cb");
            var pth = app.service;
            if(data.popups && Array.isArray(data.popups) && data.popups.length > 0){

                var popup_data = data.popups[0];

				if(popup_data.popup_type && popup_data.popup_type == 'message'){
					$('<div class="col-md-12 col-sm-12 implace_message"></div>').html('<div class="implace_message_inner">' + popup_data.popup_text + '</div>').append('<br>').insertAfter('#implace_message_placer');
				}else if(popup_data.popup_type && popup_data.popup_type == 'js' && popup_data.js_exec){
					if(/\(.*\)/.test(popup_data.js_exec)){
						eval(popup_data.js_exec);
					}else{
						if(typeof(globalThis[popup_data.js_exec]) == 'function'){
							globalThis[popup_data.js_exec]();
						}
					}
				}else{
					$('#widget_popup').remove();
					var email_form = '';
					if(popup_data.email_form) email_form = popup_data.email_form;



					// проверяем что не показывали еще сегодня -- и только тогда показываем
					if( popup_data.popup_id ) {
						if  (getCookie("k_cityNotWorking" + popup_data.popup_id)) return;

						if (popup_data.interval_in_minutes > 0 ){
							createCookieMinutes("k_cityNotWorking" + popup_data.popup_id, "defined", popup_data.interval_in_minutes);
						} else {
							createCookie("k_cityNotWorking" + popup_data.popup_id, "defined", 1);
						}
					}



					// Внисано фиксированный ИП
					var popup = $('<div id="widget_popup" style="display: none;" class="cpopup"><div class="popup_content special"><p class="popup_header">'
						/*+ popup_data.popup_title*/ +'</p><p style="margin-top: 0px;">' + popup_data.popup_text
						+ '</p><a id="service_popup_close"><img src="/application/data/images/close_button.svg"></a>'
						+ email_form
						+ '</div><div class="popup_layer popup_close"></div></div>');

					// только для ID -- В КИНО без QR кода, а с промокодом :)
					if (popup_data.popup_id == 71){
						var this_height = 446;
						// console.log('71 popup detected', );

						if (mobileAndTabletcheck() && $(window).width() < 720){
							var maxwidth = "max-width: 97% !important;";
						}
						popup = $('<div id="widget_popup" style="display: none;background: url(/application/data/images/qr_code_poster.jpg); background-size: contain;     border-radius: 5px; ' + maxwidth + '" class="cpopup">'
							+'<a id="service_popup_close"><img src="/application/data/images/close_button.svg"></a>'
							+'<div class="popup_layer popup_close" style="display:none;"></div></div>');

						$(window).resize(function(){
						  $('#widget_popup').height($('#widget_popup').width() * 0.865);
						});
					}


					$("body").append(popup);
					$.fancybox.open({
						src  : '#widget_popup',
						type : 'inline',
						touch: false,
					});

					// только для ID -- В КИНО без QR кода, а с промокодом :)
					$('#widget_popup').height($('#widget_popup').width() * 0.865);

					$('#service_popup_close').on('click', function(){$.fancybox.close();});

					// событие на кнопку уведомить
					$("#service_popup_send_email, #service_popup_email_subscribe_submit").on("click", function(e) {
    					var btn_id = "service_popup_send_email";
						var obj = {
								method: "informCityOpening",
								params: {
									popup_id: popup_data.popup_id,
									email: $("input[name='form_city_email']").val(),
									city: $("input[name='form_city_code']").val(),
								}
						};

						if($(this).attr('id') == "service_popup_email_subscribe_submit"){
							obj.method = "popupWindowEmailSubscribe";
							btn_id = "service_popup_email_subscribe_submit";
						}

						$.ajax({
						    method: "POST",
						    data: JSON.stringify(obj),
						    url: "https://kinoteatr.ru/cgi-bin/api.pl",
						    dataType: "json"
						}).done(function (data) {
// 							console.log("Ok! Email сохранен");
							createCookie("k_cityNotWorking" + popup_data.popup_id, "defined", 365);
							$('#' + btn_id).parent().prev().hide();
							$('#' + btn_id).text('Готово').off('click').on('click', function(){$.fancybox.close();});


						}).fail(function(data) {
							app.alert("Сервер не отвечает");
						});


    				});// on click

				}
            }
            if(data.cinema_unavailable && window.cinema_id && data.cinema_unavailable[window.cinema_id] && window.pt && window.pt == 'cinema'){
				pth.show_cinema_unavaliable_popup();
			}

            if(data.show_mobile_app_popup){pth.show_mobile_app_popup();}

        },

        show_mobile_app_popup: function(){
            var pth = this;
            $.ajax({
                  url: '/service/mobile_app_popup/',
                  async: true,
                  dataType: 'html'
              }).done(pth.show_mobile_app_popup_cb);
        },

		show_cinema_unavaliable_popup: function(){
            var pth = this;
            $.ajax({
                  url: '/service/cinema_unavailable_popup/',
                  async: true,
                  dataType: 'html'
              }).done(pth.show_cinema_unavaliable_popup_cb);
        },

		show_cinema_unavaliable_popup_cb: function(data){
			$('body').append(data);

			var $popup_instance = $.fancybox.open({
				src: '#widget_popup',
				type: 'inline',
				smallBtn: false,
				toolbar: false,
			});

			$('#cinema_popup_btn_close, .auth-close').click(function(){
				$popup_instance.close();
			});
		},

        show_mobile_app_popup_cb: function(data){
            $('body').append(data);

            $('#close_subscribe_banner').on('click', function(e){
                e.preventDefault();
                $.ajax({
                    url: '/service/hide_mobile_app_popup/',
                    async: true,
                    dataType: 'json'
                }).done(function(){
                    $('.subscribe_banner').remove();
                });
            });

            $('#mobile_app_banner_use').on('click', function(e){
                e.preventDefault();
                var href = $(this).attr('href');
                $.ajax({
                    url: '/service/hide_mobile_app_popup/',
                    async: true,
                    dataType: 'json'
                }).done(function(){
                    location.href = href;
                });
            });

        },

        openWidget: function(){
            var pth = this;
            if(typeof(window.openWidget) == 'undefined') return;
			var selector = $('.buy_seance[data-id='+window.openWidget+']');

			if(selector.length == 0) {
				selector = $('#seance_link_' + window.openWidget);
			}

            if(selector.length > 0){
                var href = selector.attr('href');
                if(/^javascript:/.test(href)){
                    eval(href);
                }else{
                    selector.click();
                }
            }else{
                pth.popups_cb({popups:[{popup_title: "Сеанс не найден", popup_text: "Возможно сеанс отменен или уже прошел"}]});
            }
        },
		arrPayEvents: [],
		payEvents: function(){
			logger('payEvents started');
            var pth = this;
			var params = window.location.search.replace('?','').split('&').reduce(
				function(p,e){
					var a = e.split('=');
					p[ decodeURIComponent(a[0])] = decodeURIComponent(a[1]);
					return p;
				},
				{}
			);
// 			console.log(params.option, params.option == 'PayEnd', params.basketId, params.orderId);
			if(params.option && params.option == 'PayEnd' && params.basketId && params.orderId){
				if(typeof(widget) == 'undefined'){
					this.arrPayEvents.push(function(){widget.showStep4({BuySessionId: params.basketId, OrderId:params.orderId});});
				}else{
					widget.showStep4({BuySessionId: params.basketId, OrderId:params.orderId});
				}

			}
			if(params.option && params.option == 'PayCancel' && params.basketId && params.orderId){
				if(typeof(widget) == 'undefined'){
					this.arrPayEvents.push(function(){widget.cancelPayment({BuySessionId: params.basketId, OrderId:params.orderId});});
				}else{
					widget.cancelPayment({BuySessionId: params.basketId, OrderId:params.orderId});
				}

				document.addEventListener('paymentCancelled', function(){
					var cHref = location.href;
					cHref = cHref.replace(/(\?|&)option=PayCancel/, '$1');
					cHref = cHref.replace(/&&/, '&');
					cHref = cHref.replace(/(\?|&)basketId=[^&$]+/, '$1');
					cHref = cHref.replace(/&&/, '&');
					cHref = cHref.replace(/(\?|&)orderId=[^&$]+/, '$1');
					cHref = cHref.replace(/&&/, '&');
					cHref = cHref.replace(/&$/, '');
					cHref = cHref.replace(/\?$/, '');
					history.replaceState({}, '', cHref);
				}, {once: true});

			}


        }


    },
    scrollObjects : {


		// Версия заголовка 2
        bMobileOpenedSelectorFlag: false,
		mainMenuOffsetTop: false,


		fix_elements: function(){

			var st = $(window).scrollTop();

			if($('.tags .panel').length > 0){
				if ($('.tags .panel').css('display') != 'none'){

					var top = $('.tags').offset();
					var h = $('.tags .panel').height();
					var menu_h = $('.header').height();

					if (st <= top.top - menu_h) {
						$('.tags .scroll').removeClass('fixed');
					} else {
						$('.tags').height(h);
						$('.tags .scroll').addClass('fixed');
					}
				} else {

					var top = $('.tags').offset();
					var h = $('.tags .filter').outerHeight();
					var menu_h = $('.header').height();
					if (st <= top.top - menu_h) {
						$('.tags .scroll').removeClass('fixed');
						$('.tags').height('auto');
					} else {
						$('.tags').height(h);
						$('.tags .scroll').addClass('fixed');
					}
				}
			}

			app.scrollObjects.formats_fix_v1();

		},



		formats_fix_v1_top: false,
		formats_fix_v1_height: 0,


		formats_fix_v1: function(){
			if(!$('.shedule_format_list').length || !$('.shedule_format_wrap').length || !$('.header')) return;


// 			if(app.scrollObjects.formats_fix_v1_height == 0 && $('.shedule_format_wrap').height() > 0)
// 				app.scrollObjects.formats_fix_v1_height = $('.shedule_format_wrap').height();

			if (window.pageYOffset > $('.shedule_format_wrap').offset().top - $('.header').height()) {
				var el = $('.shedule_format_list:not(.fixed_shedule_format_list)');
				var el_h = el.height();
				el.addClass("fixed_shedule_format_list");
				$('.shedule_format_wrap').height(el_h);

			} else {
				$('.shedule_format_list.fixed_shedule_format_list').removeClass("fixed_shedule_format_list");
			}

		},


		init: function(){
			if($('.tags .panel').length > 0 || $('.header').length > 0 || $('.shedule_format_list').length > 0){
				app.scrollObjects.fix_elements();
				app.scrollObjects.formats_fix_v1(); // Фиксация старых форматов
				$(window).scroll(app.scrollObjects.fix_elements);
			}

			$(window).resize(app.scrollObjects.reinit);

		},


		reinit: function(){
			if($('.tags .panel').length > 0 || $('.header').length > 0 || $('.shedule_format_list').length > 0) app.scrollObjects.fix_elements();
		},

		// конец: Версия заголовка 2
    },


    // Ecommerce
    ecommerce : {
        init : function(){
//             return;
            // Активация списков фильмов для Ecommerce
            // параллельно для элементов списка ставятся события для click-ов по конкретному событию - происходит отправка данных о списке по которому кликнули
            this.initListEvents();
            this.initClickEvents();
        },
        initListEvents : function(){
//             return;
            var category = document.title;
            if($('.breadcrumbs, .breadscrums').length == 1){
                var tmpCat = '';
                $('.breadcrumbs, .breadscrums').find('a,p').each(function(){
                    var pBrcrmb = $(this);
                    if(pBrcrmb.text()){
                        var tmpText = pBrcrmb.text();
                        tmpText = tmpText.replace(/\s*›\s*/, '');
                        tmpText = tmpText.replace(/\//, ' ');
                        tmpText = tmpText.replace(/^\s*/, '');
                        tmpText = tmpText.replace(/\s*$/, '');
                        tmpText = tmpText.replace(/\s{2,}/, ' ');
                        if(tmpText){
                            if(tmpCat) tmpCat += '/';
                            tmpCat += tmpText;
                        }
                    }
                });
                if(tmpCat) category = tmpCat;
            }

//             logger(category);


			var items_promoview = [];
            $('.gtm-ec-list:visible').each(function(){
                var pList = $(this);
                var nItem = 0;
                var list_name = pList.data('gtm-ec-list-name');
                if(!list_name) return;
                list_name = list_name.replace(/^\s*/,'');
                list_name = list_name.replace(/\s*$/,'');

				// Ищем объекты по селектору .gtm-ec-list-item-movie
				// :not используется по той причине, что объекты могут дублироваться (например в блоке трейлеров)
				// В таких случаях нам надо игнорировать добаление в список, но при этом все равно обрабатывать click-события
				// поэтому тут (при обработке списка) добавляем ignore-селектор
				pList.find('.gtm-ec-list-item-movie:not(.gtm-ec-list-item-ignore)').each(function(){
					var pItem = $(this);
					var position = (++nItem);
					pItem.data('gtm-ec-position', position);
					pItem.data('gtm-ec-list', list_name);
					pItem.data('gtm-ec-category', category);


					if(pList.hasClass('gtm-ec-list-promoview')){
						var cdata_promoview = {
							id: (pItem.data('gtm-ec-promoview-id') ? pItem.data('gtm-ec-promoview-id') : pItem.data('gtm-ec-id')),
							name: (pList.data('gtm-ec-promoview-list-name') ? pList.data('gtm-ec-promoview-list-name') : list_name) + ' - ' + pItem.data('gtm-ec-name'),
							position: position
						};
						items_promoview.push(cdata_promoview);
					}
				});
			});

            if(items_promoview.length > 0){
                while(items_promoview.length > 0){
                    var gtm_obj = {
						event:'ecommerce_promoview',
						ecommerce: {
							promoView: {
								promotions: items_promoview.splice(0,15)
							}
						}
					};
                    if(typeof(dataLayer) != 'undefined') dataLayer.push(gtm_obj);
                    logger('xxxx2');
					logger(gtm_obj);
                }
			}



// 			GTM GA4 listing start
			var items = [];
			$('[data-gtm-ga4-list]:visible').each(function(){
                var pList = $(this);
                var nItem = 0;
                var list_name = pList.data('gtm-ga4-list-name');

				pList.find('[data-gtm-ga4-list-item]').each(function(){
					var pItem = $(this);
					var position = (++nItem);

					pItem.data('position', position);
					var strGenres = pItem.data('gtm-ga4-list-item-genres');
					var arrGenres = [];
					if(strGenres){
						arrGenres = strGenres.split(/\s*,\s*/);
					}


					var cdata = {
						item_name: pItem.data('gtm-ga4-list-item-name'),
						item_id: pItem.data('gtm-ga4-list-item-id'),
						item_category: arrGenres,
						item_category2: pItem.data('gtm-ga4-list-item-format'),
						item_list_name: list_name,
						index: position,

					};
					items.push(cdata);
				});



			});


            if(items.length > 0){
				var gtm_obj = {event:'view_item_list', ecommerce: { items }};
				if(typeof(dataLayer) != 'undefined') dataLayer.push(gtm_obj);
				logger('xxxx1');
				logger(gtm_obj);

			}
// 			GTM GA4 listing end



            var branding = $('.ad_bg');
			if(branding.length > 0){
				var branding_id = false;
				var branding_text = false;

				if(branding.data('branding-id-1600x900')){
					branding_id = branding.data('branding-id-1600x900');
					branding_text = branding.data('branding-text-1600x900');
				}
				if(window.matchMedia("(max-width: 1139px)").matches){
					if(branding.data('branding-id-1139x230')) branding_id = branding.data('branding-id-1139x230');
					if(branding.data('branding-text-1139x230')) branding_text = branding.data('branding-text-1139x230');
				}
				if(window.matchMedia("(max-width: 900px)").matches){
					if(branding.data('branding-id-900x230')) branding_id = branding.data('branding-id-900x230');
					if(branding.data('branding-text-900x230')) branding_text = branding.data('branding-text-900x230');
				}
				if(window.matchMedia("(max-width: 720px)").matches){
					if(branding.data('branding-id-720x100')) branding_id = branding.data('branding-id-720x100');
					if(branding.data('branding-text-720x100')) branding_text = branding.data('branding-text-720x100');
				}
				if(window.matchMedia("(max-width: 500px)").matches){
					if(branding.data('branding-id-500x100')) branding_id = branding.data('branding-id-500x100');
					if(branding.data('branding-text-500x100')) branding_text = branding.data('branding-text-500x100');
				}

				if(branding_id && typeof(dataLayer) != 'undefined'){
					window.dataLayer.push({
						"event": "ecommerce_promoview",
						"ecommerce": {
							"promoView": {
								"promotions": [{
									"id": "block_pad_top",
									"name": "Брендинг - " + branding_text,
									"position": 1
								}]
							}
						}
					});
				}
			}


        },
        initClickEvents : function() {
//             return;
			var pthis = this;

            $(document).on('click', '.gtm-ec-list-item-movie', function(e){
//                 e.preventDefault();


				// Не допускаем повторного вызова события если объект в объекте (например кнопка в div-е), где оба объекта имеют обработчики на click
				e.stopPropagation();

                var pth = $(this);

				if(pth.hasClass('gtm-ec-promoclick')){

					var pList = pth.closest('.gtm-ec-list');
					var gtm_obj_promo = {
						event: 'ecommerce_promoclick',
						ecommerce: {
							promoClick: {
								promotions: [
									{
										id: (pth.data('gtm-ec-promoview-id') ? pth.data('gtm-ec-promoview-id') : pth.data('gtm-ec-id')),
										name: (pList.data('gtm-ec-promoview-list-name') ? pList.data('gtm-ec-promoview-list-name') : pList.data('gtm-ec-list-name')) + ' - ' + pth.data('gtm-ec-name'),
										position: pth.data('gtm-ec-position')
									}
								]
							}
						}
					};
					logger('ecommerce promoclick');
					logger(gtm_obj_promo);
					app.delayGtm(gtm_obj_promo);
				}



            });



			var cGtmPosition = 0;
			$(document).on('click', '[data-gtm-ga4-list-item-link]', function(e) {
// 				e.preventDefault();
				// Не допускаем повторного вызова события если объект в объекте (например кнопка в div-е), где оба объекта имеют обработчики на click
				e.stopPropagation();

                var pth = $(this);
				var pth_closest_list = pth.closest('[data-gtm-ga4-list]');
				var pth_closest_item = pth.closest('[data-gtm-ga4-list-item]');

				var arrGenres = [];
				var strGenres = pth_closest_item.data('gtm-ga4-list-item-genres');

				if(strGenres){
					arrGenres = strGenres.split(/\s*,\s*/);
				}

                var gtm_obj = {
                    event: 'select_item',
					ecommerce: {
						items: [
							{
								item_name: pth_closest_item.data('gtm-ga4-list-item-name'),
								item_id: pth_closest_item.data('gtm-ga4-list-item-id'),

								item_category: arrGenres,
								item_category2: pth_closest_item.data('gtm-ga4-list-item-format'),
								item_list_name: pth_closest_list.data('gtm-ga4-list-name'),
								index: pth_closest_item.data('position'), // данные сохраняются с обработчика view_item_list

							}
						]

					}
                };
                logger('select_item');
				logger(gtm_obj);
				app.delayGtm(gtm_obj);
				app.saveStorageData('gtm-ga4-list-name', pth_closest_list.data('gtm-ga4-list-name'));


			});
        }

    },
	premiere : {
		init: function(){
			// Ничего не инициализируем, если pt пустой
			if(!window.pt) return;
			if(window.pt != 'premiere') return;
			$('.wrap4 .text').on('click', '.read_all', function () {
				$(this).hide();
				$(this).closest('.text').find('.announce span').hide();
				$(this).closest('.text').find('.full_text').show();
				return false;
			});
			$('.wrap4').on('click', '.select', function () {
				if ($(this).hasClass('active')){
					$('.wrap4 .select.active').removeClass('active').find('.options').slideUp(0);
				} else {
					$('.wrap4 .select.active').removeClass('active').find('.options').slideUp(0);
					$(this).find('.options').slideDown(0);
					$(this).toggleClass('active');
				}
			});
			$('.wrap4').on('click', '.select .options p, .select .options a', function (e) {
// 				e.preventDefault();
				var val = $(this).text();
				var lnk = $(this).data('link');
				if(lnk) location.href = lnk;

				$(this).closest('.select').find('.val').html(val);
			});
			$(document).on('click', function (e) {
				var div = $(".wrap4 .select");
				if (!div.is(e.target)
					&& div.has(e.target).length === 0) {
					div.find('.options').slideUp();
					div.removeClass('active');
				};
			});
			$('.pop_fon').on('click', function (e) {
				var div = $('.window');
				if (!div.is(e.target)
					&& div.has(e.target).length === 0) {
					$(this).fadeOut(100);
				};
			});
			$('.pop_fon').on('click', '.close', function (e) {
				$(this).closest('.pop_fon').fadeOut(100);
			});
			$(document).on('click', '.pop_up', function (e) {
				$('#pop_name').html($(this).data('name'));
				$('#pop_when').html($(this).data('when'));
				$('#pop_img').attr('src', ($(this).data('img') ? $(this).data('img') : '/application/data/images/zero_movie.png'));
				$('#subscribe_premiere_form input[name=movie_id]').val($(this).data('movie-id'));
				var user_info = auth.getUserDetails();
				if(user_info.email) $('#subscribe_premiere_form input[name=email]').val(user_info.email);

				$('.pop_fon').fadeIn(300);
				return false;
			});
			$(document).on('submit', '#subscribe_premiere_form', app.premiere.send_premiere_subscribe);
			$('.window .input').on('click', '.clear', function (e) {
				$(this).closest('.input').find('input').val('');
			});
		},

		send_premiere_subscribe : function(e){
			e.preventDefault();
			var send_data = $(this).serialize();
			$.ajax({
				type: "GET",
				async: true,
				url: "/premiere/premiere_subscribe/",
				dataType: "json",
				data: send_data
			}).done(function(data) {
				if(data.status){
					app.alert("Мы сообщим, когда фильм будет в прокате");
					$('.pop_fon').fadeOut(100);
				}else{
					if(data.message) app.alert(data.message);
				}
			});

			return false;
		}


	},


// 	common_click_events : {
// 		init: function(){
// 			// Закрытие открытых всплывашек в случае клика по другим элементам документа
// 			$(document).on('click', function (e) {
// 				// Закрытие блока с профилем пользователя при клике в другой части документа
// 				var div = $(".wrap3 .lk");
// 				if (!div.is(e.target) && div.has(e.target).length === 0) div.find('.info').removeClass('active');
//
//
// 				// Закрытие попапа с выборкой города при щелчке по странице
// 				div = $(".wrap3 .pop_up_box");
// 				if (!div.is(e.target) && div.has(e.target).length === 0) {
// 					div.removeClass('active');
// 					div.closest('.fon_box').addClass('hidden');
// 				};
//
// 				// Закрытие селектора со списком городов
// 				div = $(".wrap3 .geo");
// 				if (!div.is(e.target) && div.has(e.target).length === 0) {
// 					div.find('.cities').removeClass('active');
// 					div.closest('.the_best_header').removeClass('cities_mobile_opened');
// 				};
// 			});
// 		}
// 	},


	/* Блок замены alert-ов */
	bAlertBodyOverflowCss: false,
	sAlertBodyLastOverflowCss: '',
	alert: function(msg){
		if(!msg) return;
		msg = msg.replace(/\n/ig, '<br/><br/>');
		var pth = this;
		var alrt = '<div class="alert_wrapper"><div class="alert_wnd_wrap"><div class="alert_msg">' + msg + '</div><div class="button_wrapper"><button class="js_alert_close">OK</button></div></div></div>';
		$('body').append(alrt);
		if(!pth.bAlertBodyOverflowCss && !pth.sAlertBodyLastOverflowCss){
			pth.sAlertBodyLastOverflowCss = $('body').css('overflow');
			pth.bAlertBodyOverflowCss = true;
			$('body').css('overflow', 'hidden');
		}

	},
	init_alert_events: function(){
		var pth = this;
		$(document).on('click', '.js_alert_close', function(){
			$('.alert_wrapper:last').remove();
			if($('.alert_wrapper').length == 0 && pth.bAlertBodyOverflowCss){
				pth.bAlertBodyOverflowCss = false;
				$('body').css('overflow', pth.sAlertBodyLastOverflowCss);
				pth.sAlertBodyLastOverflowCss = '';
			}
		});
	},

	delayedGtm: function() {
		if(!this.kt_session_storage) return;
		var json_data = this.kt_session_storage.getItem('gtm_delayed')
		if(json_data){
			var data = '';
			try{
				data = JSON.parse(json_data);
				if(Array.isArray(data) && data.length > 0){
					data.forEach((x) => {window.dataLayer.push(x); });
					logger('delayedGtm data', data);
				}
			}catch(e){}
			this.kt_session_storage.removeItem('gtm_delayed');
		}

	},

	// включение всплывашки рекламы моб приложения
	initMobileAppAdv: function() {
		// временно отключаем
		// return;

		// if (getCookie("k_show_footbal_adv"))
		if (getCookie("k_show_mob_adv"))
			return;

		createCookie("k_show_mob_adv", "1", 7);

		// let iOS = !!navigator.platform && /iPad|iPhone|iPod/.test(navigator.platform);
		// let check = false;
	 	// (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);

		// подстройка под Сочи

	 	if  (window.city_code == 'sochi'){

	 		$('.modal_mob_head').text('Отметьте свой праздник в нашем кинозале!').css({
	 			'padding-right': '50px',
	 		});

	 		$('.modal_mob_icon').css({'width': '72px'}).attr('src', '/application/data/images/icon_app_sochi.png');
	 		$('.modal_mob_body_str.str1 .modal_mob_body_text').text('Пойте вместе в караоке');
	 		$('.modal_mob_body_str.str2 .modal_mob_body_text').text('Играйте в PS5');
	 		$('.modal_mob_body_str.str3 .modal_mob_body_text').text('Смотрите кино только со своей компанией');

	 		$('.modal_mob_body_str.str1 img').attr('src', '/application/data/images/icon_sochi1.svg');
	 		$('.modal_mob_body_str.str2 img').attr('src', '/application/data/images/icon_sochi2.svg');
	 		$('.modal_mob_body_str.str3 img').attr('src', '/application/data/images/icon_sochi3.svg');
	 		$('.modal_mob_button').text('Выбрать свой зал').css({
	 			'font-weight': '400',
	 			'letter-spacing': '1px',
	 		});
	 		$('.modal_mob_body_str').css({'margin-bottom': '2px',      'align-items' : 'center'});
	 		$('.modal_mob_body_text').css({'margin-left': '10px'});
	 	}

	    $('.modal_mob_adv').addClass('visible');
	    setTimeout(function(){$('.modal_mob_adv_content').addClass('visible')}, 500);


		// console.log('initMobileAppAdv working: ', );

		$(document).on('click', '.modal_mob_close', function(){
			console.log('close: ', );
			$('.modal_mob_adv_content').removeClass('visible');
			setTimeout(function(){$('.modal_mob_adv').removeClass('visible')}, 500);
		});


		$(document).on('click', '.modal_mob_button', function(){
			// console.log('link: ', $('.modal_mob_adv ').data('link'));
			// return;
			// var link = $('.modal_mob_adv ').data('link');
			// location.href=link;
			$('.modal_mob_adv_content').removeClass('visible');
			setTimeout(function(){$('.modal_mob_adv').removeClass('visible')}, 500);
			if  (window.city_code == 'sochi'){
				location.href="https://kinoteatr.ru/arenda/sochi/?utm_source=kinoteatr&utm_medium=cpc&utm_campaign=popup-event";
				return;
			}
			location.href="https://redirect.appmetrica.yandex.com/serve/965029991886634114";
		});

	},

	initMobileMosfilmAdv: function(popup_id) {

		// закрыть мод окно подписка Мосфильм
		$(document).on("click", ".mainwindow_modal_mosfilm_close, .mainwindow_modal_mosfilm_button", function(e){
			console.log('close mosfilm 1 ', );
			$('.mainwindow_modal_mosfilm').fadeOut(400);
		});

		$(document).on("click", ".mosfilm_banner_button", function(e){
			e.preventDefault();


			var vForm = $(this).closest('form');
			var obj = {
					method: "popupWindowEmailSubscribe",
					params: {
						popup_id,
						email: $("input[name='form_city_email']", vForm).val(),
						city: $("input[name='form_city_code']", vForm).val(),
					}
			};
			$.ajax({
				method: "POST",
				data: JSON.stringify(obj),
				url: "https://kinoteatr.ru/cgi-bin/api.pl",
				dataType: "json"
			}).done(function (data) {
				if( data.result ) {
	// 				createCookie("k_cityNotWorking" + popup_id, "defined", 365);
					$('.mainwindow_modal_mosfilm').fadeIn(400);
				}
				if( data.error && data.error.message && data.error.code ) {
					if(data.error.code == 3023) {
						$('.mainwindow_modal_mosfilm').fadeIn(400);
					} else {
						app.alert(data.error.message);
					}
				}

			}).fail(function(data) {
				app.alert("Сервер не отвечает");
			});
		});


		// Закрыть подписку на мосфильм
		$(document).on('click', '.modal_mob_mosf_close, .modal_mob_mosf_button_ok', function(){
			createCookie("k_cityNotWorking" + popup_id, "defined", 1);
			$('.modal_mob_mosf_content').removeClass('visible');
			setTimeout(function(){$('.modal_mob_mosf').fadeOut('400');}, 500);
		});

		// Подписаться на мосфильм
		$(document).on('click', '.modal_mob_mosf_button', function(e){
			e.preventDefault();

			var vForm = $(this).closest('form');
			var obj = {
					method: "popupWindowEmailSubscribe",
					params: {
						popup_id,
						email: $("input[name='form_city_email']", vForm).val(),
						city: $("input[name='form_city_code']", vForm).val(),
					}
			};
			$.ajax({
				method: "POST",
				data: JSON.stringify(obj),
				url: "https://kinoteatr.ru/cgi-bin/api.pl",
				dataType: "json"
			}).done(function (data) {
				if(data.result) {
					createCookie("k_cityNotWorking" + popup_id, "defined", 365);
				// убираем ненужные слои, и включаем нужные
					$('.modal_mob_mosf_head, .modal_mob_mosf_icon, .modal_mob_mosf_remark, .modal_mob_mosf_button, .modal_mob_mosf_body_wrap')
					.fadeOut('fast', function() {
						$('.modal_mob_mosf_head_thanks, .mosfilm_subscr_ok, .modal_mob_mosf_button_ok').fadeIn('fast');
					});
				}
				if( data.error && data.error.message && data.error.code ) {
					if(data.error.code == 3023) {
						createCookie("k_cityNotWorking" + popup_id, "defined", 365);
						$('.modal_mob_mosf_head, .modal_mob_mosf_icon, .modal_mob_mosf_remark, .modal_mob_mosf_button, .modal_mob_mosf_body_wrap')
						.fadeOut('fast', function() {
							$('.modal_mob_mosf_head_thanks, .mosfilm_subscr_ok, .modal_mob_mosf_button_ok').fadeIn('fast');
						});
					} else {
						app.alert(data.error.message);
					}
				}


			}).fail(function(data) {
				app.alert("Сервер не отвечает");
			});


		});

		$.ajax({
			url: '/banners/mosfilm_banner/',
			data: '',
			success: function(data) {
				if(data && data.desktop){
					if($('#ajax_cinema_content_load').length > 0) {
						$('#ajax_cinema_content_load').after(data.desktop);
					} else {
						var startElement = $('.footer');
						if( !startElement[0] ) return;
						while(startElement.prev() && startElement.prev()[0].tagName != 'DIV') {
							startElement = startElement.prev();
						}
						if(startElement && startElement.prev()) startElement.prev().find(">").find(">").last().append(data.desktop);
					}
				}
				if(data && data.mobile && !getCookie("k_cityNotWorking" + popup_id)) {
					$('.footer').after(data.mobile);
				}
			},
			dataType: "json"
		});

	},

	ajaxLoadBlockAdv: function(popup_id, tmpl) {
		$.ajax({
			url: '/banners/adv_block/',
			data: {popup_id, tmpl},
			success: function(data) {
				if(data && data.html){
					$(data.html).appendTo('body');
				}
			},
			dataType: "json"
		});

	},


	delayGtm: function(nData){
		if(!this.kt_session_storage) return;
		var json_data = this.kt_session_storage.getItem('gtm_delayed');
		var data = [];
		if(json_data){
			try{
				data = JSON.parse(json_data);
				if(data && Array.isArray(data) && data.length > 0){
					data.push(nData);
				}else{
					data = [nData];
				}
			}catch(e){
				data = [nData];
			}
		}else{
			data = [nData];
		}
		if(data && Array.isArray(data) && data.length > 0){
			this.kt_session_storage.setItem('gtm_delayed', JSON.stringify(data));
		}else{
			this.kt_session_storage.removeItem('gtm_delayed');
		}
		logger('delayGtm end');
	},


	saveStorageData: function(key, value) {
		if(!this.kt_session_storage) return;
		this.kt_session_storage.setItem(key, value);

	},

	getStorageDataOnce: function(key) {
		if(!this.kt_session_storage) return;

		var data = this.kt_session_storage.getItem(key);
		this.kt_session_storage.removeItem(key);
		if(data) return data;

		return false;
	},

	ShowMuzeonPopupFree: function(){
		alert("Посещение сеансов абсолютно бесплатно");
		window.open($(this).data('href'));
	}


}; // app



// все базовые события jquery

$(document).ready(function() {

    // локализация календаря на русский язык
    if(typeof(flatpickr) != 'undefined') flatpickr.localize(flatpickr.l10ns.ru);
    app.init();

    //Раскрытие блока с описанием к фильму на главной странице
    $(".movie_card_description_inform, .description_inform").each(function(n, tmp){
        var textFull = $(this).html();
        var text = textFull;
        if(text.length >= 340) {
            text = text.substring(0, 340);
            var lastIndex = text.lastIndexOf(" ");   // позиция последнего пробела
            text = text.substring(0, lastIndex) + '...'; // обрезаем до последнего слова
            $(this).html('<div class="short_text" data-id="' + n + '">' + text + '<a class="read_more read_all" data-id="' + n + '">Читать все</div>');

        }
        $(this).after('<div class="full_text" style="display: none;" data-id="' + n + '">' + textFull + '</div>');
    });


    // кнопка "подробнее"
    $(".read_more").click(function() {
        var id = $(this).data('id');
        $('.short_text[data-id='+ id +']').hide();
        $('.full_text[data-id='+ id +']').show();
    });


    //
//     $(".cities_list > a, .the_best_header .logo_line .geo .cities .list li a").on('click', function(e){
//         e.preventDefault();
//         var pthis = $(this);
//         var city_code = pthis.data('city-code');
//         var href = pthis.attr('href');
//         if(city_code){
//             $.ajax({
//                 url: "/geo/setCity/?city_code=" + city_code,
//                 dataType: "json"
//             }).done(function (data) {
//                 if(href)
//                     window.location.href = href;
//                 else
//                     window.location.reload();
//             }).fail(function () {
//                 if(href)
//                     window.location.href = href;
//                 else
//                     window.location.reload();
//             });
//
//         }else{
//             if(href)
//                 window.location.href = href;
//             else
//                 window.location.reload();
//         }
//
//     });

    // сгарающие баллы в истории моб версия
    $(document).on("click", ".burn_number_row_href", function(event){


    	var need_to_open = (!($(this).find('.burn_number_arrow').hasClass('active')));


    	$('.burn_number_details').hide(200);
    	$('.burn_number_arrow').removeClass('active');


    	if (need_to_open){
    		$(this).next('.burn_number_details').show(200);
    		$(this).find('.burn_number_arrow').addClass('active');
    	}
    });

	// спойлеры (пример на странице /products/detjam/)
    $(document).on("click", ".spoiler .spoiler-title ", function(event){
    	$(this).find('.spoiler-toggle').toggleClass('active');
    	$(this).parent().find('.spoiler-content').slideToggle('fast');
    });

    // закрыть окно video плеера
    $(document).on("click", ".videojs_modal_close", function(event){

    	window.videoPlayer.pause();
    	$('.videojs_modal').css('display', 'none');
    });


    $(document).on("click", ".movie_list .movie_vipplay_subscr_item", function(e){

    	widget.initWidget('', 'vipplay');

    });

//     // закрыть мод окно что ты любите смотреть
//     $(document).on("click", ".mainwindow_modal_quiz_close", function(e){
//     	$('.mainwindow_modal_quiz').fadeOut(400);
// 		var dataToSend = {
//     		event: 'popup',
//     		eventAction: 'close',
//     		eventCategory: 'popupMain',
// 		};
// 		if(window.city_code) {
// 			dataToSend.eventLabel = window.city_code;
// 		}
// 		window.dataLayer = window.dataLayer || [];
// 		dataLayer.push(dataToSend);
// 		logger('dataLayer.push', dataToSend);
// 	});






//     // клик на кнопках мод окна вопрос на главной
//     $(document).on("click", ".mainwindow_modal_quiz_button", function(e){
//     	if ($(this).hasClass('jsAtHome')){
//     		// GTM
// 			var dataToSend = {
// 	    		event: 'popup',
// 	    		eventAction: 'home',
// 	    		eventCategory: 'popupMain',
//     		};
// 			if(window.city_code) {
// 				dataToSend.eventLabel = window.city_code;
// 			}
//     		window.dataLayer = window.dataLayer || [];
// 			app.delayGtm(dataToSend);
//     		location.href = "/kinoteka/";
//     	} else {
//     		// GTM
//     		window.dataLayer = window.dataLayer || [];
// 			var dataToSend = {
// 	    		event: 'popup',
// 	    		eventAction: 'screen',
// 	    		eventCategory: 'popupMain',
//     		};
// 			if(window.city_code) {
// 				dataToSend.eventLabel = window.city_code;
// 			}
// 			app.delayGtm(dataToSend);
//     		location.href = "/kinoafisha/" + city_code + "/?when=now";
//     	}
// 	});


    // initMainwindowModalQuiz();



}); // document.ready


// // Вызывается из ядра - всплывающее окно
// // Popup в desktop версии. Проверяем, надо ли показывать вопрос "какое кино вы любите"
// function initMainwindowModalQuiz(){
// 	logger('initMainwindowModalQuiz working');
// 	if ((!getCookie("k_mainwindow_modal_quiz")) && ($(window).width() > 767)){
// 	// if (true){
// 		$('.mainwindow_modal_quiz').fadeIn(400);
// 		logger('initMainwindowModalQuiz init');
//
// 		createCookie("k_mainwindow_modal_quiz", "1", 1);
// 	}
//
// };



// Работа в видеоплеером для Видеотеки
var flagVideojsLoaded = false;
function startVideoPlayer(playlistLink){
	// playlistLink -- сылка на m3u8 файл где прописаны видеопотоки

	$('.videojs_modal').css('display', 'flex');

	// включаем кеширование загрузки JS
	$.ajaxSetup({
  		cache: true,
	});
	if (!flagVideojsLoaded)	{
		// грузим сначала библиотеки, а затем сам код
	    $.getScript("/application/data/js/video.min.js", function () {
	    	$.getScript("/application/data/js/videojs-http-streaming.min.js", function () {


	    		$('.videojs_modal_content').html(`

		    		<link href="https://unpkg.com/video.js/dist/video-js.css" rel="stylesheet">

		    		<video-js id="my_video_player" class="vjs-default-skin" controls autoplay muted  preload="auto" >
		    		  <source src="${playlistLink}" type="application/x-mpegURL">
		    		</video-js>

		    		<!-- <script src="https://unpkg.com/video.js/dist/video.js"></script> -->
		    		<!-- <script src="https://unpkg.com/@videojs/http-streaming/dist/videojs-http-streaming.js"></script> -->

		    		<script>
		    			setTimeout(function(){window.videoPlayer = videojs('my_video_player')}, 500);
		    		</script>
	    		`);

	    		flagVideojsLoaded = true;



	    	});
	    });

	} // if


};



/*==================================================================================================================================================================*/
/* Класс Popup */
class Popup {
    constructor(elem, options) {
        // Options:
        this.startOptions = {
            logging: true,                                                      // Вывод информационных сообщений в консоль.
            init: true,                                                         // Инициализация попапов.
            bodyLock: true,                                                     // Блокировка скролла.
            closeEsc: true,                                                     // Закрытие по нажатии на клавишу "Esc".
            delay: 500,
            focusCatch: true,                                                   // Фокус внутри попапа зациклен.
            // Events:
            on: {
                beforeOpen: function () {},
                afterOpen: function () {},
                beforeClose: function () {},
                afterClose: function () {},
            },
        }

        this.popup = document.querySelector(elem);

        options ? this.options = {...this.startOptions, ...options} : this.options = this.startOptions;

        // Состояния:
        this.bodyLock = false;                                                  // Состояние блокировки скролла.
        this.isOpen = false;                                                    // Состояние попапа: открыт/закрыт.
        this.nextOpen = false;                                                  // Открытие следующего попапа и закрытие текущего.
        this.addData = false;

        // Элементы фокуса:
        this.focusElements = [
            'a[href]',
            'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
            'button:not([disabled]):not([aria-hidden])',
            'select:not([disabled]):not([aria-hidden])',
            'textarea:not([disabled]):not([aria-hidden])',
            'area[href]',
            'iframe',
            'object',
            'embed',
            '[contenteditable]',
            '[tabindex]:not([tabindex^="-"])'
        ];

        this.lastFocusElement = false;
        this.fixedElements = document.querySelectorAll("[data-fixed]");
        this.options.init ? this.initPopup() : null;
    }


    /*=========================================================================*/
    /* Инициализация popup */
    initPopup() {
        // Работа с попапами:
        const popupArray = document.querySelectorAll("[data-popup]");

        popupArray.forEach(popup => {
            const popupLabel = popup.querySelector("[data-popup-label]").innerHTML
                ? popup.querySelector("[data-popup-label]").innerHTML
                : "модальное окно";

            const popupCloseButtons = popup.querySelectorAll("[data-popup-close]");

            if (popupCloseButtons) {
                popupCloseButtons.forEach(popupCloseButton => {
                    popupCloseButton.setAttribute("aria-label", `закрыть ${popupLabel}`);
                });
            }

            popup.setAttribute("role", "dialog");
            popup.setAttribute("aria-modal", "true");
            popup.setAttribute("aria-hidden", "true");
            popup.setAttribute("aria-labelledby", `${popupLabel}`);
        });


        // Навешивание обработчика "клик" на кнопки вызова попапов:
        const popupOpenButtons = document.querySelectorAll("[data-popup-open]");

        if (popupOpenButtons) {
            popupOpenButtons.forEach(popupButton => {
                popupButton.addEventListener("click", function (e) {
                    !e.target.closest("[data-form]") ? e.preventDefault() : null;
                    this.getOpenPopup(e.target);
                }.bind(this));
            });
        }
    }


    /*=========================================================================*/
    /* Обработчик событий, вызывающих открытие popup */
    getOpenPopup(targetElement) {
        this.popupButton = targetElement;
        this.popupOpen = document.querySelector(this.popupButton.getAttribute("data-popup-open"));

        // "Клик" на кнопку внутри формы:
        if (targetElement.closest("[data-form]")) {
            const form = targetElement.closest("[data-form]");
            formValidate(form);
            if (!form.querySelector(".input-error")) {
                this.popupOpen ? this.openPopup() : null;
            }
        } else {
            this.popupOpen ? this.openPopup() : null;
        }
    }

    setAddData(data) {
		this.addData = data;
	}


    /*=========================================================================*/
    /* Открытие popup */
    openPopup() {
        if (!lockStatus) {
            // Присвоение значения состоянию "bodyLock" в зависимости от наличия класса "lock" у body:
            this.bodyLock = document.body.classList.contains("_lock") ? true : false;

            // Если уже имеется открытый попап => ставим состояние "открытие следующего попапа" и закрываем текущий:
            if (this.isOpen) {
                this.nextOpen = true;
                this.closePopup();
            }

            // Работа с открываемым попапом:
            this.popupOpen.classList.add("popup-open");
            this.popupOpen.setAttribute("aria-hidden", "false");

            // Присвоение текущего попапа объекту последнего открытого popup:
            this.previousOpenPopup = this.popupOpen;

            // Вызов функции обработки блокировки/разблокировки скролла, указание значения попапу "открыт" и присвоение body значения "блокирован":
            // !this.nextOpen ? toggleLockBody(this.bodyLock, this.fixedElements, this.options.delay) : null;
            document.body.classList.add("open-popup");
            this.isOpen = true;
            this.bodyLock = true;

            // Установить фокус:
            setTimeout(() => {
                this.focusTrap();
            }, 50);

            // Если на странице имеются формы с обязательными полями => снимаем у всех полей класс "ошибка ввода":
            const inputsError = document.querySelectorAll(".input-error");      // Поля формы с ошибкой валидации.
            const errorElements = document.querySelectorAll(".error");          // Элементы вывода информации об ошибке валидации.
            inputsError ? removeClassNames(inputsError, "input-error") : null;
            errorElements ? changeAttributeValues(errorElements, "hidden", "true") : null;

            // Запуск обработчика событий:
            this.popupEvents();
        }
    }


    /*=========================================================================*/
    /* Обработчик событий popup */
    popupEvents() {
        // "Клик" на области открытого попапа:
        this.popupOpen.addEventListener("click", function (e) {
            // Если событие "клик" вызывается на области вне контента попапа или на кнопке "закрыть":
            if (e.target.hasAttribute("data-popup-close")
                || !e.target.closest("[data-popup] [class*='__content']")) {

                if (e.target.hasAttribute("data-popup-close") && e.target.classList.contains("button-yes")) {
                    if(this.addData) {
						let pAddData = this.addData;
						$.ajax({
							url: "/geo/setCity/?city_code=" + pAddData.cityCode,
							dataType: "json"
						}).done(function (data) {
							window.location = pAddData.url;
						}).fail(function () {
							window.location = pAddData.url;
						});
					}
                }

                e.preventDefault();
                this.nextOpen = false;
                this.isOpen && !lockStatus ? this.closePopup() : null;
                if (!this.isOpen) this.lastFocusElement = e.target;
            }
        }.bind(this));

        // Закрытие по "клику" на клавишу "Esc":
        document.addEventListener("keydown", function (e) {
            if (this.options.closeEsc && e.which == 27 && e.code === "Escape" && this.isOpen) {
                e.preventDefault();
                this.nextOpen = false;
                this.closePopup();
            }
            // Зацикливание фокуса в открытом попапе (при наличии настройки focusCatch: true):
            if (this.startOptions.focusCatch && e.which == 9 && this.isOpen) {
                this.focusCatch(e);
                return;
            }
        }.bind(this));
    }


    /*=========================================================================*/
    /* Закрытие popup */
    closePopup() {
        // Работа c закрываемым попапом:
        this.previousOpenPopup.classList.remove("popup-open");
        this.previousOpenPopup.setAttribute("aria-hidden", "true");

        // Вызов функции обработки блокировки/разблокировки скролла:
        // !this.nextOpen ? toggleLockBody(this.bodyLock, this.fixedElements, this.options.delay) : null;

        // Присвоение body класса "open-popup" и состояниям "попап открыт" и блокировки скролла значения false:
        document.body.classList.remove("open-popup");
        this.isOpen = false;
        this.bodyLock = false;

        // Установить фокус:
        setTimeout(() => {
            this.focusTrap();
        }, 50);
    }


    /*=========================================================================*/
    /* Зацикливание фокуса в открытом попапе */
    focusCatch(e) {
        const focusable = this.popupOpen.querySelectorAll(this.focusElements);
        const focusArray = Array.prototype.slice.call(focusable);
        const focusedIndex = focusArray.indexOf(document.activeElement);

        if (e.shiftKey && focusedIndex === 0) {
            focusArray[focusArray.length - 1].focus();
            e.preventDefault();
        }
        if (!e.shiftKey && focusedIndex === focusArray.length - 1) {
            focusArray[0].focus();
            e.preventDefault();
        }
    }


    /*=========================================================================*/
    /* Установка фокуса принудительно */
    focusTrap() {
        const focusable = this.previousOpenPopup.querySelectorAll(this.focusElements);
        if (!this.isOpen && this.lastFocusElement) {
            this.lastFocusElement.focus();
        } else {
            focusable[0].focus();
        }
    }
}



/*==================================================================================================================================================================*/
/* Удаление класса у всех элементов переданного массива */
function removeClassNames(array, className) {
    for (let i = 0; i < array.length; i++) {
        array[i].classList.remove(className);
    }
}



/*==================================================================================================================================================================*/
/* Изменение значения атрибута у всех элементов переданного массива */
function changeAttributeValues(array, attributeName, value) {
    for (let i = 0; i < array.length; i++) {
        array[i].setAttribute(attributeName, value);
    }
}
